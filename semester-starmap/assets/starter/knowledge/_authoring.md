# Authoring guide: turning a lecture into topics

This is the house style for course notes in this project. It is written for whoever turns a lecture into topics, person or agent.

## Who reads the notes

A student revising for the exam, who attended the lecture weeks ago. They want to understand each idea, see the diagram that explains it, and be able to reproduce the calculation. Write for them: plain English, complete sentences, British spelling (tyre, colour, centre).

## What good notes look like

- **Reorganised, not transcribed.** Group the lecture by idea, not by slide order. Skip admin slides, anecdotes and repeated title slides.
- **In your own words.** Explain; never copy slide sentences. Every claim must be supported by the slides (or be standard textbook physics that the slides clearly rely on). Do not invent numbers, dates or data. If the slides are ambiguous, say what is standard and flag it in your final report.
- **One idea per topic.** A topic answers one question a student could be asked. 250 to 700 words of body. If a topic needs more than four sections, split it or give it sub-topics.
- **Every topic opens with the point.** First paragraph: what this is and why it matters, in two or three sentences. Then the mechanism, then the equation, then a worked number, then pitfalls.
- **Equations are explained.** Define every symbol with its unit the first time it appears (a small table works well). State assumptions. Where the slides give a derivation, give its key steps.
- **Worked examples** use `:::example` with real numbers and units, ending in a sentence that says what the answer means.
- **One `:::key` box per topic** with the single thing to remember. Use `:::warn` for the usual mistake, `:::def` for a definition.
- **Figures carry the explanation.** These lectures lean on diagrams, so the notes must too. See "Figures" below.

Aim for 7 to 12 topics per lecture (sub-topics count), and 5 to 9 figures per lecture, unless the project's settings (below, if present) say otherwise: a project may ask for fewer figures or none.

## Files

```
knowledge/1-vehicle-dynamics/
  3-Vehicle Dynamics/            the chapter for lecture 3 (already exists)
    1-resistance-forces.md       a topic: number-id.md, numbers set the reading order
    2-traction-limits.md
    2-traction-limits/           optional sub-topics of topic 2 (same number)
      1-fwd-vs-rwd.md
  _widgets/
    l3.js                        all figures for lecture 3
```

Order topics so that reading 1, 2, 3 ... makes sense as a study sequence.

## Topic format

```markdown
---
id: l3-rolling-resistance
title: Rolling resistance
summary: Why a rolling tyre resists motion and how the loss scales with load and speed.
formula: F_r = C_{rr}\, m g \cos\theta
source: L3 slides 12-18
requires:
  - l3-forces-overview | Rolling resistance is one of the four resistances introduced there
similar:
  - l3-aero-drag | Both oppose motion, but drag grows with speed squared
---

Body in Markdown ...
```

- `id`: prefix with the lecture, `l3-...`. Lower case, hyphens, unique.
- `title`: short noun phrase. `summary`: one plain sentence, no maths, no trailing colon.
- `formula`: optional, the topic's headline equation in LaTeX on one line. Backslashes are written as is.
- `source`: lecture and slide numbers, so the reader can go back to the slides.
- Leave out `important` and `mastered`. They are the reader's own marks, set on the page. If a topic is especially exam-relevant, say why in the text.
- `requires`: topics that must be understood first. `similar`: topics easily confused with this one. `uses`: applies another topic's result. Each item is `other-id | one-line reason`. **Only link to topics in your own chapter**; cross-chapter links are added afterwards by whoever coordinates the course, from a list in `knowledge/_links/` applied with `node tools/add-links.js`. Do not create cycles in `requires`.
- `boundary`: optional plain sentences saying what the topic deliberately leaves out.

## Body syntax

The reader understands: `##` and `###` headings, paragraphs, `-` and `1.` lists (indent two spaces to nest), tables, `>` quotes, fenced code, `**bold**`, `*italic*`, `==highlight==`, `` `code` ``, inline maths `$...$`, display maths between lines holding only `$$`, links `[text](https://...)`, and `[[topic-id]]` or `[[topic-id|link text]]` to point at another topic.

Containers open with `:::kind Optional title` and close with a line holding only `:::`. Kinds: `note`, `tip`, `warn`, `key`, `def`, `example`, `question`, `solution` (collapsed until clicked; nest it inside a `question`), and `widget`.

Rules that avoid rendering bugs:

- Leave a blank line before and after lists, tables, display maths and containers.
- Inside a table cell do not use `|` in maths; write `\vert` or `\mid`.
- A paragraph must not begin with `<`. Do not write raw HTML.
- Do not use `$` for currency.
- Units in maths: `$F = 4200\ \text{N}$`.

`knowledge/_examples/how-notes-work.md` is a working example of every block.

## Figures

Do **not** embed slide images. Redraw the idea as an original SVG figure, and make it interactive wherever a quantity can sensibly be varied: a slider for speed, load, slip angle or compression ratio; a draggable force vector; a toggle between two designs. A static labelled diagram is fine when nothing varies (for example the layers of a tyre), but prefer at least a toggle that highlights parts. Each figure should teach one thing, and its caption should say what to try and what to notice.

