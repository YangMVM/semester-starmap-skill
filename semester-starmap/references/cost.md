# What a course costs in tokens, and the three effort levels

Building a course is expensive. A user on a small subscription can spend a week of allowance on one course at the highest level. Read this before the first run, tell the user what to expect, and let them choose a level.

## Where the tokens went in the original project

Measured from the session records of the project this skill came from: four courses, 43 chapters, 678 topics, 496 figures, built with the strongest models available, including all the trial and error. Shares are weighted by price (an output token counts five times an input token, a cached re-read a tenth).

| Part of the work | Share of everything | Share of building a course |
|---|---|---|
| Interactive figures (writing and testing them) | 23 % | 31 % |
| Writing the notes | 18 % | 24 % |
| Getting the material by driving a browser | 11 % | 15 % |
| Reading the slides (text and page images) | 10 % | 13 % |
| Publishing | 6 % | 8 % |
| Checks and fixes | 4 % | 6 % |
| Coordination and linking chapters | 2 % | 3 % |
| Designing the page itself | 25 % | none: the page comes with this skill |
| Documentation and this skill | 2 % | none |

Three things follow.

- **Figures are the largest single cost.** A figure is a small program that has to be written, run through the smoke test and often fixed. Notes without figures cost about a third less.
- **Driving a browser is convenient and not cheap.** Every click sends the whole conversation again. If the user puts the files in a folder themselves, that 15 % all but disappears.
- **Most tokens are re-reads.** Of roughly 770 million tokens processed, 96 % were the conversation being read again on each step, and only 6.4 million were written. Long sessions with many small steps are what cost. Fewer, larger steps and fresh writers for each chapter keep it down.

## What one course takes

From the same records, per course of about ten lectures with their tutorials, at the full level:

| | Per lecture (one writer) | Per course |
|---|---|---|
| Tokens written | about 80 thousand | about 1.3 million |
| Tokens processed, re-reads included | about 2.3 million | about 140 million |

These are one project's figures on one family of models. Another tool or model will differ, perhaps by a factor of two either way. Give them to the user as a rough size, not a quote.

## The three levels

Ask the user to pick one before any work (see "Before any work" in SKILL.md), and record it in `knowledge/_authoring.md`.

| | Lite | Standard | Full |
|---|---|---|---|
| Figures | none; static tables and equations only | 2 or 3 per lecture, where a diagram carries the idea | 5 to 9 per lecture |
| Topics per lecture | 5 to 8 | 7 to 10 | 7 to 12, with sub-topics |
| Tutorials | questions with short worked answers | full worked solutions | full worked solutions, figures where they help |
| Sources read | slide text only; page images only where the text is empty | text, contact sheets, single pages where needed | text, contact sheets, single pages where needed |
| Writers | one after another on a cheaper model, or the main agent itself | parallel, on a mid model | parallel, on a strong model |
| Coordinator | a mid model | a strong model | the strongest available |
| Cross-chapter links | prerequisites only | all three kinds | all three kinds, with links to other courses |
| Rough cost against Full | about a third | about 60 % | 100 % |
| Tokens written per course | about 0.4 million | about 0.8 million | about 1.3 million |
| Tokens processed per course | about 45 million | about 85 million | about 140 million |

Lite and Standard are estimates worked out from the measured shares, not measurements.

How to advise:

- A small subscription, or a first try: **Lite**, one course, and see how it reads. Figures can be added later, lecture by lecture, without redoing the notes.
- A mid subscription: **Standard**.
- A large allowance, or a course that leans on diagrams (mechanics, circuits, fluids): **Full**.

Whatever the level, these save tokens without costing quality:

- Have the user supply the files instead of driving a browser, if they are willing.
- One course at a time, and one writer per lecture with a fresh context.
- Writers read the slide text first and open page images only when a diagram matters.
- Do not re-read large files to check an edit; run the build check instead.
- Publish once at the end of a course, not after each chapter.
