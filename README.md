# Semester Map skill

A skill for Claude that turns a semester of university courses into one interactive page of linked revision notes.

Each idea from a lecture becomes a short note (a "topic") with the explanation, the equation, a worked example and, where it helps, a figure you can move. Tutorial questions come with fold-away solutions. Topics are linked by what depends on what, and the page shows them as a map in four views (3D, 2D, Atlas, List), in a light and a dark look. Marks, annotations and exam countdowns are kept per reader.

The skill bundles the whole engine, so a new project is one command away, and it describes the full pipeline: getting slides and tutorials from a course page or local files, planning a course, briefing parallel writers, checking their work, linking the chapters, building and publishing.

## Install

Copy the `semester-starmap` folder into your skills folder:

- Claude Code, for one project: `<project>/.claude/skills/semester-starmap/`
- Claude Code, for every project: `~/.claude/skills/semester-starmap/`

Then ask Claude for something like "set up a semester map for my courses" or "add this module to my map", with a course page link or a folder of slides.

## What you need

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

## Licence

MIT, see [LICENSE](LICENSE). Two parts are not covered by it:

- **Liquid Glass UI** by Bilal Abdullah Gürşen, under `semester-starmap/assets/starter/vendor/liquid-glass/` and bundled into `semester-starmap/assets/starter/src/vendor/liquid-glass.bundle.js`. It has its own MIT licence, kept beside it with a note of the local changes.
- **The example notes** in `semester-starmap/references/examples/`. They were written from a university machine learning course to show the format and standard. The questions they restate belong to the course, so treat them as examples to read, not as material to reuse.
