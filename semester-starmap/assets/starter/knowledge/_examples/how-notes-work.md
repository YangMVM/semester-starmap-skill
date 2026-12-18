---
id: how-notes-work
title: What a topic can contain
summary: A tour of every block the note reader understands, from headings to interactive figures.
formula: y(t)=A\sin(2\pi f t)
source: README.md
---

A topic is one Markdown file. The lines between the two `---` markers are metadata; everything after is the body you are reading now. Write a blank line between paragraphs. Inline maths goes between dollar signs, like $F = \mu N$, and you can use **bold**, *italics*, ==highlight== and `code`.

## Headings split a topic into sections

Use `##` for a section and `###` for a sub-section. Keep one idea per topic; when a topic needs more than three or four sections, split it into sub-topics.

### Lists and tables

- Bullets start with `-`.
- Indent by two spaces to nest.
  - Like this.

1. Numbered steps start with `1.`
2. They renumber themselves.

| Symbol | Meaning | Unit |
|---|---|---|
| $A$ | amplitude | m |
| $f$ | frequency | Hz |

Display maths sits on its own lines:

$$
y(t) = A \sin(2\pi f t)
$$

## Callouts

:::key
The one thing to remember from this topic goes in a key box.
:::

:::def Amplitude
The largest distance the wave moves from zero.
:::

:::warn
Use this for the mistake people usually make.
:::

:::example Reading a value off the wave
With $A = 2$ and $f = 1$ Hz, the wave reaches $y = 2$ a quarter of a second after it starts.
:::

## Tutorial questions

:::question Q1
A wave has $f = 4$ Hz. What is its period?

:::solution
$T = 1/f = 0.25$ s.
:::
:::

## Interactive figures

A figure is drawn by a small script and placed with a `:::widget` block. Drag the sliders.

:::widget demo-wave
caption: A sine wave. Amplitude stretches it vertically; frequency packs more cycles into the same second.
:::

## Pictures and links

`![caption](_img/file.png)` embeds an image stored next to the topic. `[[topic-id]]` links to another topic, for example [[m4-placeholder]].
