# The page: look, layout and what to keep

Read this before changing `src/template.html`. The page is one file: CSS at the top, then the markup, then one script. `node build.js` fills three placeholders in it and writes `semester-starmap.html`.

## Visual direction

The user chose this look deliberately, after rejecting a dark "starfield" one. Keep to it unless they ask for something else.

- Two looks, light and dark. The light one is the original: a near-white stage with a faint dot grid. The dark one (added at the user's request) is the same page on plain graphite. Neither has glows, nebulae or twinkling. The ice on the legend card (below) belongs to both.
- Controls are glass: pills in the top bar, the legend card on the left, the note card, and a lens that slides inside every segmented control. Primary buttons are ink black. Type is Geist, with a mono face for numbers and labels.
- Motion is spring-eased and short. Nothing moves on its own except in response to the reader, with one exception: the cracks in the legend card's ice grow once when the page opens.
- Course colours are deep enough to read as text on white (the first courses used orange `#d4500f`, cyan `#0b9fc9`, violet `#6a4be0`, magenta `#c2185b`). Figures draw on white with black ink; `knowledge/_authoring.md` gives writers the palette.
- Wording: the page is "Semester Map" and a note is a "topic". Do not bring back "star".

The glass is drawn by the Liquid Glass UI engine (MIT, github.com/bilalgursen/liquid-glass), not by a hand-written imitation. Its sources are in `vendor/liquid-glass/src`, bundled with React and a small adapter by `vendor/build` (`npm install`, `npm run build`) into `src/vendor/liquid-glass.bundle.js`, which the build inlines. The page reaches it through `window.LiquidGlass` (`layer`, `card`, `lens`). Without the bundle or without WebGL2 the page falls back to a CSS look, so the bundle is optional for a build but not for the intended appearance. `vendor/liquid-glass/LOCAL-CHANGES.txt` lists the few changes made to the library.

## Light and dark

The class `dark` on `<html>` is the whole switch. It is set before the first paint by a small script after the styles: the reader's own choice (`semester-starmap-theme` in browser storage), else what the device asks for. The sun / moon button in the top bar (`#theme`) changes it; `setTheme()` does the rest.

- **Styles.** Every colour is a variable, with the dark values together in `:root.dark`. In new CSS never write `#fff` or `rgba(10, 20, 40, ...)`: use `--surface`, `--raise`, `--on-ink` (text on ink), `rgb(var(--n) / a)` for hairlines and faint fills, `--sh` for drop shadows and `--rim` for bright edges.
- **Canvas.** The map reads its colours into `INK`, `SOFT`, `BG` and so on, and `setTheme()` reads them again. Use those, not fixed colours.
- **Course colours.** Notes give one colour per course. `darkOf()` lightens it until it reads on the dark page. HTML uses the variable (`n.k`, `c.k`), the canvas the value (`n.color`).
- **Figures.** Their scripts are written for the light look only. `kit` notes every colour they use (`figInk`) and adds a style rule that swaps it for `darkOf(colour)` in the dark look. Greys change places, so white becomes the figure's dark background. Writers need do nothing, as long as they colour things through the kit with hex or `rgba()` values.
- **Glass.** The engine watches the class and repaints itself. `--glass-tint` gives the dark glass its graphite.

## The legend card: cracked ice

The legend card (`#dock`) is a slab of dark, teal ice broken into shards. The user arrived at it over several rounds, so treat it as settled. It is painted on the `.ice` canvas, above the card's glass and below the chips, by the "Dark ice on the legend card" block of the script.

- **Cracks.** Three points of impact (top right, left, bottom right), each sending out a fan of straight cracks. The cracks grow blue-black in both looks. On the light one they pale to white once they have grown; on the dark one they stay blue-black (`lineAt`). The user chose this pairing. A crack sometimes throws a side crack, and stops where it meets a line or the card's edge, so the lines close into shards. About two side cracks in five leave square and the rest at a slant, which gives a mix of blocky, skewed and triangular shards. All square looked like a grid of rectangles.
- **Colour.** Six ice colours (`INK`), frost white at the left to black teal at the right. A shard is one colour, or two neighbouring ones blended across it. The ice is translucent and nothing is blurred, so the map behind stays sharp.
- **New on every visit.** One random `SEED` per page load decides everything. Changing the card's size redraws from the same seed at once and does not reshuffle it.
- **Opening.** The cracks grow at 280 pixels a second and take their final colour over the last stretch. Switching the look redraws the same cracks in the other colour. A shard takes its colour only when the last crack around it is there. The growth starts when the card is really on show, and is skipped under `prefers-reduced-motion`.
- **On the ice.** Group titles are dark teal with a light halo. Chips are the same clear glass as the bar's buttons, with the ice showing through.

With more than about six modules, the module list scrolls inside the card, with a slim thumb at its right edge; the card itself never scrolls.

## The logo

The logo beside the page's name is an inline SVG (`.logo`): a faint ring round a disc of cracked ice, in the colours of the legend card. Its cracks are white on the light look and blue-black on the dark one, as on the card; on the dark look the darkest shard is lifted so that the disc keeps its edge. Seven cracks leave the point of impact and one four-sided shard sits below it (the user had the crack through that shard removed). Unlike the card's ice it is always the same. The user settled on it after many rounds and turned down a disc with rays, polygon outlines and outlines with jutting pieces, so do not redesign it unasked.

## Legend chips: switch off, or show only this

Each chip answers to two gestures, and they must stay apart:

| Gesture | Module and link chips | Mark chips (Key, Not yet, Mastered) |
|---|---|---|
| Click | Switches it off or on | Shows only topics with that mark; click again to clear. One at a time |
| Drag right and let go, or Right arrow | Picks it out: only the picked-out chips of that group show, whatever is switched on or off. Several can be out at once | Same as clicking it on |
| Drag back left, Left arrow, or click a chip that is out | Puts it back. It never hides it | Same as clicking it off |

While a chip is dragged its text follows the pointer, and past half way a glass bead with an eye comes off its left end. What the map shows changes only on release. The bead is the glass engine's own droplet, told only "apart" or "merged" (the local `dropletSide` and `dropletSize` options), so do not draw a second one. In the code, `wantCourse` / `wantKind` hold what is switched on, `soloCourse` / `soloKind` what is picked out, and `applyShown()` combines them. Text uses the chip's full width at rest; room for the slide is added only while it slides.

The search results and the open exam menu lie over the legend card and over the bar's second row (the `.top:has(...)` and `.search:has(...)` rules). In the List view the results have a solid background.

## How sizes follow the window

Sizes are not stepped at breakpoints; they are computed from the window, and layout alone changes at breakpoints. The "Sizes follow the window" block in the CSS defines:

- `--f`: the font size of the top bar's controls, `clamp(--f-min, 7.9px + 0.34vw, 15.5px)`. Paddings and gaps of those controls are in `em`, so they follow it.
- `--lf`: the font size of the legend card, 1.3 × `--f`, but capped so the whole card fits the window's height and takes at most about a third of its width. The card's width is `--legend-w = 23.5 × --lf + 30px`, so it scales with its own text.
- `(pointer: coarse)` raises `--f-min` to 13 px and enlarges touch targets.

Layout by window:

| Window | Top bar | Legend |
|---|---|---|
| 1440 px and wider | one row | card on the left |
| 521 to 1439 px | two rows: brand, search and exams; then the view switcher and the tools. Buttons take short names below 640 px | card, or a strip when 720 px or narrower |
| 520 px and narrower | three rows (a phone held upright) | strip under the bar |
| 560 px high or less | as its width says | strip, whatever the width |

The map is centred in the room the legend leaves (beside the card, below the strip); the script shifts the projection by half the legend's width, measured live.

Two things readers regularly mistake for bugs, worth checking before changing any sizes: browser zoom is remembered per site, so the local file and the published page can be at different zooms and look like different builds; and the reader's data is per origin, so exam dates set on the published page do not show in the local file.

## Scrolling strips

Two places scroll sideways when their content does not fit: the countdowns inside the Exams button, and the legend when it is a strip. Both move with the mouse wheel (the handler turns vertical wheel movement into horizontal scroll and keeps it from zooming the map) and with a swipe; neither can be dragged with the mouse, because a drag there means something else (the legend's chips slide right to "show only this"). The Exams button shows a thin scroll bar on hover and while moving.

## Menus

The exam menu and the notes menu hang from their buttons. Where the button sits at the right end of its row (two-row layout) the menu opens leftwards, and at 720 px or narrower it hangs under the whole bar. Its height is limited to the window minus the bar, and it scrolls inside. When adding a menu, check it at a short, wide window and at a phone's width: those are where menus leave the screen.

## Credits to keep

The project's README credits two sources, and they stay credited wherever the project is published: the Liquid Glass UI engine (its repository and licence), and the Bilibili video by 弗里克-Fryderyk (BV1WM11zeEbE) that the Atlas view and the Navigator take their idea from.

## What must survive an edit

- The three placeholders, each exactly once: `/*__DATA__*/null`, `/*__WIDGETS__*/`, `/*__VENDOR__*/`.
- The widget kit stays between `const WIDGETS = {}` and `function mountWidgets`; `tools/check-widgets.js` reads the kit from there to test figures outside a browser.
- Storage keys `semester-starmap-marks`, `semester-starmap-annotations`, `semester-starmap-exams`, `semester-starmap-view`, `semester-starmap-theme`; the cloud document names and the `app: 'semester-starmap'` field of the export file (see `online-saving.md`). Renaming any of them orphans what readers have saved.
- The date and time pickers in the exam menu are drawn by the page, in English, rather than native inputs. Native date inputs follow the browser's language, which put another language into an English page.

## Checking a change

Build, then look at it in a real page, not just in the code: `node tools/serve.js` (or the `starmap` preview server). Try at least a wide window (about 1920 × 950), a mid one (about 1280 × 800), a short one (about 1040 × 500) and a phone (375 × 812), open the exam menu in each, and open one topic with a figure. Do it in both looks. Embedded previews often throttle animation frames, so judge motion from captured frames or in an ordinary browser. If you change how the page behaves, update `USER-GUIDE.md` and `README.md` in the same change.
