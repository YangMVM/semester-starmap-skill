#!/usr/bin/env node
/* Semester Map build script.
   Reads the Markdown topics under knowledge/, validates them, and writes semester-starmap.html.
   Usage:
     node build.js           validate and build the page
     node build.js --check   validate only, write nothing
   How to write topics: see README.md. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const KDIR = path.join(ROOT, 'knowledge');
const TPL = path.join(ROOT, 'src', 'template.html');
const OUT = path.join(ROOT, 'semester-starmap.html');
const checkOnly = process.argv.includes('--check');

const LINK_KEYS = { requires: 'pre', uses: 'app', similar: 'sim' };
const LIST_KEYS = new Set([...Object.keys(LINK_KEYS), 'boundary']);
const KNOWN_KEYS = new Set(['id', 'title', 'name', 'code', 'summary', 'formula', 'source', 'color', 'important', 'mastered', ...LIST_KEYS]);
const YES = /^(yes|true|1|y)$/i, NO = /^(no|false|0|n)$/i;
const PALETTE = ['#b86e00', '#0b9fc9', '#d6336c', '#6a4be0', '#0c9167', '#d4500f', '#2f6bea', '#8a8500'];
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml' };

const errors = [], warns = [];
const rel = f => path.relative(ROOT, f).replace(/\\/g, '/');

/* Read one Markdown file: metadata between the leading --- lines, then the body.
   Metadata is "key: value" per line; requires / uses / similar / boundary are lists, one "  - item" per line.
   Values are read as written, so LaTeX backslashes need no escaping. The body is kept as Markdown; the page renders it. */
function parseFile(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---[ \t]*\n?([\s\S]*)$/);
  if (!m) { errors.push(`${rel(file)}: the file must start with a metadata block wrapped in --- lines`); return null; }
  const meta = {};
  let key = null;
  m[1].split('\n').forEach((line, i) => {
    if (!line.trim()) return;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) {
      if (!key || !LIST_KEYS.has(key)) { errors.push(`${rel(file)} metadata line ${i + 1}: list items only belong under requires / uses / similar / boundary`); return; }
      meta[key].push(item[1].trim());
      return;
    }
    const kv = line.match(/^([A-Za-z_]+)\s*:\s*(.*)$/);
    if (!kv) { errors.push(`${rel(file)} metadata line ${i + 1} is not understood: "${line.trim()}". Write it as "key: value"`); return; }
    key = kv[1];
    if (!KNOWN_KEYS.has(key)) warns.push(`${rel(file)}: unknown key "${key}", ignored`);
    let val = kv[2].trim();
    if (LIST_KEYS.has(key)) { meta[key] = val ? [val] : []; return; }
    if (val.length > 1 && /^(".*"|'.*')$/.test(val)) val = val.slice(1, -1);
    meta[key] = val;
  });
  return { meta, body: m[2].replace(/\s+$/, '') };
}

/* Images: a line holding only ![caption](path) with a path relative to the topic file is embedded into the page as a data URI,
   so the built page stays a single file. Web addresses are left alone. */
function inlineImages(body, file) {
  return body.replace(/^[ 	]*!\[([^\]]*)\]\(([^)\s]+)\)[ 	]*$/gm, (all, alt, src) => {
    if (/^(https?:|data:)/.test(src)) return all;
    const full = path.resolve(path.dirname(file), src), ext = path.extname(full).slice(1).toLowerCase();
    if (!MIME[ext]) { errors.push(`${rel(file)}: image "${src}" must be one of ${Object.keys(MIME).join(', ')}`); return all; }
    if (!fs.existsSync(full)) { errors.push(`${rel(file)}: image "${src}" was not found (looked for ${rel(full)})`); return all; }
    return `![${alt}](data:${MIME[ext]};base64,${fs.readFileSync(full).toString('base64')})`;
  });
}

/* List the numbered entries in a folder ("3-probability", "1-bayes.md"), sorted by number.
   Names starting with _ or . are skipped, so they can hold templates, drafts, images and widget scripts. */
