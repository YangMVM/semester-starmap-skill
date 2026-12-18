# What a course costs in tokens, and the three effort levels

Building a course is expensive. A user on a small subscription can spend a week of allowance on one course at the highest level. Read this before the first run, tell the user what to expect, and let them choose a level.

## The same course, built by Claude and by DeepSeek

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

## Where the tokens go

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

So the one big saving is **leaving out the interactive figures**, which take close to half. They can be added later, lecture by lecture. Having the agent fetch the files from the course page costs little.

Two more things the records show:

- **Most tokens are re-reads.** Over the whole original project (four courses, 678 topics, 496 figures, and the design of the page itself) about 700 million tokens were processed. 96 % of them were the conversation being read again on each step; only 6 million were written. Long sessions with many small steps are what cost. Fewer, larger steps and a fresh writer for each chapter keep it down.
- **Designing the page was the largest single item of that project, 29 % of it.** It comes with this skill, so a new user does not pay for it. Asking for changes to the page's look does cost, so settle the notes first.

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
| Rough cost against Full | about 40 % | about 65 % | 100 % |
| Tokens written per course | about 0.4 to 0.5 million | about 0.6 to 0.85 million | about 0.9 to 1.3 million |
| Tokens processed per course | about 20 to 50 million | about 30 to 80 million | about 45 to 125 million |

Lite and Standard are estimates worked out from the measured shares, not measurements.

How to advise:

- A small subscription, or a first try: **Lite**, one course, and see how it reads. Figures can be added later, lecture by lecture, without redoing the notes.
- A mid subscription: **Standard**.
- A large allowance, or a course that leans on diagrams (mechanics, circuits, fluids): **Full**.

Whatever the level, these save tokens without costing quality:

- Judge figures by the smoke test first and open the page once per lecture, not after each figure.
- One course at a time, and one writer per lecture with a fresh context.
- Writers read the slide text first and open page images only when a diagram matters.
- Do not re-read large files to check an edit; run the build check instead.
- Publish once at the end of a course, not after each chapter.
