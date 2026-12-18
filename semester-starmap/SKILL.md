---
name: semester-starmap
description: Build and maintain a "Semester Map", a single-page interactive knowledge map of a student's courses, where every idea is one Markdown note (a "topic") with maths, tutorial questions with fold-away solutions and original interactive figures, linked by prerequisites, with exam countdowns, marks and annotations that sync. Bundles the whole engine and covers the pipeline from an empty folder to a published page, that is getting slides and tutorials from a course page (Moodle / KEATS / Canvas) or local PDF / PPTX files, writing notes with parallel subagents, linking chapters, building, previewing, publishing. Use whenever the user wants to set up such a notes project from scratch, reproduce the semester map / starmap project, add or update a course in one, turn a course link or a folder of slides into linked revision notes, or change how the map page looks, and for requests like "复刻这个笔记项目", "把课件做成知识图谱笔记", "把这门课也做进去", "add this module to my map", even if they never say "skill".
---

# Semester Map

A semester of notes as a map. Each idea is one Markdown file (a **topic**) inside a chapter folder inside a course folder. A build script checks every topic and writes one self-contained HTML page, with a light and a dark look: four views (3D, 2D, Atlas, List), a reader with readable typography and maths, interactive figures, prerequisite links, per-topic marks and annotations, and an exam date with a countdown for each course.

The reader is a student revising for an exam weeks after the lecture. Everything below serves that: notes are reorganised by idea, explained in the writer's own words, carry the diagram that explains the idea, and include the tutorial questions with worked answers.

This skill bundles the whole engine, so a new project is one command away. Your work is the part that needs judgement: getting the material, planning the course, briefing writers, checking what they wrote, linking the chapters.

A note on names: the project used to be called "Semester Starmap" and a note a "star". The page, the docs and the notes now say "Semester Map" and "topic". The old name survives on purpose in three places, so that data saved earlier still loads: the built file `semester-starmap.html`, the browser storage keys, and this skill's name.

## What is bundled

| Path | What it is | When to read it |
|---|---|---|
| `scripts/init-project.js` | Creates a new project from the starter and runs the first build | Step 0 |
| `assets/starter/` | The engine: `build.js`, `src/template.html` (the page), `src/vendor/` (the glass UI bundle), `tools/`, and an empty `knowledge/` skeleton | Copied by the script; do not rewrite it |
| `assets/starter/README.md` | The topic format, body syntax, links, marks, exam dates, numbering, build errors | Before planning; it becomes the project's README |
| `assets/starter/USER-GUIDE.md` | The manual for the person who studies from the map: views, marks, annotations, exam countdowns, screen sizes, syncing, asking for a course | Skim once; point the user to the project's copy when you hand over |
| `assets/starter/knowledge/_authoring.md` | The house style for writers and the figure kit API | Before briefing writers; every writer reads the project's copy |
| `assets/starter/knowledge/_examples/how-notes-work.md` | One topic that uses every block the reader understands | When unsure how a block is written |
| `references/cost.md` | What a course costs in tokens, measured on the original project, and the three effort levels | Before the first run, and when the user asks about cost |
| `references/acquiring-sources.md` | Getting slides and tutorials from a course site or local files, and preparing them (PDF, PPTX, notebooks, web pages) | Step 1 |
| `references/writer-brief.md` | A brief template for the writer subagents, with the reasons behind each line | Step 3 |
| `references/linking.md` | How to write the cross-chapter link list, with a worked excerpt | Step 5 |
| `references/online-saving.md` | Where the reader's marks, annotations and exam dates are kept, cloud sync across devices, and how to publish without losing them | Before the first publish, and before any republish |
| `references/page-design.md` | The page's visual direction and how its layout scales, and what to keep when changing `src/template.html` | Before any change to how the page looks or behaves |
| `references/examples/` | One finished topic, one tutorial sub-topic, one figure script, from a real course | To calibrate quality, and to show writers what "done" looks like |

Needs Node 18+ (build, checks, preview) and Python 3 with `pymupdf` and `pillow` (preparing PDFs). PowerPoint or Word sources also need LibreOffice to convert them. Rebuilding the glass UI bundle (rarely needed) needs npm.

## The shape of a project