function numbered(dir, wantDir, quiet) {
  const seen = new Map(), out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('_') || e.name.startsWith('.')) continue;
    const full = path.join(dir, e.name);
    if (wantDir !== e.isDirectory()) { if (!quiet && wantDir) warns.push(`${rel(full)}: a folder belongs here, skipped`); continue; }
    if (!wantDir && !e.name.toLowerCase().endsWith('.md')) { warns.push(`${rel(full)}: not a .md file, skipped`); continue; }
    const m = e.name.replace(/\.md$/i, '').match(/^(\d+)[-_ ]+(.+)$/);
    if (!m) { errors.push(`${rel(full)}: the name must start with "number-", for example "2-${e.name}". The number is its place in the numbering`); continue; }
    const num = Number(m[1]);
    if (seen.has(num)) { errors.push(`${rel(full)}: number ${num} is already used by ${rel(seen.get(num))}`); continue; }
    seen.set(num, full);
    out.push({ num, name: m[2].trim(), full });
  }
  return out.sort((a, b) => a.num - b.num);
}

if (!fs.existsSync(KDIR)) { console.error('The knowledge folder is missing'); process.exit(1); }
let site = {};
const siteFile = path.join(KDIR, '_site.json');
if (fs.existsSync(siteFile)) { try { site = JSON.parse(fs.readFileSync(siteFile, 'utf8')); } catch (e) { errors.push(`${rel(siteFile)}: not valid JSON (${e.message})`); } }

const courses = [], where = new Map(), pending = [], pendingB = [], allNotes = [], usedWidgets = [];

/* Read the topics in a folder. A folder with the same number as a topic file holds that topic's sub-topics:
   the sub-topics of "2-rv.md" live in "2-rv/", numbered onward (3.1.2.1, 3.1.2.2), to any depth. */
function readNotes(dir, prefix) {
  const folders = new Map(numbered(dir, true, true).map(d => [d.num, d]));
  const notes = [];
  for (const nf of numbered(dir, false)) {
    const sub = folders.get(nf.num); folders.delete(nf.num);
    const p = parseFile(nf.full);
    if (!p) continue;
    const id = p.meta.id || nf.name;
    if (/[\s|/]/.test(id)) errors.push(`${rel(nf.full)}: id "${id}" must not contain spaces, | or /`);
    if (!p.meta.title) errors.push(`${rel(nf.full)}: title is missing`);
    if (!p.meta.source) warns.push(`${rel(nf.full)}: no source. Add the slide numbers or book section so you can check it later`);
    if (where.has(id)) { errors.push(`${rel(nf.full)}: id "${id}" is already used by ${where.get(id)}`); continue; }
    where.set(id, rel(nf.full));
    // Initial marks: important (key point) and mastered. Marks clicked on the page take precedence over these
    const flag = (key) => { const v = p.meta[key] || ''; if (YES.test(v)) return 1; if (NO.test(v)) return -1; if (v) warns.push(`${rel(nf.full)}: ${key} must be yes or no, found "${v}", ignored`); return 0; };
    for (const w of p.body.matchAll(/^\s*:::\s*widget\s+(\S+)/gm)) usedWidgets.push({ name: w[1], file: rel(nf.full) });
    const note = { important: flag('important') === 1, mastered: flag('mastered'), id, no: `${prefix}.${nf.num}`, title: p.meta.title || id, summary: p.meta.summary || '', formula: p.meta.formula || '', body: inlineImages(p.body, nf.full), source: p.meta.source || '', boundary: [], kids: [] };
    notes.push(note); allNotes.push(note);
    for (const [key, type] of Object.entries(LINK_KEYS)) for (const item of p.meta[key] || []) {
      const cut = item.indexOf('|');
      const from = (cut < 0 ? item : item.slice(0, cut)).trim(), text = cut < 0 ? '' : item.slice(cut + 1).trim();
      pending.push({ from, to: id, type, note: text, file: rel(nf.full), key });
    }
    for (const item of p.meta.boundary || []) pendingB.push({ item, note, file: rel(nf.full) });
    if (sub) { note.kids = readNotes(sub.full, note.no); if (!note.kids.length) warns.push(`${rel(sub.full)}: the sub-topic folder is empty`); }
  }
  for (const d of folders.values()) errors.push(`${rel(d.full)}: this folder holds sub-topics, but there is no topic file numbered ${d.num} next to it (expected a "${d.num}-name.md")`);
  return notes;
}

