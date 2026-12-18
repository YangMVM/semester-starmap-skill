# Semester Map

A semester of notes as a map you can rotate, zoom and read. Every idea is one Markdown file (a "topic"). Run the build once and the page updates.

New here, or only want to study from the map? Read [USER-GUIDE.md](USER-GUIDE.md): reading, marks, annotations, syncing across devices, and getting a course added. This README is the reference for the files behind the page.

Open `semester-starmap.html` in a browser. It has a light and a dark look, switched with the sun / moon button. Four views, switched in the top bar:

- **3D / 2D**: the map. Chapters are spread evenly round their course and topics round their chapter, in number order: in 2D on a ring, starting at 12 o'clock and going clockwise; in 3D over a sphere, starting at the top and spiralling down. From far away you see courses and chapters; closer in, topics and sub-topics appear. Every topic is the same size; a wider halo marks a more foundational topic. Select a chapter or topic and the names of everything directly under it are always shown.
- **Atlas**: a radial overview. Each course takes an arc; rings go outward from chapters (squares) to topics to sub-topics.
- **List**: every course, chapter and topic as tiles and rows. Click a chapter tile to open its topics, click a topic to read it. Each row has the three mark buttons, and each tile shows a progress bar and mark counts.

Click a topic in any view to read it. The full note has readable typography, maths, callouts, tutorial questions with fold-away solutions, and interactive figures. Select any text in a note to highlight it, colour it, box it or attach a note of your own. Use the Previous / Next buttons or the arrow keys to read a chapter in order.

In the topic views, the side panel shows a **Navigator**: read it left to right. Left is what to learn first, the middle is the current topic, right is what it unlocks. Above is its chapter, below are its sub-topics, and dashed lines join similar topics.

## Folder layout

```
knowledge/                      all notes live here
  _site.json                    page settings ("sample": true shows a "Sample data" badge)
  _template.md                  template for a new topic
  _authoring.md                 house style for turning a lecture into topics and figures
  _inbox/                       raw lecture notes and passing thoughts, not yet split into topics
  _sources/                     downloaded course material (slides, tutorials); never built into the page
  _links/                       lists of links between chapters and courses, applied with tools/add-links.js
  1-vehicle-dynamics/           a course. The number is the course number
    _course.md                  course name, short code, colour, one-line description
    _widgets/                   scripts that draw this course's interactive figures
    3-Vehicle Dynamics/         a chapter. The folder name after the number is the chapter title
      1-forces.md               a topic. The number is its place in the chapter
      2-traction.md
      2-traction/               optional: sub-topics of topic 2, numbered 1.3.2.1, 1.3.2.2 ...
        1-fwd-vs-rwd.md
src/template.html               the page itself (look and behaviour)
src/widgets/                    figures shared by all courses
tools/                          helpers: prep-sources.py and html-to-text.py (prepare downloaded material),
                                check-widgets.js (smoke test for figures), add-links.js (add links from a list),
                                serve.js (preview the built page on localhost)
build.js                        the build script
semester-starmap.html           the built page. Do not edit by hand; it is overwritten
```

Anything whose name starts with `_` or `.` is skipped by the build, so use that for drafts.

## Adding a topic

1. Copy `knowledge/_template.md` into the chapter folder.
2. Rename it `number-id.md`, for example `3-rolling-resistance.md`. The number must be unused in that folder.
3. Fill it in (see below).
4. Double-click `build.bat`, or run `node build.js`.
5. Open `semester-starmap.html`.

A new chapter is a new `number-Chapter title` folder. A new course is a new `number-name` folder with a `_course.md` in it.

## Topic format

```markdown
---
id: l3-rolling-resistance
title: Rolling resistance
summary: Why a rolling tyre resists motion and how the loss scales with load.
formula: F_{rr} = C_{rr}\, m g \cos\theta
source: L3 slides 22-25
requires:
  - l3-forces | Rolling resistance is one of the three resistances introduced there
---

The body, in Markdown.
```

The lines between the `---` markers are metadata; the body follows.

| Key | Required | Meaning |
|---|---|---|
| `title` | yes | The topic's title |
| `id` | no | The topic's unique name, used by other topics to link to it. Defaults to the file name after the number. No spaces, `\|` or `/` |
| `summary` | recommended | One plain sentence, no maths. Shown on the map, in the list and at the top of the note |
| `formula` | no | The headline equation in LaTeX, on one line |
| `source` | recommended | Where it came from, such as slide numbers. The build reminds you when it is missing |
| `requires` | no | Topics to learn first |
| `uses` | no | Topics whose results this one applies |
| `similar` | no | Topics that are alike or easily confused |
| `boundary` | no | What this topic deliberately does not cover |
| `important` | no | `yes` marks a key point |
| `mastered` | no | `yes` mastered, `no` not yet, absent means not judged |

LaTeX backslashes are written as they are; nothing needs escaping.

## Writing the body