```
<project>/
  build.js  build.bat  README.md  USER-GUIDE.md
  semester-starmap.html          the built page; overwritten by every build, never edited by hand
  src/template.html              the page's look and behaviour
  src/vendor/liquid-glass.bundle.js   the glass UI engine, inlined by the build
  src/widgets/                   figures shared by all courses
  tools/                         prep-sources.py, html-to-text.py, check-widgets.js, add-links.js, serve.js
  vendor/                        sources of the glass UI bundle (only for rebuilding it)
  knowledge/
    _authoring.md  _template.md  _site.json  _examples/
    _sources/<CODE>/             downloaded material and its extracted text and page images (never built)
    _links/<code>-cross-chapter.txt
    _inbox/                      raw notes not yet split into topics
    1-<course-slug>/
      _course.md                 id, name, code, colour, one-paragraph description
      _widgets/l1.js ... t1.js   figure scripts, one per lecture and per tutorial sheet
      1-<Lecture title>/         a chapter; the folder name after the number is its title
        1-<id>.md                a topic; numbers set the reading order
        2-<id>.md
        2-<id>/                  optional sub-topics of topic 2
      9-Tutorials/               last chapter: one topic per sheet, sub-topics per group of questions
```

Names starting with `_` or `.` are skipped by the build. The number in a name is its place in the numbering (`1.3.2`), so adding a topic never renumbers others.

## Who does what

One lecture is a lot of careful writing, and a course has eight to twelve of them plus tutorials. Doing it all in one context makes the later lectures worse, so the work is split:

- **You are the coordinator.** You get the material, plan, brief, check, link, build and publish. You do not write chapters yourself, because your context is needed for the whole-course view that linking depends on.
- **Each chapter is written by a subagent**, one per lecture and one per tutorial sheet or workshop (small ones can share), started several at a time so they run in parallel. Each one knows only what its brief says. Which models do the coordinating and the writing depends on the effort level the user chose (next section).

If you have no subagents, do the same steps in sequence, one lecture at a time, and re-read `_authoring.md` before each.

## Any agent can run this

The skill is plain instructions and scripts, and does not depend on one product. It has been used with Claude Code, with Codex and with a DeepSeek-based harness. Where a step names a capability, use what you have:

| The skill says | If you do not have it |
|---|---|
| subagents writing in parallel | write the chapters yourself, one at a time, clearing or summarising your context between lectures |
| a browser you can drive | ask the user to put the files in a folder |
| a tool for asking the user questions | ask in plain text and wait for the answer |
| publishing as a Claude artifact, with sync across devices | give the user `semester-starmap.html`; it works from disk or any static host, with marks kept in that browser and export / import as backup |
| a preview pane | `node tools/serve.js`, or open the file |

## Before any work: ask the user

On the first run in a project (no `## Project settings` section in `knowledge/_authoring.md` yet), ask these before downloading, planning or writing anything. Ask them together, give the recommendation, and wait. Do not guess: each answer changes the cost by a large amount.

1. **How do the course files get here?**
   - *I download them by driving your browser* (recommended): the user is signed in to the course site, you list what is there, agree what to take and fetch it. Least work for the user, and only about 4 % of a course's tokens.
   - *You put the files in a folder*: the user downloads slides and tutorials themselves and tells you where they are. The only way if you cannot drive a browser.
2. **What should the notes contain?**
   - *Notes only*: explanations, equations, worked examples, tutorial questions with solutions.
   - *Notes with interactive figures* (recommended where the course leans on diagrams): the above plus figures the reader can move, drawn for each idea that a diagram explains. Figures are the largest single cost, close to half of a course.
3. **Which effort level?** Lite, Standard or Full. Read `references/cost.md`, then give the user the table below with its token estimates, say which you would pick for their subscription if they have told you it, and let them choose.

| | Lite | Standard | Full |
|---|---|---|---|
| In short | notes without figures, short tutorial answers | notes, a few figures per lecture, full solutions | everything: many figures, sub-topics, links across courses |
| Writers | one at a time, cheaper model | parallel, mid model | parallel, strong model |
| Tokens written per course | about 0.4 to 0.5 million | about 0.6 to 0.85 million | about 0.9 to 1.3 million |
| Tokens processed per course | about 20 to 50 million | about 30 to 80 million | about 45 to 125 million |
| Against Full | about 40 % | about 65 % | 100 % |

The estimates are for a course of about ten lectures with tutorials. Full was measured; the other two are worked out from it. Say so. `cost.md` also has a whole course measured with DeepSeek, with its price, for users who pay per token.

If the answers to 2 and 3 disagree (Lite with figures, say), point it out and settle it: figures at Lite means one or two per lecture at most.

Write the answers into `knowledge/_authoring.md` under a heading `## Project settings` (material: browser or folder; figures: yes or no, and how many per lecture; level; models for coordinator and writers; date). Writers read that file, so the settings reach them. On later runs read the section and do not ask again, unless the user wants to change something.

## Step 0. Set up the project (once)

If the folder has no `build.js`, create the project:

```
node <skill>/scripts/init-project.js <target folder>
```