const widgetFiles = [];
const findWidgets = dir => { if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.js')).sort().forEach(f => widgetFiles.push(path.join(dir, f))); };
findWidgets(path.join(ROOT, 'src', 'widgets'));

for (const cd of numbered(KDIR, true)) {
  const cfile = path.join(cd.full, '_course.md');
  const cm = fs.existsSync(cfile) ? parseFile(cfile) || { meta: {}, body: '' } : { meta: {}, body: '' };
  const course = { id: cm.meta.id || `c${cd.num}`, no: String(cd.num), name: cm.meta.name || cd.name, code: cm.meta.code || '', color: (cm.meta.color || PALETTE[courses.length % PALETTE.length]).toLowerCase(), desc: cm.body.replace(/\s*\n\s*/g, ' ').trim(), chapters: [] };
  if (!/^#[0-9a-f]{6}$/.test(course.color)) errors.push(`${rel(cfile)}: color must be six hex digits like #rrggbb, found "${course.color}"`);
  if (where.has(course.id)) errors.push(`${rel(cd.full)}: course id "${course.id}" is already used by ${where.get(course.id)}`); else where.set(course.id, rel(cd.full));
  findWidgets(path.join(cd.full, '_widgets'));
  for (const hd of numbered(cd.full, true)) {
    const chapter = { no: `${course.no}.${hd.num}`, title: hd.name, notes: readNotes(hd.full, `${course.no}.${hd.num}`) };
    if (chapter.notes.length) course.chapters.push(chapter); else warns.push(`${rel(hd.full)}: the chapter has no topics, skipped`);
  }
  if (course.chapters.length) courses.push(course); else warns.push(`${rel(cd.full)}: the course has no topics, skipped`);
}

/* Interactive figures: every .js file in src/widgets/ and knowledge/<course>/_widgets/ is pasted into the page.
   Each registers figures with widget('name', (root, opts, kit) => { ... }); notes place them with ":::widget name". */
let widgetCode = '';
const widgetNames = new Set();
for (const f of widgetFiles) {
  const code = fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
  try { new Function('widget', 'kit', code); } catch (e) { errors.push(`${rel(f)}: JavaScript syntax error (${e.message})`); continue; }
  for (const m of code.matchAll(/\bwidget\(\s*['"]([^'"]+)['"]/g)) { if (widgetNames.has(m[1])) errors.push(`${rel(f)}: figure "${m[1]}" is defined twice`); widgetNames.add(m[1]); }
  widgetCode += `\n/* ${rel(f)} */\n(() => {\n${code}\n})();\n`;
}
for (const u of usedWidgets) if (!widgetNames.has(u.name)) errors.push(`${u.file}: figure "${u.name}" does not exist. Figures come from the .js files in the course's _widgets folder`);

// Link checks: the target must exist and be a topic, a topic cannot point at itself, prerequisites must not form a cycle
const noteIds = new Set(allNotes.map(n => n.id));
// Boundary: "id | text" points at another topic; with no bar and no matching id it is a plain sentence
for (const b of pendingB) {
  const cut = b.item.indexOf('|');
  const head = (cut < 0 ? b.item : b.item.slice(0, cut)).trim(), tail = cut < 0 ? '' : b.item.slice(cut + 1).trim();
  if (!head) { errors.push(`${b.file}: an item under boundary is empty`); continue; }
  if (head === b.note.id) { errors.push(`${b.file}: boundary cannot point at the topic itself`); continue; }
  if (noteIds.has(head)) b.note.boundary.push({ to: head, note: tail });
  else if (cut >= 0) errors.push(`${b.file}: boundary points at "${head}", which does not exist. Put another topic's id before the bar, or drop the bar to write a plain sentence`);
  else b.note.boundary.push({ note: head });
}
const links = [], dup = new Set();
for (const l of pending) {
  if (!l.from) { errors.push(`${l.file}: an item under ${l.key} is empty`); continue; }
  if (!noteIds.has(l.from)) { errors.push(`${l.file}: ${l.key} points at "${l.from}", which does not exist. It should be another topic's id`); continue; }
  if (l.from === l.to) { errors.push(`${l.file}: ${l.key} cannot point at the topic itself`); continue; }
  const k = l.type === 'sim' ? [l.from, l.to].sort().join('|') + '|sim' : `${l.from}|${l.to}|${l.type}`;
  if (dup.has(k)) { warns.push(`${l.file}: the ${l.key} link with "${l.from}" is written twice, kept once`); continue; }
  dup.add(k);
  links.push({ from: l.from, to: l.to, type: l.type, note: l.note });
}
const next = new Map();
links.filter(l => l.type === 'pre').forEach(l => { if (!next.has(l.from)) next.set(l.from, []); next.get(l.from).push(l.to); });
const state = new Map();
(function findCycle() {
  const stack = [];
  const visit = id => {
    state.set(id, 1); stack.push(id);
    for (const t of next.get(id) || []) {
      if (state.get(t) === 1) { errors.push(`Prerequisites form a cycle: ${stack.slice(stack.indexOf(t)).concat(t).join(' → ')}. Remove one of these requires`); return true; }
      if (!state.has(t) && visit(t)) return true;
    }
    stack.pop(); state.set(id, 2); return false;
  };
  for (const id of noteIds) if (!state.has(id) && visit(id)) return;
})();

const nNotes = allNotes.length, nCh = courses.reduce((s, c) => s + c.chapters.length, 0);
warns.forEach(w => console.warn('note   ' + w));
if (errors.length) {
  errors.forEach(e => console.error('ERROR  ' + e));
  console.error(`\n${errors.length} error(s). The page was not updated.`);
  process.exit(1);
}
console.log(`Checks passed: ${courses.length} courses, ${nCh} chapters, ${nNotes} topics, ${links.length} links, ${widgetNames.size} interactive figures.`);
// Inbox: quick notes and raw lecture records that have not been split into topics yet
const INBOX = path.join(KDIR, '_inbox');
const countInbox = d => !fs.existsSync(d) ? 0 : fs.readdirSync(d, { withFileTypes: true }).reduce((s, e) => e.name.startsWith('_') || e.name.startsWith('.') ? s : s + (e.isDirectory() ? countInbox(path.join(d, e.name)) : 1), 0);
const nInbox = countInbox(INBOX);
if (nInbox) console.log(`The inbox ${rel(INBOX)} still holds ${nInbox} note(s) not yet split into topics.`);
if (checkOnly) process.exit(0);

if (!fs.existsSync(TPL)) { console.error(`Page template ${rel(TPL)} is missing`); process.exit(1); }
const MARK = '/*__DATA__*/null', WMARK = '/*__WIDGETS__*/';
const tpl = fs.readFileSync(TPL, 'utf8');
if (!tpl.includes(MARK) || !tpl.includes(WMARK)) { console.error(`${rel(TPL)} has lost a placeholder (${MARK} or ${WMARK})`); process.exit(1); }
const data = JSON.stringify({ sample: !!site.sample, courses, links }).replace(/</g, '\\u003c');
// The Liquid Glass UI bundle (vendor/build makes it). Without the file the page still works, with its CSS look.
const VMARK = '/*__VENDOR__*/', vendorFile = path.join(ROOT, 'src', 'vendor', 'liquid-glass.bundle.js');
const vendorCode = fs.existsSync(vendorFile) ? fs.readFileSync(vendorFile, 'utf8').replace(/<\/script/gi, '<\\/script') : '';
const html = tpl.split(VMARK).join(vendorCode).split(WMARK).join(widgetCode.replace(/<\/script/gi, '<\\/script')).split(MARK).join(data);
fs.writeFileSync(OUT, html);
console.log(`Built ${rel(OUT)} (${(html.length / 1024).toFixed(0)} KB)`);