Place a figure in a topic with:

```markdown
:::widget l3-traction-circle
caption: Drag the force vector. It turns red when the demand leaves the friction circle and the tyre slides.
:::
```

Define it in the course's `_widgets/lN.js` (one file per lecture). The file is plain browser JavaScript; `widget` and `kit` are provided:

```js
widget('l3-example', (root, opts, kit) => {
  const W = 640, H = 300;
  const svg = kit.svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'What the figure shows, in one sentence' }, root);
  const ax = kit.axes(svg, { box: [60, 20, 620, 250], x: [0, 40], y: [0, 2000], xticks: [0, 10, 20, 30, 40], yticks: [0, 1000, 2000], xlabel: 'Speed (m/s)', ylabel: 'Force (N)' });
  const curve = kit.svg('path', { fill: 'none', stroke: kit.focus, 'stroke-width': 2 }, svg);
  const out = kit.readout(root);
  let cd = 0.3;
  const draw = () => {
    kit.set(curve, { d: ax.curve(v => 0.5 * 1.2 * cd * 2.2 * v * v) });
    out.textContent = `Drag at 30 m/s = ${(0.5 * 1.2 * cd * 2.2 * 900).toFixed(0)} N`;
  };
  kit.slider(root, { label: 'Drag coefficient', min: 0.2, max: 0.6, step: 0.01, value: cd, fmt: v => v.toFixed(2) }, v => { cd = v; draw(); });
  draw();
});
```

### The kit

| Call | What it does |
|---|---|
| `kit.svg(tag, attrs, parent)` | Create an SVG element, set attributes, append to `parent`, return it. The special attribute `text` sets the text content. |
| `kit.html(tag, attrs, parent)` | The same for an HTML element. |
| `kit.set(el, attrs)` | Update attributes (and `text`). |
| `kit.slider(root, { label, min, max, step, value, unit, fmt }, v => {})` | Add a labelled slider under the figure. `fmt` formats the shown value. Returns `{ value, set(v) }`. |
| `kit.choice(root, { label, value, options: [[value, 'Text'], ...] }, v => {})` | Add a row of toggle buttons. Returns `{ value }`. |
| `kit.readout(root)` | Add a monospace line for live numbers; set its `textContent`. Create it after the svg and before the controls. |
| `kit.arrow(parent, x1, y1, x2, y2, color, width)` | Draw an arrow for a force or velocity. Returns `{ set(x1, y1, x2, y2) }`. |
| `kit.axes(svg, { box: [l, t, r, b], x: [min, max], y: [min, max], xticks, yticks, xlabel, ylabel })` | Draw plot axes with gridlines. Returns `{ X(v), Y(v), curve(fn, n, from, to) }`; `curve` gives the `d` for a path of `y = fn(x)`. Leave 60 px on the left and 45 px at the bottom of the box for labels. |
| `kit.drag(svg, target, (x, y) => {})` | Make `target` draggable; the callback gets viewBox coordinates. Clamp them yourself. |
| Colours | `kit.ink` (main outlines, near black), `kit.soft` (secondary grey), `kit.line` (faint grid), `kit.focus` (golden yellow highlight), `kit.ok` (green), `kit.bad` (red), `kit.sky` (the figure's white background, for masks). Also use `#d4500f` (the course orange), `#0b9fc9` (cyan), `#6a4be0` (violet). |

### Rules for figure code

- Build everything with `kit.svg` / `kit.html` and keep references in variables. **No `innerHTML`, no `querySelector`, no `getBBox`, no `document.getElementById`, no external libraries, no network.**
- One `<svg>` with a `viewBox` about 640 wide and 240 to 400 tall; it scales to the page. Background is white (`#ffffff`), so draw in dark or saturated colours. Tint areas with a low-alpha fill such as `rgba(106,75,224,0.12)`; never fill large areas with a dark colour. Draw for white only: the page converts the colours by itself in its dark look, as long as they are hex or `rgba()` values set through the kit.
- Text: default 12 px and soft grey. Add `class: 'hi'` for strong (black) text, `class: 'mono'` for numbers. Minimum 11 px. Keep labels clear of lines and of each other at every slider position; do not let anything leave the viewBox.
- Do not use SVG `<marker>` or `id` attributes (ids clash between figures on one page); use `kit.arrow` for arrowheads.
- Numbers shown to the reader need sensible precision and units. Guard divisions and square roots so no `NaN` appears at any slider position.
- The physics must be right and must match the equations in the topic. Use realistic default values (take them from the slides where given).
- No free-running animation. If motion helps, drive it from a slider, or use `requestAnimationFrame` only while a "Play" button is active.
- Names: prefix with the lecture, `l3-...`, unique.

## Check your work

Run from the project root:

```
node tools/check-widgets.js l3      mounts your figures in a fake DOM, moves every control, reports exceptions and NaN
node build.js --check               validates every topic (metadata, ids, links, figure names)
```

Fix every error that names one of your files. Other people may be writing other chapters at the same time, so ignore errors that only name their files, and never edit files outside your own chapter folder and your own `_widgets/lN.js`. Do not run `node build.js` without `--check`.