| You write | You get |
|---|---|
| `## Heading`, `### Sub-heading` | Section headings |
| A blank line | A new paragraph |
| `**bold**`, `*italic*`, `==highlight==`, `` `code` `` | Inline styles |
| `$F = \mu N$` | Inline maths |
| `$$` on its own line, the equation, `$$` on its own line | Display maths |
| `- item` or `1. item` (indent two spaces to nest) | Lists |
| `\| a \| b \|` rows with a `\|---\|---\|` line under the header | A table |
| `> text` | A quotation |
| `[[topic-id]]` or `[[topic-id\|link text]]` | A link to another topic |
| `[text](https://...)` | A web link |
| `![caption](_img/picture.png)` on its own line | A picture, embedded into the page at build time. The path is relative to the topic file |

Callouts open with `:::kind Optional title` and close with a line holding only `:::`.

| Kind | Use it for |
|---|---|
| `key` | The one thing to remember |
| `def` | A definition |
| `note`, `tip` | Side remarks |
| `warn` | The usual mistake |
| `example` | A worked example |
| `question` | A tutorial or exam question |
| `solution` | Its answer, folded away until clicked. Put it inside the `question` |
| `widget` | An interactive figure (next section) |

`knowledge/_examples/how-notes-work.md` shows every block in use.

## Interactive figures

A figure is drawn by a small script instead of being a static picture, so the reader can move a slider or drag a force and see the diagram respond. Place one in a topic with:

```markdown
:::widget l3-traction-circle
caption: Drag the force vector. It turns red when it leaves the friction circle.
:::
```

The script goes in the course's `_widgets/` folder (or `src/widgets/` if several courses share it) and registers itself by name:

```js
widget('l3-traction-circle', (root, opts, kit) => {
  const svg = kit.svg('svg', { viewBox: '0 0 640 300' }, root);
  // draw with kit.svg, add controls with kit.slider / kit.choice / kit.drag
});
```

`knowledge/_authoring.md` documents the `kit` helpers and the rules that keep figures consistent. `src/widgets/demo.js` is a minimal example. Before building, run the smoke test, which mounts every figure, moves every control and reports errors:

```
node tools/check-widgets.js
```

## Links between topics

Write the link in the topic that is learnt **later**, one per line:

```
requires:
  - other-id | one line saying why
```

- `requires`: the other topic must be understood first. Drawn as an arrow from it to this topic.
- `uses`: this topic applies the other one (typical for links across courses).
- `similar`: the two are alike or need contrasting. Write it in either topic, not both.

The text after the bar is optional, but it is what the panel shows as the reason for the link.

**A topic's halo comes from `requires`.** The more later topics depend on a topic, directly or through a chain, the wider its halo. So record real prerequisites and nothing else.

## Marks: key point, mastered, not yet

Each topic can carry two independent marks:

- **Key point**: a red bookmark shown in the List view, the side panel and the note. It is not drawn on the map; use the Key filter in the top bar to light key points up there.
- **Mastered / Not yet**: a solid green ring or a dashed red ring. Click the same button again to clear it.

Two ways to set them:

1. **On the page**: the buttons are in the side panel, at the top of the full note, and on every row of the List view. These marks are saved in the browser and survive a rebuild. On the published page, opened while signed in to Claude, they also sync across devices (see "Annotations and where they are kept").
2. **In the file**: `important: yes`, `mastered: yes` or `mastered: no` in the metadata. These are the starting values and travel with the file.

Where both exist, the page wins.

The top bar has **Key**, **Not yet** and **Mastered** filters with counts. Click one to light up only those topics on the map, or to narrow the List view to chapters that contain them. Click again to clear.

## Exam dates

The **Exams** button in the top bar holds one exam date per course, set on the page from a calendar. The countdown is shown in the button, on the course chips, beside course names on the map and in the List view, and on the course card together with the number of topics not yet mastered. Dates are the reader's own data, like marks: they are kept in the browser under `semester-starmap-exams`, synced as the document `exams`, and included in the export file. Nothing about exams is written in `knowledge/`.

## Annotations and where they are kept

In the full note, select text to highlight it, colour it, box it, or write a note on it; click an annotation to change or remove it. Annotations are stored per topic and remember the text they cover, so they find their place again after a rebuild. A note whose paragraph has gone is kept as an "Unplaced note".

Marks and annotations are kept in three places, each a fallback for the next:

- **This browser** (always).
- **Cloud sync**, when the page is published as a Claude artifact with the `db`, `user` and `downloads` capabilities and opened by a signed-in person. Each person's data is private to them. The **My notes** button in the top bar shows the state: green synced, yellow connecting, grey this browser only, red failing or full.
- **A file**: **My notes → Export marks and notes** writes a JSON backup, and **Import from a file…** merges one back in.

Everything is stored by topic `id`, so **do not rename the id of a topic** that has been published: its marks and annotations would be orphaned. When republishing, always publish to the same address and leave the capabilities unchanged; a new address starts with an empty store.