It copies the starter, writes `.claude/launch.json` (a preview server named `starmap` on port 4173, for tools that read that file; others can ignore it) and runs the first build, which passes with no courses and gives an empty map. Then settle three more things with the user and record them where writers will see them, in `knowledge/_authoring.md`:

- **Language of the notes.** The guide says British English; change that line if the user wants otherwise. The page's own interface is English.
- **Which courses**, and which to do first. Do one course fully before starting the next, so the user can correct the style early.
- **`_site.json`**: `"sample": false` for real notes (`true` shows a "Sample data" badge).

If the project already exists, read its `knowledge/_authoring.md` and `README.md` instead; the project's copies win over the skill's, since the user may have changed the house style.

## Step 1. Get the material

Read `references/acquiring-sources.md`. Follow the user's answer to the first question: drive the browser, or work from their folder. In short:

1. Find out what exists: open the course page in a browser where the user is already signed in, or list the folder they gave you.
2. Tell the user what is there and agree what to take. Lectures, tutorial questions and solutions, and workshops are the usual set. Past papers, mock exams, coursework briefs and data files only when the user says so. An approval for one course does not carry to the next.
3. Save the files to `knowledge/_sources/<CODE>/` with predictable names: `<CODE>_L1.pdf`, `<CODE>_T1_Q.pdf`, `<CODE>_T1_S.pdf`, `<CODE>_T2_NB.ipynb`, `<CODE>_W1.pdf`, `<CODE>_Formula.pdf`. Convert PowerPoint and Word files to PDF first.
4. `python tools/prep-sources.py knowledge/_sources/<CODE>` writes, for every PDF, the text of each page (`L1.txt`, with a `===== L1 slide N =====` line before each), an image of each page (`pages/L1/p001.jpg`) and, for lectures, contact sheets of six slides (`sheets/L1/`). Writers read the text, glance at the sheets to see what the figures are, and open single pages when a diagram matters. Where a deck's text file is nearly empty (slides that are pictures), tell its writer to read the page images instead.

The originals stay in `_sources/` so that every topic's `source` line can be checked against the slides later.

## Step 2. Plan the course

Read the slide text of every lecture quickly and look at the contact sheets. Decide, and create the empty folders before starting any writer:

- **Folder**: `knowledge/<n>-<slug>/`, with the next free number.
- **`_course.md`**: `id` (short, lower case), `name`, `code` (three or four letters; it labels the exam countdown), `color` (six hex digits, deep enough to read on a white page, not used by another course), one paragraph of description.
- **Chapters**: one per lecture, `<n>-<Lecture title>`, then a last chapter `Tutorials` (or `Tutorials and Workshops`). Where a slide deck runs over into the next topic, decide which writer covers which slides and say so in both briefs.
- **Id prefixes**, unique across the whole project (search existing `id:` lines first). The pattern that has worked: lectures `xx1-` ... `xx9-`, tutorials `xxt1-`, workshops and formula sheets `xxw-`, where `xx` is two letters for the course. Figures use the same prefixes and live in `_widgets/l1.js` ... and `_widgets/t1.js` .... Prefixes are what lets ten writers work at once without colliding.

## Step 3. Brief the writers

Read `references/writer-brief.md` and fill in one brief per lecture and per tutorial sheet. Writing the briefs to files in `knowledge/_sources/<CODE>/` (names starting with `_`) and pointing each agent at its file keeps them consistent and survives a lost session. The essentials each brief must carry, because the writer has nothing else:

