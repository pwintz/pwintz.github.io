---
published: false
layout: single
permalink: /style-guide/color/
title: Color Style Guide
excerpt: "How this website uses color in figures, tools, and the Dictionary of Fine Distinctions."
toc: true
---

<style>
  .cg-swatch {
    display: inline-block;
    width: 1.6em;
    height: 1.1em;
    vertical-align: middle;
    border: 1px solid rgba(0, 0, 0, 0.25);
    border-radius: 3px;
  }
  .cg-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.5rem 0 1rem;
  }
  .cg-chip {
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
    font-size: 0.85em;
  }
  .cg-sample-line {
    display: inline-block;
    width: 3em;
    vertical-align: middle;
    border-top: 3px solid currentColor;
  }
  .cg-sample-line--dashed { border-top-style: dashed; }
</style>

This page collects the rules for using color on this website.
It describes the colors that the site already uses, what each color means, and when to use it.
New figures, tools, and pages should follow these rules so that a color means the same thing everywhere on the site.

## Principles

### Color is never the only cue

About 1 in 20 people are color-blind, and many readers print pages in black and white (see [Make Your Document Color Accessible](/writing-tips/color-accessibility)).
Every distinction shown by color must also be shown another way:

- a text label next to the object, such as "f(A)" next to the set f(A);
- a line style, such as solid versus dashed;
- a marker shape, such as a filled dot for an included endpoint and a hollow dot for an excluded endpoint;
- position, such as a key in a corner of the figure.

### One object, one color

An object keeps its color everywhere it appears: in the drawing, in its label, in the calculation box, in the key, and on the button that selects it.
If a number in a calculation comes from a length in the figure, then the number is written in the color of that length (with `texColor` in `assets/ts/src/figures/widget.ts`).

### A colored label names the object drawn in its color

A button or label that has a color must name the object drawn in that color.
For example, in the set map figure, the button "Preimage f⁻¹(B)" is orange because the preimage f⁻¹(B) is drawn in orange; making the button pink, the color of B, would point the reader to the wrong set.

### Use as few colors as possible

Draw the main object of a figure in blue.
Add a second color only for a second object that the reader must tell apart from the first.
Draw supporting objects, such as axes, grid lines, and subspaces, in neutral grays so that they do not compete with the objects that the figure is about.

### Interface colors and data colors are separate palettes

Colors in figures and plots (data colors) come from the Okabe–Ito palette.
Colors of buttons, status messages, and feedback on tool pages (interface colors) come from a separate palette.
Keeping the two palettes separate prevents a reader from mistaking a "correct" message for an object in the figure.

## Data colors: the Okabe–Ito palette

