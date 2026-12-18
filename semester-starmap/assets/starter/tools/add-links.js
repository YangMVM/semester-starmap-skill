#!/usr/bin/env node
/* Adds links to topic files from a plain list, so cross-chapter and cross-course links can be written in one place
   after the chapters exist.

     node tools/add-links.js links.txt          add the links
     node tools/add-links.js links.txt --dry    only report what would change

   One link per line:   target-id | requires|uses|similar | other-id | reason
   The link is written into the target topic's metadata, exactly as if it had been typed there:
     requires  the other topic must be understood first
     uses      the target applies the other topic's result
     similar   the two are easily confused or say the same thing in two places
   Blank lines and lines starting with # are skipped. A link that is already there is left alone.
   Run node build.js --check afterwards. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'knowledge');
const [, , listFile, flag] = process.argv;
if (!listFile) { console.error('Usage: node tools/add-links.js <list file> [--dry]'); process.exit(1); }
const dry = flag === '--dry';

const files = {};
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!e.name.startsWith('_')) walk(full); continue; }
    if (!e.name.endsWith('.md') || e.name.startsWith('_')) continue;
    const m = fs.readFileSync(full, 'utf8').match(/^---\r?\n[\s\S]*?^id:\s*(\S+)/m);
    if (m) files[m[1]] = full;
  }
})(root);

const KEYS = ['requires', 'uses', 'similar'];
let added = 0, skipped = 0, bad = 0;
const byTarget = new Map();
fs.readFileSync(listFile, 'utf8').split(/\r?\n/).forEach((line, i) => {
  if (!line.trim() || line.trim().startsWith('#')) return;
  const [target, key, other, ...rest] = line.split('|').map(s => s.trim()), reason = rest.join('|').trim();
  const fail = why => { console.error(`line ${i + 1}: ${why}: ${line}`); bad++; };
  if (!KEYS.includes(key)) return fail('the link type must be requires, uses or similar');
  if (!files[target]) return fail(`no topic has the id "${target}"`);
  if (!files[other]) return fail(`no topic has the id "${other}"`);
  if (target === other) return fail('a topic cannot link to itself');
  if (!reason) return fail('the reason is missing');
  if (!byTarget.has(target)) byTarget.set(target, []);
  byTarget.get(target).push({ key, other, reason });
});
if (bad) { console.error(`${bad} line(s) are wrong. Nothing was changed.`); process.exit(1); }

for (const [target, list] of byTarget) {
  const file = files[target], text = fs.readFileSync(file, 'utf8'), nl = text.includes('\r\n') ? '\r\n' : '\n';
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const lines = m[1].split(/\r?\n/);
  for (const { key, other, reason } of list) {
    let at = lines.findIndex(l => l.trim() === `${key}:`);
    if (at < 0) { lines.push(`${key}:`); at = lines.length - 1; }
    let end = at + 1, has = false;
    while (end < lines.length && /^\s+-\s/.test(lines[end])) { if (lines[end].replace(/^\s+-\s*/, '').split('|')[0].trim() === other) has = true; end++; }
    if (has) { skipped++; continue; }
    lines.splice(end, 0, `  - ${other} | ${reason}`); added++;
  }
  if (!dry) fs.writeFileSync(file, text.replace(m[0], () => `---${nl}${lines.join(nl)}${nl}---`));
}
console.log(`${dry ? 'Would add' : 'Added'} ${added} link(s) to ${byTarget.size} topic(s); ${skipped} were already there.`);
