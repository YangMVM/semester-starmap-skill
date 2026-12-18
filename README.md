<h1 align="center">Semester Map</h1>

<p align="center">
  A skill for Claude that turns a semester of university courses into one interactive map of linked revision notes.
</p>

<p align="center">
  <img src="docs/screenshots/map-3d.jpg" alt="The whole semester as a 3D map, in the dark look" width="100%">
</p>

Give Claude a course page link or a folder of slides. It reads every lecture and tutorial, writes one short note per idea, draws the figures, links the ideas by what depends on what, and builds a single page you can study from.

## Features

### A map of everything you have to learn

Every idea from a lecture is one note, called a topic. Topics sit in chapters, chapters in courses, and lines show what must be understood first. Zoom out for the whole semester, zoom in for one chapter. A wider halo marks a topic that many later topics stand on, so you can see what to revise first.

<p align="center">
  <img src="docs/screenshots/map-2d.jpg" alt="The 2D map with one topic selected and its side panel open" width="100%">
</p>

- **Four views**: 3D and 2D maps, the Atlas, and a List with progress bars.
- **Navigator**: the side panel of a topic reads left to right. What to learn first, this topic, what it unlocks.
- **Filters**: hide a course or a kind of link with a click, or drag a chip to show only that one.
- **Search** by title or by number.

### Atlas: every course at a glance

A radial overview. Each course takes an arc, with its chapters on the inner ring and its topics outside. Links between topics bend through the middle.

<p align="center">
  <img src="docs/screenshots/atlas.jpg" alt="The Atlas view: four courses as arcs round the centre" width="100%">
</p>

### Notes written to be revised from

Each note opens with the point, then the mechanism, the equation with every symbol defined, a worked example with numbers, and the usual mistake. Maths is typeset. Figures are drawn for the note and are interactive: move a slider or drag a handle and the diagram answers.

<p align="center">
  <img src="docs/screenshots/note.jpg" alt="A note with an interactive figure, in the dark look" width="100%">
</p>

### Tutorials with fold-away solutions

Tutorial sheets are part of the map. Each question is restated in full, with its worked solution folded away until you have tried it. Tutorial topics link back to the lecture topics they use.

<p align="center">
  <img src="docs/screenshots/tutorial.jpg" alt="A tutorial question with its solution folded away" width="100%">
</p>

### Track what you know

- **Marks**: Key point, Mastered, Not yet, on every topic. Filter the map or the list by any of them.
- **Annotations**: select text in a note to highlight it, colour it, box it, or write your own note on it.
- **Exam countdowns**: set a date per course and see what is left, with how many topics are still not mastered.
- **Sync**: published as a Claude artifact, your marks, annotations and exam dates follow you across devices. Opened as a file, they stay in that browser, with export and import as backup.

<p align="center">
  <img src="docs/screenshots/list.jpg" alt="The List view with a chapter open, in the dark look" width="100%">
</p>

### Light and dark

Two looks, switched with one button. Until you choose, the page follows your device. Figures change with the page without losing their state.

## How it works

Notes are plain Markdown files in folders, one file per topic. A build script checks them (ids, links, figures) and writes one self-contained HTML page. The skill tells Claude how to run the whole pipeline:

1. **Get the material** from a course page (Moodle, Canvas and the like) or local PDF and PowerPoint files, after agreeing with you what to take.
2. **Plan the course**: one chapter per lecture, plus the tutorials.
3. **Write in parallel**: one writer per lecture, each with its own brief, so a whole course takes one sitting.
4. **Check** every note and figure, then **link** the chapters together.
5. **Build, preview and publish.**

## Install

Copy the `semester-starmap` folder into your skills folder:

- Claude Code, for one project: `<project>/.claude/skills/semester-starmap/`
- Claude Code, for every project: `~/.claude/skills/semester-starmap/`

Then ask Claude for something like "set up a semester map for my courses" or "add this module to my map", with a course page link or a folder of slides.

### What you need

- Node 18 or later, to build and preview the page.
- Python 3 with `pymupdf` and `pillow`, to prepare PDF slides.
- LibreOffice, only if your slides are PowerPoint or Word files.

## What is inside

| Path | What it is |
|---|---|
| `semester-starmap/SKILL.md` | The instructions Claude follows |
| `semester-starmap/references/` | Guides for each step, and example notes that show the expected standard |
| `semester-starmap/scripts/init-project.js` | Creates a new project from the starter |
| `semester-starmap/assets/starter/` | The engine: build script, page template, tools, and an empty notes folder |

`semester-starmap/assets/starter/USER-GUIDE.md` is the manual for whoever studies from the finished page.

## Credits

- **Glass engine.** The glass of the buttons, cards and sliding lenses is drawn by [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen (MIT licence; documentation at [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/docs)). Its source is included under `semester-starmap/assets/starter/vendor/liquid-glass/` with its licence, the commit it was taken from, and a note of the few local changes.
- **Atlas and Navigator.** The idea of the Atlas view and of the Navigator comes from a video by the Bilibili creator 弗里克-Fryderyk, [马拉松风格的 Obsidian 卡片笔记法知识库：成为宇宙知识管理员（？）](https://www.bilibili.com/video/BV1WM11zeEbE/), about a card-note knowledge base for Obsidian. The implementation here is independent; the idea is theirs.

## Licence

MIT, see [LICENSE](LICENSE). Two parts are not covered by it:

- **Liquid Glass UI**, which has its own MIT licence, kept beside its source.
- **The example notes** in `semester-starmap/references/examples/`. They were written from a university machine learning course to show the format and standard. The questions they restate belong to the course, so treat them as examples to read, not as material to reuse.