## Boundaries

`boundary` says what a topic leaves out, which stops topics growing and separates look-alikes:

```
boundary:
  - l5-abs | Wheel lock and ABS are covered there, not here
  - Only steady-state cornering; no transient response
```

Text before a bar is another topic's id and becomes a link. With no bar it is a plain sentence. Boundaries appear in the panel and the note only; they draw no lines and do not affect the halo.

## Sub-topics

When one topic holds two or three things that could each be asked about separately, give it sub-topics: make a folder with the **same number** next to the topic file and put the sub-topics in it.

```
3-Vehicle Dynamics/
  2-traction.md           1.3.2
  2-traction/             its sub-topics (only the number in the folder name matters)
    1-fwd-vs-rwd.md       1.3.2.1
    2-gradeability.md     1.3.2.2
```

Sub-topics are written exactly like topics and can have sub-topics of their own. If the new material is only related to the topic, not part of it, make it a sibling topic and link the two instead.

## Numbering

The number is the path: `1-vehicle-dynamics/3-Vehicle Dynamics/2-traction.md` is `1.3.2`.

- Numbers come from names, so adding a topic never renumbers the others.
- To insert in the middle, use any free number. They need not be consecutive.

## Course file `_course.md`

```markdown
---
id: car
name: Vehicle Dynamics and Future Automotive Technologies
code: CAR
color: #d4500f
---

One line describing the course.
```

`code` is the short tag shown in the List view (defaults to the first four letters of the id). `color` is six hex digits (defaults to the next preset colour). `name` defaults to the folder name.

## Build and checks

```
node build.js           check everything and build the page
node build.js --check   check only
node tools/check-widgets.js [name]   smoke-test the interactive figures
```

The build stops, and names the file, when it finds:

- a file or folder without a number prefix, or a number used twice in one folder
- a missing `title`, or an `id` used twice
- a link to an `id` that does not exist, or to the topic itself
- prerequisites that form a cycle
- a sub-topic folder with no topic of the same number beside it
- a `boundary` item whose text before the bar is not a topic id
- a picture that cannot be found, or a figure name that no script defines
- a figure script with a syntax error

It only reminds you about: a topic with no `source`, an unknown metadata key, and `important` / `mastered` values other than yes or no.

## Study workflow

1. **In the lecture**, take notes in lecture order and drop them in `knowledge/_inbox/`. Format does not matter.
2. **Afterwards**, split each record into topics: one idea per topic, rewritten in your own words.
3. Give each topic a `source`, so you can go back to the slides.
4. Delete the record, or rename it with a leading `_` to keep it.

The build tells you how many inbox notes are still waiting.

## Limits

- Maths needs the network the first time (MathJax loads from a CDN). Offline, equations show as LaTeX source.
- In the Atlas, topic names show only when a topic is selected, hovered or zoomed past 2x.
- A chapter with very many topics makes a large ring, and long names on the left and right of a ring can run off a narrow window.
- Without cloud sync (the file opened from disk, or a signed-out visitor), marks and annotations live in one browser. Export them before clearing browser data.

## Liquid glass (third-party engine)

The glass (top-bar buttons, chips and search field, the note card, buttons in the card, the reader and the list, and the travelling lens of every segmented control) is drawn by the Liquid Glass UI engine and components, MIT licensed, by Bilal Abdullah Gürşen: https://github.com/bilalgursen/liquid-glass. The files are used as published.

- `vendor/liquid-glass/src/` holds the library's component files, `LICENSE` its licence and `COMMIT` the commit they were taken from.
- `vendor/build/adapter.jsx` mounts the library's `GlassLayer` and `GlassLens` on elements of the page (it is the only file there that is ours). `vendor/build/build.mjs` bundles library, adapter and React into `src/vendor/liquid-glass.bundle.js`.
- `node build.js` inlines that bundle into the page. If the bundle file is missing, or the browser has no WebGL2, the page keeps its CSS look.

To update the library: replace `vendor/liquid-glass/src`, then run `npm install` and `npm run build` in `vendor/build`, then `node build.js`.

One local change has been made to the kit source: a `dropletSide` option on `GlassLayer`, so that a chip's gooey droplet can come off its left end (the "show only this" eye in the legend card). It is described in `vendor/liquid-glass/LOCAL-CHANGES.txt`.

## Credits

- **Glass engine**: Liquid Glass UI by Bilal Abdullah Gürşen, https://github.com/bilalgursen/liquid-glass (MIT; documentation at https://liquidglass.onemorethink.dev/docs). See "Liquid glass" above.
- **Atlas and Navigator**: the idea of the Atlas view and of the Navigator comes from a video by the Bilibili creator 弗里克-Fryderyk, "马拉松风格的 Obsidian 卡片笔记法知识库：成为宇宙知识管理员（？）", https://www.bilibili.com/video/BV1WM11zeEbE/ . The implementation here is independent.
