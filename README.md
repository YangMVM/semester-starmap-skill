<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-dark.svg">
    <img src="docs/logo/logo.svg" alt="Semester Map logo" width="52" align="absmiddle">
  </picture>
  Semester Map
</h1>

<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center">
  A skill for AI coding agents that turns your courses, semester after semester, into one interactive map of linked revision notes.<br>
  Works with Claude Code, Codex and other agentic tools.
</p>

<p align="center">
  <img src="docs/screenshots/map-3d.jpg" alt="The whole semester as a 3D map, in the dark look" width="100%">
</p>

Give your agent a course page link or a folder of slides. It reads every lecture and tutorial, writes one short note per idea, draws the figures, links the ideas by what depends on what, and builds a single page you can study from.

## Quick start: a prompt for your agent

The simplest way to install and use the skill is to let the agent do it. Paste this into your agentic tool and fill in the last two lines:

```text
Install and use the "Semester Map" skill from
https://github.com/YangMVM/semester-starmap-skill

1. Clone the repository. If you have a skills folder, copy the `semester-starmap`
   folder into it; otherwise keep the clone anywhere you can read.
2. Read `semester-starmap/SKILL.md` in full, and the reference files it points to
   as each step needs them. Follow it exactly.
3. Check that I have Node 18 or later and Python 3 with `pymupdf` and `pillow`.
   Tell me what is missing and ask before installing anything.
4. Before any other work, ask me the first-run questions in SKILL.md: how the course
   files get here, whether I want interactive figures, and which effort level
   (Lite, Standard or Full), with the token estimate for each.
5. Then create the project and build my first course. Do one course fully before
   starting another, and show me the page when it builds.

Project folder: <where the notes should live>
My course: <a course page link, or the folder that holds the slides and tutorials>
```

## Install by hand

Copy the `semester-starmap` folder to where your tool looks for skills:

- **Claude Code**, for one project: `<project>/.claude/skills/semester-starmap/`
- **Claude Code**, for every project: `~/.claude/skills/semester-starmap/`
- **Codex and other agents**: clone the repository anywhere and tell the agent to read `semester-starmap/SKILL.md`. The `AGENTS.md` file at the root of this repository says the same to tools that read it.

Then ask for something like "set up a semester map for my courses" or "add this module to my map", with a course page link or a folder of slides.

The skill is plain instructions and scripts. Where your tool has no subagents, no browser control or no artifact publishing, the skill says what to do instead: write chapters one at a time, work from a folder of files, and use the built HTML file directly.

### What you need

- Node 18 or later, to build and preview the page.
- Python 3 with `pymupdf` and `pillow`, to prepare PDF slides.
- LibreOffice, only if your slides are PowerPoint or Word files.

