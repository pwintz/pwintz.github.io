---
published: false
layout: single
permalink: /style-guide/interactive-elements/
title: Interactive Elements Style Guide
excerpt: "How sliders, buttons, menus, overlay boxes, and other interactive elements look and behave in figures and tools on this website."
toc: true
---

This page collects the rules for interactive elements on this website: the sliders, buttons, menus, and drag targets that a reader uses, and the boxes and readouts that show what changed.
The rules apply to the figures in the Dictionary of Fine Distinctions (the widgets in `assets/ts/src/figures/`) and to the tool pages in `collections/_pages/`.
For the colors of interactive elements, see the [Color Style Guide](/style-guide/color/).
For the layout of practice tools and explainers, and what they show the student and when, see the [Teaching Tools Style Guide](/style-guide/teaching-tools/).

## Principles

### The layout holds still while the reader changes a value

When the reader drags a slider, drags a point, or picks a menu item, only the values should change: the boxes, labels, and plots around them stay where they are and keep their sizes.
A layout that jumps while the reader drags pulls their eyes away from what changed, makes the slider or point move under their pointer, and makes nearby numbers hard to read.

In particular, **changing a number with a slider must not change the layout significantly**:

- Every number that changes is written with a fixed number of decimals, so $2$ becomes $2.0$ when its neighbors have one decimal.
  Use `fixed(v, digits)` from `assets/ts/src/figures/widget.ts`, not `String(v)` or a function that drops zeros at the end.
- A number whose count of digits changes (such as $4.0$ and $20.0$) keeps the width of the widest value it can take, so the text after it doesn't shift.
  Use `steadyTex` (in TeX, such as a calculation box) or `steady`, `steadyFixed`, and `steadyDegrees` (in HTML, such as a readout), and give them the widest values that the slider allows.
  The last number on a line doesn't need room, because nothing after it can shift.
- A slider steps by $0.1$ or less, so that the figure changes smoothly as the reader drags it.
  Coarser steps, such as $0.5$, make the motion choppy; use them only when the values are discrete, such as $1$ for a count.
- The step of a slider matches the number of decimals shown: a slider with the step $0.1$ shows one decimal, and a slider with the step $0.05$ shows two.
- A box keeps its number of lines while the reader drags.
  If a line can come and go, keep the line (empty or with a placeholder) or put the box on top of the plot, so the plot's bounds don't change.
- A plot keeps its bounds while the reader drags, unless the data would leave them.
- A box of choices (such as a menu) is as wide as its widest choice.

### Inputs come before what they change

Put the inputs (sliders, menus, buttons) at the top or the left, and what they change (the drawing, the calculations, the results) below or to the right.
Among the inputs, put the input that constrains another first: $n$ before $k$ when $n$ limits $k$.

### Settings above, the drawing, then the calculations

Many figures take this structure, from top to bottom:

1. The settings, in a box above the canvas (`controlsAbove`).
   Settings of different things go in groups under headings (`addControlGroup`), in the order in which they are chosen: for example, the settings of a system ("System": its gain and phase) before those of its input ("Input": its frequency and amplitude).
   A choice among buttons in a group (such as the choice of system) goes on a line of its own below the heading, at full size, with the math in each button in display style (`\displaystyle`, so that $1/(s + 1)$ is a fraction).
2. The drawing.
3. The calculations, in a box below the drawing (`showCalc` with a bottom corner), since they come from both the settings and the drawing.

The sinusoid-response figure on [Frequency Response](/dictionary/definitions/frequency-response) follows it.

### Everything interactive stays inside the figure's frame

Sliders, menus, and buttons go in the control panel beside the canvas (or over a corner of the canvas), never in a row below the figure, where readers overlook them.
The widget helpers `addSlider`, `addSelect`, `addChoices`, and `addButton` in `widget.ts` put each control in that panel.
On a narrow screen, the panel moves above or below the canvas by itself.
A drawing that needs the figure's whole width (such as a probability tree, or a plot with a wide axis), or a figure whose settings decide everything below them, puts its controls in a box above the canvas instead (`controlsAbove`).

### Interaction is never the only way to see the point

A figure starts in a state that shows its main idea without any input, and the caption and the text make sense to a reader who never touches it (such as a reader of a printed page).
An animation pauses for readers who ask for reduced motion, and then shows its final state.

### Readers can break a definition's assumptions, with a warning

A figure for a definition lets the reader drag or set its objects so that they violate the definition's assumptions, and shows a warning while they do.
For example, in the figure for a [normal space](/dictionary/definitions/normal-space), the closed sets $A$ and $B$ can be dragged onto each other, and then the figure warns "$A$ and $B$ are not disjoint."
Seeing what goes wrong shows why the assumption is there, but stopping the drag hides the reason.

- The warning names the assumption that is broken, in the notation of the definition, in dark red after "⚠".
- If the reason isn't clear from the figure, the warning says why the assumption is broken, such as "$U$ is not open because it contains $0_1$ but not the points of the line near $0_1$" instead of only "$U$ is not open."
- Put the warning beside the calculation that it affects, so that the rest of the figure doesn't move.
- The calculations stay true while the assumption is broken (such as $U \cap V \neq \emptyset$), and the conclusion doesn't change if it is about something else (the plane is still normal).
- If an assumption breaks only at a single value, such as two points in the same place, snap to that value when the reader comes near it.

### A figure in an example stays an instance of that example

