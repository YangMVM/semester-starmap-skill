---
id: my-topic-id
title: Topic title
summary: One plain sentence saying what this is. No maths. It shows on the map, in the list and at the top of the note.
formula: E = mc^2
source: Lecture 3, slides 12-15
requires:
  - other-id | why that topic comes first
uses:
  - other-id | what this topic takes from it
similar:
  - other-id | how the two are alike, or where they differ
boundary:
  - other-id | what this topic leaves out and that one covers
  - Or a plain sentence saying what is not covered here
---

Open with the point: what this is and why it matters, in two or three sentences.

## How it works

Explain the mechanism. Inline maths goes between dollar signs, such as $\mathbf{w}^\top\mathbf{x}$. Backslashes need no escaping.

$$
E = mc^2
$$

:::key
The one thing to remember.
:::

:::example A worked number
Substitute values with units and say what the answer means.
:::

Delete any metadata keys you do not need (formula, requires, uses, similar, boundary). Key point and mastered marks are the reader's own and are set on the page, not here. Always fill in `source`; the build reminds you when it is missing.

To give this topic sub-topics, make a folder with the same number beside it (for `3-ridge.md`, a folder `3-ridge/`) and put them inside.
