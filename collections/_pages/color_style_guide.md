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

### Text in data colors

Thin lines and small text need more contrast than filled regions.
The WCAG guidelines ask for a contrast ratio of at least 4.5 for normal text and at least 3 for large text and graphics.

- Blue is the only Okabe–Ito color that is dark enough for normal-size text on white.
- Vermillion, bluish green, and reddish purple are dark enough for large or bold labels and for lines at least 2px wide.
- Orange and sky blue are too light for text on white; use them for lines, dots, and fills, and write their labels in a darker color or in a box with a dark border.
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
| <span class="cg-swatch" style="background:rgba(120, 140, 170, 0.22)"></span> | Gray-blue fill | `rgba(120, 140, 170, 0.22)` | Subspaces and other shaded regions that are background to the vectors or points in front of them |
| <span class="cg-swatch" style="background:rgba(90, 110, 140, 0.9)"></span> | Gray-blue edge | `rgba(90, 110, 140, 0.9)` | The edges of gray-blue regions |

### Scales

- Categories: Okabe–Ito colors in the order above.
- Diverging scales, such as negative to positive values: blue for one sign and orange for the other, with white or light gray at zero.
- Sequential scales, such as a heat map of one quantity: one hue from light to dark.

## Interface colors on tool pages

Tool pages (the files in `collections/_pages/` such as `gaussian_elimination_practice.html`) use the following colors for controls and feedback.
The colors are Sass variables in `_sass/minimal-mistakes/_variables.scss`.
Tool pages write their CSS in `<style>` blocks, which Sass does not compile, so `_sass/minimal-mistakes/_tools.scss` gives each variable a CSS custom property.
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
8. Do the stylesheets use the Sass variables above (or, in a tool page's `<style>` block, their `--tool-…` custom properties) instead of copied hex values?