A course uses a lot of tokens: see [Token cost](#token-cost-read-this-before-you-start) before you start.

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

### Knowledge that links up, across courses and across semesters

This is the point of the map. Nothing ties it to one semester: keep adding courses term after term, and it becomes one map of everything you have studied. When a new topic rests on something you met before, an arrow leads back to it, so you see at once where you learned it and can use what you already know to understand what is new.

There are three kinds of link, each drawn its own way:

| Link | Drawn as | It means |
|---|---|---|
| **Prerequisite** | a solid arrow | understand that topic first |
| **Applies** | a green line | this topic uses that one's result; typical between courses, and from a tutorial question to the lecture topic it tests |
| **Similar / contrast** | a dashed line | the same idea met twice, or two ideas that are easy to confuse |

What the links give you:

- **Links between courses.** A probability topic in one course points at the same distribution in another; a fluids topic points at the solid-mechanics version of the same equation.
- **A reason on every link.** Each one carries a sentence saying what is carried over, shown beside it in the side panel.
- **Navigator.** For the selected topic: what comes before on the left, what it unlocks on the right, its chapter above and its sub-topics below.
- **Learning path.** One button lights up the whole chain of prerequisites behind a topic, back to the foundations, and fits it on screen.
- **Halos.** The more later topics depend on one, directly or through a chain, the wider its halo. The foundations of your whole degree stand out.
- **Select to trace.** Click a topic and it lights up together with everything linked to it; the rest fades.
- **Filter by kind.** Hide a kind of link, or show only one: only the prerequisites, say.
- **Links inside the text.** A note can point at another topic in mid-sentence; click it to jump there.

Links within a chapter are written with the notes. Links between chapters and between courses are added in a separate pass with the whole map in view, which is what makes them reliable.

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

### Annotate anything you read

Select any text in a note and a small toolbar appears. With it you can:

- **highlight** the passage,
- **change the colour** of the text,
- **draw a box** round it,
- **write a comment** on it, kept as a card under the paragraph,
- pick any colour for the next mark, from the seven presets or a colour picker.

Click an annotation to recolour or remove it. Annotations stay attached to the words they cover, so they survive the notes being rebuilt.

<p align="center">
  <img src="docs/screenshots/annotate.jpg" alt="Selected text with the annotation toolbar, a highlight and a box" width="80%">
</p>

### Track what you know

- **Marks**: Key point, Mastered, Not yet, on every topic. Filter the map or the list by any of them.

<p align="center">
  <img src="docs/screenshots/list.jpg" alt="The List view with a chapter open, in the dark look" width="100%">
</p>

### Exam countdowns, with a daily pace

Open **Exams** in the top bar and give each course its exam date, with a start time if you know it. From then on the map keeps count for you:

- **The next exam first**, in large figures, with every other course below it.
- **A pace for each course**: how many topics you have not marked as mastered yet, and how many a day that makes until the exam. Mark topics as mastered and the number falls.
- **Colours that warn you**: a countdown turns amber inside two weeks and red inside three days.
- **In sight wherever you are**: in the top bar with the soonest exam first, on each course in the left panel, beside the course names on the map and in the List, and on the course's own card.

<p align="center">
  <img src="docs/screenshots/exams.jpg" alt="The exam plan open over the 2D map: days to go and topics a day for four courses" width="100%">
</p>

<p align="center"><sub>The dates in this picture are examples.</sub></p>

### Your marks and annotations on every device

Marks, annotations and exam dates are yours, not part of the notes, so they are stored apart from the page. How they travel depends on your tool:

- **With Claude**: publish the page as a Claude artifact. Marks, annotations and exam dates are then saved to your account and sync between your devices by themselves. Each reader's data is private to them. The light on the **My notes** button (top right) is green when sync is working.
- **With any other tool, or as a plain file**: everything works, and your marks are kept in the browser you used. To carry them to another device:
  1. Keep `semester-starmap.html` somewhere all your devices can reach, a cloud drive for example, and open it from there.
  2. On the first device, open **My notes** (top right) and choose **Export marks, notes and exam dates**. It saves one small file.
  3. On the other device, open **My notes** and choose **Import from a file…**. Importing merges, so nothing already there is lost, and importing the same file twice does no harm.

  Putting the page on a cloud drive moves the notes, not your marks: marks live in the browser, which is why the export file is needed.

### Light and dark

Two looks, switched with one button. Until you choose, the page follows your device. Figures change with the page without losing their state.

## How it works

Notes are plain Markdown files in folders, one file per topic. A build script checks them (ids, links, figures) and writes one self-contained HTML page. The skill tells the agent how to run the whole pipeline:

1. **Ask first.** On the first run the agent asks how the files should arrive, whether you want interactive figures, and which effort level to use.
2. **Get the material** from a course page (Moodle, Canvas and the like) or local PDF and PowerPoint files, after agreeing with you what to take.
3. **Plan the course**: one chapter per lecture, plus the tutorials.
4. **Write**: one writer per lecture, each with its own brief, in parallel where the tool allows.
5. **Check** every note and figure, then **link** the chapters together.
6. **Build, preview and publish.**

## Token cost: read this before you start

Building a course uses a lot of tokens. On a small subscription, one course at the highest level can take a week of allowance. The agent asks you to choose a level before it starts.

| | Lite | Standard | Full |
|---|---|---|---|
| What you get | notes without figures, short tutorial answers | notes, 2 or 3 figures per lecture, full solutions | 5 or more figures per lecture, sub-topics, links across courses |
| Writers | one at a time, cheaper model | parallel, mid model | parallel, strong model |
| Tokens written per course | about 0.4 to 0.5 million | about 0.6 to 0.85 million | about 0.9 to 1.3 million |
| Tokens processed per course | about 20 to 50 million | about 30 to 80 million | about 45 to 125 million |
| Against Full | about 40 % | about 65 % | 100 % |

For a course of about ten lectures with tutorials. Full is the range of two courses measured with Claude (below); Lite and Standard are estimates worked out from it.

### The same course, built by Claude and by DeepSeek

Vehicle Dynamics, the same nine lectures, at the Full level. The slides were downloaded from the course page eleven days apart. The numbers come from the tools' own session records.

| | Claude | DeepSeek |
|---|---|---|
| Tool | Claude Code | DeepSeek Harness |
| Model | **Claude Fable 5.2** for everything | **DeepSeek-V4.1-Flash** (`deepseek-flash`, high effort) for everything |
| Covered | 9 lectures, 3 tutorial sheets | 9 lectures, 4 tutorial sheets |
| Result | 136 topics, 100 figures | 122 topics, 92 figures |
| New input tokens | 4.5 million | 1.4 million |
| Cached input tokens (re-reads) | 38.2 million | 235.6 million |
| Tokens written | 0.92 million | 1.64 million |
| **Tokens processed in all** | **43.6 million** | **238.6 million** |
| Cost | covered by a subscription | **$1.91 / ¥12.71** off-peak, $3.81 / ¥25.42 at peak hours |

One lecture on its own (internal combustion engines):

| | Claude Fable 5.2 | DeepSeek-V4.1-Flash |
|---|---|---|
| New input tokens | 0.55 million | 0.09 million |
| Cached input tokens | 2.2 million | 12.9 million |
| Tokens written | 95 thousand | 130 thousand |
| Tokens processed in all | 2.8 million | 13.2 million |
| Cost | covered by a subscription | $0.13 / ¥0.87 off-peak |

- Not a controlled test. The Claude run was made with the same method just before it was packaged as this skill; the DeepSeek run used the skill, covered one more tutorial sheet, and includes some writers that stopped part-way and were restarted. The two companies also count tokens in their own way. None of this says anything about the quality of the notes.
- DeepSeek took many more, smaller steps (about 1,470 against 220), and every step reads the conversation again. That is where most of the difference in the total comes from.
- The number varies from run to run with the same tool, too. Another Claude course, Numerical and Statistical Methods (10 lectures, 10 tutorial sheets, 180 topics, 126 figures; coordinator Claude Fable 5.2, writers Claude Opus 5.5), took 125.5 million tokens processed and 1.28 million written, because its writers worked in smaller steps and looked at every figure in a browser.
- DeepSeek's costs are worked out from its [published prices](https://api-docs.deepseek.com/quick_start/pricing/) on 18 December 2026. Peak hours (9:00 to 12:00 and 14:00 to 18:00 Beijing time on working days) cost twice as much. The run in the table fell partly in peak hours and came to $2.35 / ¥15.65.
- Cached re-reads are by far the largest number and the cheapest kind of token, so the total looks more alarming than the bill.

### Where the tokens go

Shares of the larger Claude course (Numerical and Statistical Methods), weighted by price:

| Part of the work | Share |
|---|---|
| Interactive figures: writing and testing them | 32 % |
| Interactive figures: looking at them in a browser and fixing them | 14 % |
| Writing the notes | 28 % |
| Reading the slides | 16 % |
| Getting the files by driving a browser | 4 % |
| Checks | 3 % |
| Coordination and linking | 3 % |

So the one big saving is **leaving out the interactive figures**, which take close to half. They can be added later, lecture by lecture. Having the agent fetch the files from the course page costs little. Details are in [`semester-starmap/references/cost.md`](semester-starmap/references/cost.md).

## What is inside

| Path | What it is |
|---|---|
| `semester-starmap/SKILL.md` | The instructions the agent follows |
| `AGENTS.md` | A pointer to the skill for tools that read that file |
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
