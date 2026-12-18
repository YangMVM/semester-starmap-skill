#!/usr/bin/env node
/* Smoke test for interactive figures. Mounts every widget against a stand-in DOM, then moves every slider,
   presses every button and drags every handle, and reports exceptions and NaN / undefined values written to the page.
   Usage: node tools/check-widgets.js [name-filter]
   It cannot judge how a figure looks: open the page for that. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), filter = process.argv[2] || '';
let problems = [], where = '';
const flag = (what, v) => { if (/NaN|undefined|Infinity|\[object/.test(String(v))) problems.push(`${where}: ${what} = "${String(v).slice(0, 60)}"`); };
class El {
  constructor(tag) { this.tagName = String(tag).toUpperCase(); this.attrs = {}; this.children = []; this.listeners = {}; this.style = {}; this.dataset = {}; this._t = ''; this.classList = { add() {}, remove() {}, toggle() {}, contains() { return false; } }; }
  setAttribute(k, v) { this.attrs[k] = String(v); flag(`<${this.tagName.toLowerCase()} ${k}>`, v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  removeAttribute(k) { delete this.attrs[k]; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  append(...cs) { cs.forEach(c => this.appendChild(c)); }
  removeChild(c) { this.children = this.children.filter(x => x !== c); return c; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  replaceChildren(...cs) { this.children = []; this.append(...cs); }
  get textContent() { return this._t; }
  set textContent(v) { this._t = String(v); this.children = []; flag(`<${this.tagName.toLowerCase()}> text`, v); }
  set innerHTML(v) { throw new Error('innerHTML is not allowed in widgets: build elements with kit.svg / kit.html'); }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  removeEventListener() {}
  querySelector(sel) { if (sel === ':scope > .wg-ctl') return this.children.find(c => (c.attrs.class || '').split(' ').includes('wg-ctl')) || null; throw new Error(`querySelector("${sel}") is not allowed in widgets: keep references to the elements you create`); }
  querySelectorAll(sel) { throw new Error(`querySelectorAll("${sel}") is not allowed in widgets`); }
  get value() { return this.attrs.value; } set value(v) { this.attrs.value = String(v); }
  setPointerCapture() {} releasePointerCapture() {} hasPointerCapture() { return true; } focus() {}
  getScreenCTM() { return { inverse() { return {}; } }; }
  getBoundingClientRect() { return { left: 0, top: 0, width: 640, height: 360, right: 640, bottom: 360 }; }
  walk(fn) { fn(this); this.children.forEach(c => c.walk(fn)); }
}
const document = { createElementNS: (ns, t) => new El(t), createElement: t => new El(t) };
class DOMPoint { constructor(x, y) { this.x = x; this.y = y; } matrixTransform() { return { x: this.x, y: this.y }; } }
let frames = [];
const raf = fn => { frames.push(fn); return frames.length; };

const tpl = fs.readFileSync(path.join(ROOT, 'src', 'template.html'), 'utf8');
const a = tpl.indexOf('const WIDGETS = {}'), b = tpl.indexOf('function mountWidgets');
if (a < 0 || b < 0) { console.error('Could not find the widget kit in src/template.html'); process.exit(1); }
const env = new Function('document', 'DOMPoint', 'INK', 'SOFT', 'FOCUS', 'OK', 'BAD', 'SKY', 'tok', tpl.slice(a, b) + '\nreturn { WIDGETS, kit, widget };')(document, DOMPoint, '#eef0fb', '#98a1c8', '#ffe08a', '#8ee66b', '#ff6b5e', '#000000', () => '#262d58');

const files = [];
const add = dir => { if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => files.push(path.join(dir, f))); };
add(path.join(ROOT, 'src', 'widgets'));
for (const d of fs.readdirSync(path.join(ROOT, 'knowledge'), { withFileTypes: true })) if (d.isDirectory() && !d.name.startsWith('_')) add(path.join(ROOT, 'knowledge', d.name, '_widgets'));
const owner = {};
for (const f of files) {
  const before = new Set(Object.keys(env.WIDGETS));
  try { new Function('widget', 'kit', 'requestAnimationFrame', 'cancelAnimationFrame', 'document', 'DOMPoint', fs.readFileSync(f, 'utf8'))(env.widget, env.kit, raf, () => {}, document, DOMPoint); }
  catch (e) { console.log(`FAIL  ${path.relative(ROOT, f)}: ${e.message}`); process.exitCode = 1; }
  Object.keys(env.WIDGETS).forEach(n => { if (!before.has(n)) owner[n] = path.basename(f); });
}
const ev = (x, y) => ({ clientX: x, clientY: y, pointerId: 1, buttons: 1, preventDefault() {}, stopPropagation() {} });
let bad = 0, n = 0;
for (const name of Object.keys(env.WIDGETS).sort()) {
  if (filter && !name.includes(filter) && !owner[name].includes(filter)) continue;
  n++; problems = []; frames = []; where = 'mount';
  const root = new El('div');
  try {
    env.WIDGETS[name](root, {}, env.kit);
    const runFrames = () => { for (let k = 0; k < 3 && frames.length; k++) { const q = frames; frames = []; q.forEach((fn, i) => fn(1000 + k * 16 + i)); } };
    runFrames();
    const els = []; root.walk(e => els.push(e));
    for (const e of els) {
      if (e.tagName === 'INPUT' && e.attrs.type === 'range') for (const v of [e.attrs.min, e.attrs.max, (Number(e.attrs.min) + Number(e.attrs.max)) / 2]) { where = `slider at ${v}`; e.value = v; (e.listeners.input || []).forEach(fn => fn({ target: e })); }
      if (e.tagName === 'BUTTON') { where = `button "${e.textContent}"`; (e.listeners.click || []).forEach(fn => fn({ target: e, preventDefault() {} })); }
      if (e.listeners.pointerdown) for (const [x, y] of [[0, 0], [320, 180], [640, 360], [100, 300]]) { where = `drag to ${x},${y}`; e.listeners.pointerdown.forEach(fn => fn(ev(x, y))); (e.listeners.pointermove || []).forEach(fn => fn(ev(x + 7, y - 5))); (e.listeners.pointerup || []).forEach(fn => fn(ev(x, y))); }
      runFrames();
    }
    let svg = 0, ctl = 0; root.walk(e => { if (e.tagName === 'SVG') svg++; if (e.tagName === 'INPUT' || e.tagName === 'BUTTON' || e.listeners.pointerdown) ctl++; });
    if (!svg) problems.push('draws no <svg>');
    const uniq = [...new Set(problems)];
    if (uniq.length) { bad++; console.log(`FAIL  ${name} (${owner[name]})\n      ` + uniq.slice(0, 6).join('\n      ')); } else console.log(`ok    ${name} (${owner[name]}, ${ctl} control${ctl === 1 ? '' : 's'})`);
  } catch (e) { bad++; console.log(`FAIL  ${name} (${owner[name]}) threw during ${where}: ${e.message}`); }
}
console.log(`\n${n} figure(s) checked, ${bad} failing.`);
if (bad) process.exitCode = 1;