An example in the dictionary is one particular object, such as "multiplication modulo $6$ on $\setdef{1, 2, 3, 4, 5}$" or "two fair dice."
Its figure doesn't offer controls that would turn it into a different object: it leaves out the menus, sliders, and drag targets that change the set, the operation, the numbers, or the turn in the title, and it shows values that the reader can't edit in read-only boxes (most widgets take `fixed: true` for this).
Controls that keep the figure an instance of the example, such as the degree of a Taylor polynomial or the number of steps in building a fractal, stay.
If an example can be made general enough to cover several cases, give it options that show each case instead.

## Controls

### Sliders

- The label sits above the slider, with its current value: "$h = 0.25$", typeset by MathJax at the page's font size (`mathLabel`).
- Choose a step small enough that dragging feels smooth (such as $0.1$ for a frequency from $4$ to $20$), but not so small that the values become hard to read or to reach exactly.
- The range includes the values the text talks about, and the default value is the one the caption describes.
- Show the units in the label: "$f_1 = 10.0 \text{ Hz}$".

### Buttons and choices

- A choice that the figure is about (such as which set to show) is a list of buttons (`addChoices`), each in the color of the object it shows, not a menu.
- A button that plays or pauses an animation says what it will do: "Pause" while the animation plays, and "Play" while it is paused.
- On tool pages, a menu of presets is a single "Examples" menu whose first item reads "Examples", and it returns to that item after loading an example, so the same example can be chosen again.

### Drag targets

- A point that can be dragged is drawn in blue (see the [Color Style Guide](/style-guide/color/)).
- The cursor changes to a hand over it ("grab", and "grabbing" while dragging).
- Dragging sideways moves the point, and swiping up and down on a touch screen still scrolls the page (`touch-action: pan-y`), unless the figure needs both directions.
- A hint such as "Drag to move $x$" goes near the point that it is about, never far from it (such as in a settings box above the canvas, while the point is at the bottom), and never below the figure.
  Over the canvas, show it with `showInstruction`, which marks it as an instruction: a box tinted in the blue of the drag targets, with bold text after a light bulb.
- A drag of low importance (a side feature, such as moving the starting point of a transient) gets no hint: the grab cursor is enough.
- Points that work only by dragging are skipped by the Tab key.

### Help buttons

On tool pages, a setting whose meaning isn't obvious gets a "?" button that opens an explanation.
The explanation says what the setting does, what changing it shows, and typical values.
An explanation that lists options or values gives them as a bulleted list, one item per option.

### Pinned panels

On tool pages, a panel of settings that the reader needs while scrolling has a pin button (`setupPanels` in `assets/ts/src/common/panels.ts`), with the same look on every tool.

## Displays

### Calculation boxes

The calculations behind a figure go in a box over a corner of the canvas (`showCalc`), typeset by MathJax, where they are larger and easier to notice than in a line below the figure.

- Numbers follow the rules for steady layouts above.
- A number in a calculation is written in the color of the part of the figure that it measures (`texColor`).
- The box stays clear of the data: reserve its band at the bottom (or the top) of the canvas (`canvasRect`) when its height is constant, or else put it over an empty part of the plot.
- Under settings above the canvas, the box goes below the drawing (see the structure above).

### Keys

A key goes in a box in a corner of the canvas (`showKey`), not as text drawn on the canvas.
Each entry shows the symbol of the object (a line, a dashed line, or a dot) in its color, so the key can be read without color.
For a line, give its style (`line: "solid"`, `"dashed"`, `"dotted"`, or `"dash-dotted"`), not a dash character: `showKey` draws every line at the same length.

### Readouts

A readout is a short sentence that says something the box doesn't, such as "|1 + hλ| = 1.50 > 1: the forward Euler values grow."
It doesn't restate the numbers in the calculation box, and it doesn't explain the figure: explanations go in the page's text.
A readout goes on the figure (`showReadout`): in the control panel under the controls, or, in a figure without controls, in a box over a corner of the canvas.
Never put text in a line below the figure, whether it is fixed or changes with the figure: the caption is the only text below a figure.
When the readout is the point of the figure (such as "v is an eigenvector"), make it a verdict: pass `{ accent: color }` to `showReadout`, with the color of the part of the drawing that it is about, for a larger white box outlined in that color.
Where a part of the drawing has a title, a verdict can go in it instead, such as "Their sum: destructive interference".

### Vectors

A vector is drawn as an arrow, and a figure that draws one vector as an arrow draws the others that way too.
For example, the figure for a [hyperplane](/dictionary/definitions/hyperplane) shows both $\vect{a}$ and $\vect{x}$ in $\ip{\vect{a}}{\vect{x}} = b$ as arrows from the origin, instead of $\vect{x}$ as a dot.
A zero vector has no arrow, so a dot marks it.

### Labels on the figure

Labels on a figure use the page's font at the page's size, math in TeX, and stay clear of the curves and the tick labels.
A label that changes (such as an angle) keeps a steady width like the numbers in a box.

## Checklist for a new interactive figure or tool

1. Drag every slider and every point from one end to the other.
   Does anything other than the values move or change size?
2. Does every changing number have a fixed number of decimals, matching the step of its slider?
3. Do numbers whose count of digits changes keep the width of their widest value?
4. Are all the controls in the panel beside the canvas, above it, or over it, and before what they change?
   For settings that decide everything below them: are they above the drawing, grouped under headings, with the calculations below?
5. Does the figure make its point before the reader touches it, and with reduced motion?
6. Do the colors follow the [Color Style Guide](/style-guide/color/)?
7. For a definition: can the reader break each of its assumptions, and does a warning then name the broken assumption?
