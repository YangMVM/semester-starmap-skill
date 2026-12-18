# Briefing the writers

A writer subagent starts with nothing but its brief. It has not seen the course page, the plan, the other chapters or the user's preferences. Write the brief as full sentences to a capable colleague, and give real paths, not descriptions of paths.

## Lecture brief (fill in the angle brackets)

```
You are writing one chapter of a student's revision notes in the project at <project root>.

Goal: turn Lecture <N> of <course name> ("<lecture title>") into topics, the project's name for
single-idea Markdown notes, for a student revising for the exam weeks after attending the lecture.
They want to understand each idea, see the diagram that explains it, and be able to reproduce the
calculations.

Project settings for this run: <level: Lite / Standard / Full>. <Figures: none / at most N per lecture / 5 to 9 per lecture.>
<Lite: read the slide text only, and open page images only where the text is empty.>

First read knowledge/_authoring.md in full and follow it exactly. It defines the topic format, the
body syntax, how figures are written and the checks to run. knowledge/_template.md is a blank topic.
<If available: <path>/example-topic.md and example-widget.js show the standard expected.>

Sources for this lecture, all under knowledge/_sources/<CODE>/:
- L<N>.txt            the text of every slide, with "===== L<N> slide n =====" markers
- sheets/L<N>/        contact sheets, six slides per image: look at these to see what the figures are
- pages/L<N>/pNNN.jpg one image per slide: open the ones whose diagram or derivation matters
Cover slides <a> to <b>. <Slides c to d belong to the next lecture's writer; do not cover them.>

Write only in these two places:
- topics in  knowledge/<course folder>/<N>-<Lecture title>/   (the folder exists and is empty)
- figures in knowledge/<course folder>/_widgets/l<N>.js
Topic ids and figure names all start with "<prefix>-". Other writers are working on other chapters
at the same time, so do not create or edit anything else.

Links: use requires / similar / uses only between topics of your own chapter. Links to other
chapters are added afterwards by the coordinator. Leave `important` and `mastered` unset.

When the chapter is written, run from the project root:
  node tools/check-widgets.js <prefix>
  node build.js --check
Fix every error that names one of your files; ignore errors that only name other chapters.
Do not run `node build.js` without --check.

Report back: the list of topics (number, id, title), the figures and what each one lets the reader
vary, and anything in the slides that was wrong, ambiguous or missing, with how you handled it.
```

## Tutorial or workshop brief: what changes

- Sources: `T<k>_Q.txt`, `T<k>_S.txt` (and `pages/T<k>_Q/`, the notebook if there is one).
- Structure: one topic for the sheet (what it tests, a table of its sub-topics, the equations needed), then sub-topics in the folder of the same number, one per group of related questions.
- Every question goes in `:::question`, with the full worked answer in a nested `:::solution` so it stays folded until the reader has tried. Restate the question completely; the reader does not have the sheet open.
- Solutions show the steps and end by saying what the result means. Where the official solution is only a final number, derive it. Where there is no official solution, write one and label it "unofficial solution".
- Figures are welcome where a question has a geometry or a curve worth exploring; they go in the sheet's own file, `_widgets/t<k>.js` (`w<k>.js` for a workshop), so that writers working in parallel never share one.
- Tell the writer which lecture chapters the sheet draws on, in words. It still must not link to them; the coordinator adds those `uses` links.
- Assessed questions (portfolio, coursework): the brief says to restate and explain the question and the method but not to give the full solution, unless the user has agreed otherwise.

## Why each line is there

| Line | What goes wrong without it |
|---|---|
| The project settings | The writer draws nine figures for a user who asked for none, or the other way round |
| The reader and the goal | The writer transcribes slides in slide order |
| "Read `_authoring.md` first" | Each chapter invents its own format; figures use `innerHTML` or ids and break on a shared page |
| Exact source paths and slide range | The writer hunts for files, or two writers cover the same overflow slides |
| "Look at the contact sheets" | Diagram-only slides are skipped, since they have almost no text |
| Own folder, own widget file, prefix | Two writers produce the same id or overwrite each other's file |
| Links inside the chapter only | A guessed id from another chapter fails the build for everyone |
| `--check` only | A full build while others are mid-write overwrites the page with a half-finished state |
| The report | Slide errors and judgement calls are lost; you cannot tell the user what was unofficial |

## Sizing

One writer per lecture. Two short tutorial sheets can share a writer; a long workshop gets its own. A writer that is asked for two full lectures tends to thin out on the second. Start them all in one message so they run in parallel; eight to twelve at once has worked.

Typical output per lecture at the Full level: 7 to 12 topics (sub-topics included) and 5 to 9 figures. `cost.md` gives the numbers for the other levels and what a writer costs. A lecture that is mostly history or overview has fewer figures; a derivation-heavy one may want sub-topics.