- the goal and the reader (a student revising for the exam);
- the project's settings: whether to draw figures and how many, how full the tutorial solutions are, and which sources to read (from `## Project settings`);
- "read `knowledge/_authoring.md` first and follow it";
- the exact source paths for this lecture and which slides to cover;
- its own chapter folder, its own widget file, its id prefix, and that it touches nothing else;
- link only to topics in its own chapter (it cannot know other chapters' ids, and a wrong id breaks everyone's build);
- leave `important` and `mastered` unset (they are the reader's own marks, set on the page);
- run `node tools/check-widgets.js <prefix>` and `node build.js --check`, fix every error that names its files, and never run `node build.js` without `--check` (parallel writers would overwrite the page mid-flight);
- report back: topics written, figures, and anything in the slides that was wrong or unclear and how it was handled.

Tutorials: one topic per sheet, sub-topics per group of questions, each question in `:::question` with the worked answer in a nested `:::solution`. Where no official solution exists the writer produces one and labels it unofficial. Questions that are assessed (portfolio, coursework) get full solutions only after the user agrees.

If a writer stops part-way (usage limit, timeout), continue the same agent rather than starting again; its half-written chapter is on disk.

## Step 4. Check what came back

- `node build.js --check` and `node tools/check-widgets.js` both pass with no failures.
- Read a few topics from each chapter against the slides. Are they explained rather than transcribed? Do the numbers come from the slides? Does each have its one `:::key` box, and a figure where the lecture had a diagram? Compare with `references/examples/example-topic.md`.
- Open two or three figures in the page (step 6 preview). The smoke test catches exceptions and `NaN`, not overlapping labels or wrong physics.
- Lectures that recap the previous one produce topics that cover the same thing twice. Keep both and link them `similar` in the next step.
- Slide errors the writers found stay flagged inside the topic; collect them for the final report.

## Step 5. Link the chapters together

Writers only link inside their own chapter, so a new course has no lines between its chapters until you add them. This step is yours, not a subagent's, because it needs every chapter in view. Read `references/linking.md`, write `knowledge/_links/<code>-cross-chapter.txt`, then:

```
node tools/add-links.js knowledge/_links/<code>-cross-chapter.txt --dry
node tools/add-links.js knowledge/_links/<code>-cross-chapter.txt
node build.js --check
```

Links matter more than they look: a topic's halo on the map grows with how many later topics depend on it through `requires`, so honest prerequisites are what make the foundations stand out. Expect about one cross-chapter link for every two or three topics. From the second course on, add a handful of links to the other courses where the connection is real.

## Step 6. Build, look, publish

1. `node build.js` writes `semester-starmap.html`.
2. Look at it. `node tools/serve.js` serves it on port 4173 (`.claude/launch.json` defines this as a dev server named `starmap` for harnesses that preview that way); opening the file directly in a browser also works. Check: the new course in the 2D view with lines between its chapters, one topic with maths, one figure with its control moved, one tutorial question with its solution opened, and the course in the Exams menu.
3. Publish, and read `references/online-saving.md` first. The file is a complete page on its own, but the reader's marks, annotations and exam dates only follow them across devices when it is published as a Claude artifact with the `db`, `user` and `downloads` capabilities declared on the first publish. Every later publish goes to the **same** address with the capabilities left out of the call, so the stored declaration and the reader's saved data carry over; a second artifact would start with an empty store. Before a republish, check that the live page holds nothing the project lacks, since notes are sometimes edited online. Depending on the publishing tool, the page may need an HTML shell around it first; `online-saving.md` has the details. Keep the address in the project's memory or README. Without artifacts the page still works locally, with the reader's data kept in one browser and an export file as backup.

## Step 7. Report

Tell the user briefly: the course added; how many chapters, topics, figures and links; which sources were used and which were skipped; slide errors and unofficial solutions; anything you did not check. Record, somewhere that survives the session, what the user approved for download for this course and where its sources are.

The first time you hand a project over, point the user to `USER-GUIDE.md` in the project root, and mention that exam dates are set on the page itself, under **Exams**. If you change how the page behaves, update that guide and the README in the same change, since they are what the user reads, and `references/page-design.md` if the look or a gesture changed.

## Smaller jobs

- **New lectures in an existing course**: step 1 for the new files only, make room for the chapter (below), then steps 3 and 4. Add the cross-chapter links to the course's existing list, or to a new dated list in `_links/`, and rerun `add-links.js` (links already present are skipped). Include links from the existing tutorials to the new lecture. Then step 6.
- **Making room for a chapter**: chapter folders are numbered, with the tutorials last, so a new lecture usually needs the number the tutorials have. Make room before starting writers: rename the later chapter folders upwards, highest number first (`9-Tutorials` to `10-Tutorials`, then create `9-<Lecture title>`). Only the displayed numbers change. Links, figures, marks and annotations go by id, so keep every id, and search the notes for chapter numbers written out in prose. Back up `knowledge/` first if the project is not under version control.
- **A single topic by hand**: copy `knowledge/_template.md` into the chapter, name it `number-id.md`, fill it in, build.
- **A slide deck was revised**: replace the PDF, rerun `prep-sources.py`, and have a writer update the affected topics in place, keeping their ids. Links, and the reader's saved marks and annotations, are all keyed by id.
- **Removing a course**: delete its folder, search the other courses for links to its ids and remove them, build. The reader's exam date for it simply stops showing.
- **Changing the page itself** (`src/template.html`): read `references/page-design.md` first. It says what the look is meant to be, how sizes follow the window, and which markers and names must survive an edit.
- **Bringing an older project up to this engine**: copy `build.js`, `src/`, `tools/` and `vendor/` from `assets/starter/` over the project's (keep the project's `knowledge/`, and compare its `README.md`, `USER-GUIDE.md` and `_authoring.md` with the starter's rather than overwriting, since the user may have edited them), then build and republish to the same address.