The [Okabe–Ito palette](https://jfly.uni-koeln.de/color/) is designed so that people with the common forms of color blindness can tell its colors apart.
The palette is defined as `OKABE_ITO` in `assets/ts/src/common/scene3d.ts`.
Use the colors in the order below: when a figure needs another color, take the next unused color in the list.

| Order | Swatch | Name | Hex | Contrast on white | Usage |
|:-----:|:------:|------|-----|:-----------------:|-------|
| 1 | <span class="cg-swatch" style="background:#0072B2"></span> | Blue | `#0072B2` | 5.19 | The main object; objects that can be dragged or clicked |
| 2 | <span class="cg-swatch" style="background:#D55E00"></span> | Vermillion | `#D55E00` | 3.87 | A second object; highlights and marks; elements that fail a condition |
| 3 | <span class="cg-swatch" style="background:#009E73"></span> | Bluish green | `#009E73` | 3.42 | A third object; elements that satisfy a condition, such as an identity element |
| 4 | <span class="cg-swatch" style="background:#E69F00"></span> | Orange | `#E69F00` | 2.25 | A fourth object; lines and fills only |
| 5 | <span class="cg-swatch" style="background:#CC79A7"></span> | Reddish purple (pink) | `#CC79A7` | 3.06 | A fifth object |
| 6 | <span class="cg-swatch" style="background:#56B4E9"></span> | Sky blue | `#56B4E9` | 2.31 | A sixth object; lines and fills only |
| — | <span class="cg-swatch" style="background:#F0E442"></span> | Yellow | `#F0E442` | 1.32 | Avoid on a white background |

Orange comes before reddish purple: when choosing between the two, use orange first.

### Combinations: mix the colors

When an object combines two other objects, such as the sum of two waves, draw the two objects in dark red and blue and the combination in violet, the mix of the two colors.
The color says that the combination comes from both objects before the reader reads a label.
For example, on the [beats](/dictionary/definitions/beats) page, the two waves in the upper plot are dark red and blue, and their sum in the lower plot is violet.

| Swatch | Name | Hex | Contrast on white | Usage |
|:------:|------|-----|:-----------------:|-------|
| <span class="cg-swatch" style="background:#B2182B"></span> | Dark red | `#B2182B` | 6.9 | The first of two objects that are combined (`DARK_RED` in `assets/ts/src/common/scene3d.ts`) |
| <span class="cg-swatch" style="background:#0072B2"></span> | Blue | `#0072B2` | 5.19 | The second of two objects that are combined |
| <span class="cg-swatch" style="background:#7B3FA8"></span> | Violet | `#7B3FA8` | 6.7 | The combination of the dark red object and the blue object (`SUM_VIOLET`) |

"Red" on this website means dark red, not vermillion: vermillion is an orange red.
Dark red and violet are not in the Okabe–Ito palette, so follow these rules when using them:

- Use them only for two objects and their combination, never as more colors for unrelated objects.
  The one exception: violet may take the place of reddish purple (pink), such as for the third slider of a figure (color 8 in a `function-plot`).
  For example, on the [logistic function](/dictionary/definitions/logistic-function) page, the midpoint $x_0$ is violet.
- Use dark red only in a figure with no green: readers with red–green color blindness can't tell dark red from green.
  Draw the other objects of the figure in neutral colors (such as the figure ink) or in blue.
- Give the combination its own label (such as "Their sum"), because readers who can't tell red from green may not see violet as a mix.

### Objects made from another object: green

When a figure shows an object and another object made from it, draw the first object in blue and the object made from it in bluish green.
Examples are a set and its [convex hull](/dictionary/definitions/convex-hull), [closure](/dictionary/definitions/closure), [interior](/dictionary/definitions/interior), or [span](/dictionary/definitions/span), or another set defined as the [smallest](/dictionary/definitions/smallest-set) or [largest](/dictionary/definitions/largest-set) set with a property.
Bluish green sits next to blue in hue, so the colors say that the two objects belong together, while a contrasting color such as vermillion says that the objects are unrelated.
For example, on the [convex hull](/dictionary/definitions/convex-hull) page, the points of $S$ are blue and their convex hull is bluish green.

- Don't use sky blue for the object made from a blue object: sky blue is too close to blue to tell the two apart.
- Keep contrasting colors for two objects that are independent of each other, such as a cone $K$ and its dual cone $K^{\ast}$, which overlap and must be told apart.
- When several objects are made from the same object, such as its convex, conical, and affine hulls, they must be told apart from each other, so give them the next colors in the palette.
- In a key, list the object above the objects made from it, such as $S$ above "convex hull of $S$" (in `plane` figures, `key_order: 1` on the object made from $S$ moves it down the key while still drawing it under the points).

### Text in data colors

Thin lines and small text need more contrast than filled regions.
The WCAG guidelines ask for a contrast ratio of at least 4.5 for normal text and at least 3 for large text and graphics.

- Blue is the only Okabe–Ito color that is dark enough for normal-size text on white.
- Vermillion, bluish green, and reddish purple are dark enough for large or bold labels and for lines at least 2px wide.
- Orange and sky blue are too light for text on white; use them for lines, dots, and fills, and write their labels in a darker color or in a box with a dark border.
  For orange, the darker color is `#9E6A00` (contrast 4.65), as for the angle $\angle G(i \omega)$ on the Nyquist plot.
- Yellow is too light for anything on white.

### Translucent fills

Fill a region with its color at about 20% opacity and draw its boundary in the full color.
A boundary point that belongs to the region is drawn with a solid boundary; a boundary that does not belong to the region is dashed.

<div class="cg-row">
  <span class="cg-chip" style="background: rgba(0, 114, 178, 0.2); border: 2px solid #0072B2;">Closed set (solid boundary)</span>
  <span class="cg-chip" style="background: rgba(213, 94, 0, 0.2); border: 2px dashed #D55E00;">Open set (dashed boundary)</span>
</div>

### Neutral colors in figures

| Swatch | Name | Value | Usage |
|:------:|------|-------|-------|
| <span class="cg-swatch" style="background:#2f3542"></span> | Figure ink | `#2f3542` | Axes, tick labels, and text drawn on a figure |
| <span class="cg-swatch" style="background:#5f6368"></span> | Gray | `#5f6368` | Objects that are shown for reference only (color index 6 in `PLOT_COLORS`) |
| <span class="cg-swatch" style="background:#9aa0a6"></span> | Light gray | `#9aa0a6` | Lines that should fade into the background, such as guides, faded curves, and the arc of a measure that is not the subject of the figure |
| <span class="cg-swatch" style="background:#80868b"></span> | Faint-text gray | `#80868b` | Text that should fade into the background, such as the label of a light-gray line; darker than light gray so that it stays readable |
| <span class="cg-swatch" style="background:rgba(47, 53, 66, 0.45)"></span> | Translucent figure ink | `rgba(47, 53, 66, α)` | Figure ink at lower opacity, for a faded copy of an object (such as the quadcopter's starting position) or covering balls drawn over a shape |
| <span class="cg-swatch" style="background:rgba(120, 140, 170, 0.22)"></span> | Gray-blue fill | `rgba(120, 140, 170, 0.22)` | Subspaces and other shaded regions that are background to the vectors or points in front of them |
| <span class="cg-swatch" style="background:rgba(90, 110, 140, 0.9)"></span> | Gray-blue edge | `rgba(90, 110, 140, 0.9)` | The edges of gray-blue regions; as the solid color `#5a6e8c`, the tint of a box for a number that has no color of its own; at lower opacity, faint lines such as level curves |
| <span class="cg-swatch" style="background:rgba(120, 150, 100, 0.16)"></span> | Scenery | `rgba(120, 150, 100, 0.16)` ground, `rgba(100, 130, 85, 0.5)` its edge, `rgba(95, 145, 90, 0.55)` trees, `rgba(110, 90, 70, 0.6)` trunks | Faint landscape behind an object, such as the ground and trees under the quadcopter; translucent so that they stay behind the data colors |

### Scales

- Categories: Okabe–Ito colors in the order above.
- Diverging scales, such as negative to positive values: blue for one sign and orange for the other, with white or light gray at zero.
- Sequential scales, such as a heat map of one quantity: one hue from light to dark.

## Colors for complex numbers

Figures of [complex numbers](/dictionary/definitions/complex-number) give each part of a complex number $z = a + b i$ the same color everywhere: in the complex plane, in the labels, and in the calculation box.
The colors are defined in `assets/ts/src/figures/complex_point.ts`.

| Swatch | Part | Hex | Contrast on white | Drawn as |
|:------:|------|-----|:-----------------:|----------|
| <span class="cg-swatch" style="background:#2f3542"></span> | The complex number $z$ | `#2f3542` (figure ink) | 12.3 | A dot, labeled $z = a + b i$ |
| <span class="cg-swatch" style="background:#0072B2"></span> | The real part $a$ | `#0072B2` (blue) | 5.19 | A dashed segment along the real axis |
| <span class="cg-swatch" style="background:#a51d2d"></span> | The imaginary part $b$ | `#a51d2d` (dark red) | 7.5 | A dashed segment parallel to the imaginary axis, up or down to $z$ |
| <span class="cg-swatch" style="background:#D55E00"></span> | The modulus $\abs{z}$ | `#D55E00` (vermillion) | 3.87 | A solid arrow from $0$ to $z$ |
| <span class="cg-swatch" style="background:#009E73"></span> | The argument $\theta$ | `#009E73` (bluish green) | 3.42 | An arc with an arrowhead, from the positive real axis to the arrow, with its label in the same color |
| <span class="cg-swatch" style="background:#CC79A7"></span> | The complex conjugate $\conj{z}$ | `#CC79A7` (reddish purple) | 3.06 | A dot, joined to $z$ by a dotted segment, with its label in the same color |

- The real and imaginary parts are blue and dark red, the colors of the two objects in [Combinations](#combinations-mix-the-colors), because together they make up $z$.
  The argument is bluish green even so, an exception to [using dark red only with no green](#combinations-mix-the-colors): it is an arc with its own label $\theta$, and $b$ is a dashed segment, so readers who can't tell dark red from green don't confuse them.
- $z$ itself is in the figure ink, so that the parts and the polar coordinates (the modulus and the argument) stand out against it.
- The colors follow the [order of the palette](#data-colors-the-okabeito-palette): blue for $a$, vermillion for the modulus, and bluish green for the argument.
  The conjugate is reddish purple.
- Each part also has its own line style (dashed for the parts, solid for the modulus, an arc for the argument) and its own label, so the figure can be read without color.
- In the calculation box, $\abs{z} = \sqrt{a^2 + b^2}$ writes $a$ in blue, $b$ in dark red, and $\abs{z}$ in vermillion.

## Colors for distances and norms

Figures of distances and norms in the plane give each kind of distance the same color on every page, so that a reader who moves from the [Euclidean distance](/dictionary/definitions/euclidean-distance) page to the [Chebyshev distance](/dictionary/definitions/chebyshev-distance) page sees the Euclidean distance in the same blue.
A norm has the color of the distance that it gives: the [Euclidean norm](/dictionary/definitions/euclidean-norm) is blue like the Euclidean distance, the [1-norm](/dictionary/definitions/one-norm) is sky blue like the taxicab distance, and the [infinity norm](/dictionary/definitions/infinity-norm) is bluish green like the Chebyshev distance.
The colors are `COLORS` in `assets/ts/src/figures/distances.ts`.

| Swatch | Distance | Norm | Hex | Contrast on white | Drawn as |
|:------:|----------|------|-----|:-----------------:|----------|
| <span class="cg-swatch" style="background:#0072B2"></span> | Euclidean distance $d_2$ | Euclidean norm $\norm{x}_2$ | `#0072B2` (blue) | 5.19 | A straight segment from $p$ to $q$ (for a norm, an arrow from $0$ to $x$) |
| <span class="cg-swatch" style="background:#D55E00"></span> | [Taxicab distance](/dictionary/definitions/taxicab-distance) $d_1$ | 1-norm $\norm{x}_1$ | `#D55E00` (vermillion) | 3.87 | A wide path along the grid lines from $p$ to $q$ (or from the origin to $x$): up or down, then across |
| <span class="cg-swatch" style="background:#009E73"></span> | Chebyshev distance $d_\infty$ | Infinity norm $\norm{x}_\infty$ | `#009E73` (bluish green) | 3.42 | The longer of the two legs from $p$ to $q$ (or from the origin to $x$): across, then up or down; the shorter leg is faint gray |
| <span class="cg-swatch" style="background:#2f3542"></span> | The points $p$ and $q$ | The point $x$ | `#2f3542` (figure ink) | 12.3 | Dots that can be dragged |

- The Euclidean distance is the main object, so it is blue, the first Okabe–Ito color.
- The taxicab path is wide and vermillion.
  It goes up or down first and the Chebyshev legs go across first, so the two are on opposite sides of the segment from $p$ to $q$ and never overlap.
  Each path goes the same way in every distance and norm figure.
- The shorter Chebyshev leg is faint gray because it is not part of the distance: the Chebyshev distance is the longer leg.
- The unit ball of each distance (a circle, a diamond, and a square) is a thin dashed line in the color of its distance.
- Each distance also has its own shape (a straight segment, a path along the grid, one leg of that path) and its own label, such as $d_\infty$, so the figure can be read without color.
- In the calculation box, only the name of each distance and its value are in its color, such as $d_1(p, q)$ and the final number in vermillion; the rest of the formula is in the figure ink.
- The label $d_1$ beside the taxicab path is vermillion, but the lengths of its legs are in the figure ink, because they are not the distance.

## Colors for hybrid systems

Figures of [hybrid systems](/dictionary/definitions/hybrid-system) draw everything about flowing in blue and everything about jumping in dark red, on every page.

| Swatch | Part | Hex | Contrast on white | Drawn as |
|:------:|------|-----|:-----------------:|----------|
| <span class="cg-swatch" style="background:#0072B2"></span> | Flows: the flow map, the flow set, and the intervals of flow of a hybrid time domain or a solution | `#0072B2` (blue) | 5.19 | Solid curves, intervals, and regions (color 0 in `PLOT_COLORS`) |
| <span class="cg-swatch" style="background:#B2182B"></span> | Jumps: the jump map, the jump set, and the jumps of a hybrid time domain or a solution | `#B2182B` (dark red) | 6.9 | Dashed segments for the jumps; regions for the jump set (`DARK_RED`, color 7 in `PLOT_COLORS`) |

- This is the one use of dark red outside [Combinations](#combinations-mix-the-colors).
  The rule against green still holds: a hybrid figure has no bluish green.
- Jumps are dashed, and intervals of flow are solid, so the figure can be read without color.

## Interface colors on tool pages

Tool pages (the files in `collections/_pages/` such as `gaussian_elimination_practice.html`) use the following colors for controls and feedback.
The colors are Sass variables in `_sass/minimal-mistakes/_variables.scss`.
Tool pages write their CSS in `<style>` blocks, which Sass does not compile, so `_sass/minimal-mistakes/_tools.scss` gives each variable a CSS custom property.
The grays are the theme's own grays (`$text-color`, `$light-gray`, and `$lighter-gray`, from `$gray`); write `var(--tool-border)` and so on instead of a translucent gray such as `rgba(128, 128, 128, 0.35)`.
Write `var(--tool-success)` in a tool page's `<style>` block instead of the hex value, and `color-mix(in srgb, var(--tool-success) 8%, transparent)` for a light tint.

| Swatch | Name | Sass variable | CSS property | Hex | Contrast on white | Usage |
|:------:|------|---------------|--------------|-----|:-----------------:|-------|
| <span class="cg-swatch" style="background:#1a73e8"></span> | Action blue | `$tool-action-color` | `--tool-action` | `#1a73e8` | 4.51 | Primary buttons, pressed toggles, open "?" help buttons |
| <span class="cg-swatch" style="background:#1765cc"></span> | Action blue (hover) | `$tool-action-hover-color` | `--tool-action-hover` | `#1765cc` | 5.57 | Primary buttons under the pointer |
| <span class="cg-swatch" style="background:#e8f0fe"></span> | Selected background | `$tool-selected-background` | `--tool-selected-bg` | `#e8f0fe` | — | Background of a pressed toggle that has a blue border |
| <span class="cg-swatch" style="background:#188038"></span> | Success green | `$tool-success-color` | `--tool-success` | `#188038` | 5.02 | Correct answers, finished steps, "Copied" |
| <span class="cg-swatch" style="background:#c5221f"></span> | Error red | `$tool-error-color` | `--tool-error` | `#c5221f` | 5.80 | Wrong answers, missed entries, failed actions |
| <span class="cg-swatch" style="background:#f9ab00"></span> | Shown amber (border) | `$tool-shown-color` | `--tool-shown` | `#f9ab00` | 1.93 | Border of a value or step that the page revealed instead of the student working it |
| <span class="cg-swatch" style="background:#fef7e0"></span> | Shown amber (background) | `$tool-shown-background` | `--tool-shown-bg` | `#fef7e0` | — | Background of a revealed value |
| <span class="cg-swatch" style="background:#3c4043"></span> | Strong text | `$tool-strong-text-color` | `--tool-strong-text` | `#3c4043` | 10.47 | Notes and summaries inside tool panels |
| <span class="cg-swatch" style="background:#5f6368"></span> | Secondary text | `$tool-secondary-text-color` | `--tool-secondary-text` | `#5f6368` | 6.05 | Field labels, hints, and status text |
| <span class="cg-swatch" style="background:#8a919c"></span> | Muted icon | `$tool-muted-icon-color` | `--tool-muted-icon` | `#8a919c` | 3.18 | Inactive icon buttons, such as an unpinned pin; not for text |
| <span class="cg-swatch" style="background:#3d4144"></span> | Text | `$tool-text-color` (`$text-color`) | `--tool-text` | `#3d4144` | 10.30 | Values in fields and other text in tool panels |
| <span class="cg-swatch" style="background:#bcc1c4"></span> | Border gray | `$tool-border-color` (`$light-gray`) | `--tool-border` | `#bcc1c4` | 1.86 | Borders and dividers of panels, fields, buttons, and cards; not for text |
| <span class="cg-swatch" style="background:#f2f3f3"></span> | Panel background | `$tool-panel-background` (`$lighter-gray`) | `--tool-panel-bg` | `#f2f3f3` | — | Backgrounds of panels, read-only and disabled fields, and status notes |
| <span class="cg-swatch" style="background:#e4e6e7"></span> | Hover background | `$tool-hover-background` (`$light-gray` mixed with 60% white) | `--tool-hover-bg` | `#e4e6e7` | — | Buttons and items under the pointer, focused or pressed items, and tags; darker than the panel background, so that hovering over a panel still shows |

<div class="cg-row">
  <span class="cg-chip" style="background:#1a73e8; color:#fff;">Primary button</span>
  <span class="cg-chip" style="background:#e8f0fe; border:1px solid #1a73e8;">Pressed toggle</span>
  <span class="cg-chip" style="border:2px solid #188038; background: rgba(24, 128, 56, 0.08);">Correct</span>
  <span class="cg-chip" style="background:#c5221f; color:#fff;">Wrong</span>
  <span class="cg-chip" style="border:2px dashed #c5221f; color:#c5221f;">Missed</span>
  <span class="cg-chip" style="border:2px solid #f9ab00; background:#fef7e0;">Shown by the page</span>
</div>

Green and red feedback also needs a second cue, such as a check mark, a cross, a dashed border for a missed entry, or a message in words.

## Site theme colors

The rest of the site uses the colors of the Minimal Mistakes theme, set in `_sass/minimal-mistakes/_variables.scss`.
Use these Sass variables in stylesheets instead of writing their hex values.

| Swatch | Variable | Value | Contrast on white | Usage |
|:------:|----------|-------|:-----------------:|-------|
| <span class="cg-swatch" style="background:#3d4144"></span> | `$text-color` | `#3d4144` | 10.30 | Body text |
| <span class="cg-swatch" style="background:#2f7d95"></span> | `$link-color` | `#2f7d95` | 4.68 | Links |
| <span class="cg-swatch" style="background:#6f777d"></span> | `$primary-color` | `#6f777d` | 4.55 | Navigation, default choice buttons, focus outlines |
| <span class="cg-swatch" style="background:#2e7d32"></span> | `$success-color` | `#2e7d32` | 5.13 | Success notices |
| <span class="cg-swatch" style="background:#c62828"></span> | `$danger-color` | `#c62828` | 5.62 | Danger notices |
| <span class="cg-swatch" style="background:#d67f05"></span> | `$warning-color` | `#d67f05` | 3.04 | Warning notices (borders, not text) |
| <span class="cg-swatch" style="background:#3b9cba"></span> | `$info-color` | `#3b9cba` | 3.16 | Info notices (borders, not text) |

### Colors in the Dictionary of Fine Distinctions

| Swatch | Variable | Usage |
|:------:|----------|-------|
| <span class="cg-swatch" style="background:#2e7d32"></span> | `$dictionary-example-color` | Examples of a term, and "yes" marks in comparison tables |
| <span class="cg-swatch" style="background:#c62828"></span> | `$dictionary-nonexample-color` | Non-examples of a term, and "no" marks in comparison tables |
| <span class="cg-swatch" style="background:#3b9cba"></span> | `$dictionary-worked-example-color` | Worked examples |
| <span class="cg-swatch" style="background:#0072B2"></span> | `$figure-blue` | Figure controls that can be clicked, such as choice buttons and drag targets |
| <span class="cg-swatch" style="background:#bcc1c4"></span> | `$light-gray` | Borders of figure frames, boxes, buttons, and the heavy rules of tables (under a header, beside a row label) |
| <span class="cg-swatch" style="background:#e4e6e7"></span> | `$light-rule-color` | Thin rules between the rows and cells of tables; also `$tool-hover-background`, for hovered buttons and highlighted rows |
| <span class="cg-swatch" style="background:#c62828"></span> | `$danger-color` | Links to dictionary pages that do not exist yet (darker under the pointer) |
| <span class="cg-swatch" style="background:#2f3542"></span> | `$figure-ink` | Text and lines in figures |

The "yes" and "no" marks are bold and are written as words or symbols, so they can be read without color.

## Color in math

- A number in a calculation box is colored like the part of the figure that it measures, using `texColor`.
- A box that holds a number (such as an entry to type in a practice tool) is tinted with the number's color: a background of 9% of the color mixed with white, a border of 55% of the color mixed with white, and the value itself in black.
- Colored math must still make sense in black and white: the equation itself, not its colors, carries the meaning.

<div class="cg-row">
  <span class="cg-chip" style="color:#000; background: color-mix(in srgb, #0072B2 9%, #fff); border: 1px solid color-mix(in srgb, #0072B2 55%, #fff);">2.50</span>
  <span class="cg-chip" style="color:#000; background: color-mix(in srgb, #D55E00 9%, #fff); border: 1px solid color-mix(in srgb, #D55E00 55%, #fff);">−1.00</span>
</div>

## Checklist for a new figure or tool

1. Does the figure make sense in grayscale?
   Each colored object also has a label, line style, marker shape, or position that identifies it.
2. Does each object keep one color in the drawing, labels, calculation box, key, and buttons?
3. Does each colored label name the object drawn in its color?
4. Are the data colors taken from the Okabe–Ito palette, in order, starting with blue?
5. Are supporting objects (axes, grids, subspaces) neutral?
6. Is text drawn in orange, sky blue, or yellow replaced by a darker color?
7. Do status colors (green, red, amber) appear only in the interface, not in the figure's data?
8. Is an object made from another object (such as a hull of a set) bluish green next to the blue object it comes from, and listed below it in the key?
9. Do the stylesheets use the Sass variables above (or, in a tool page's `<style>` block, their `--tool-…` custom properties) instead of copied hex values?
