# Integral Transform Figure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task.

**Goal:** One dictionary figure that shows how each part of a function contributes to its Weierstrass transform, convolution, or Laplace transform.

**Architecture:** The math (kernels, functions, numerical integrals, the sweep, and the TeX of the calculation) goes in a file with no DOM code, so that it can be tested. The widget draws three plots from it and handles dragging and the sweep.

**Tech Stack:** TypeScript, canvas (`Plot2D`), MathJax (`showCalc`), Node's test runner.

**Spec:** `docs/superpowers/specs/2026-12-29-integral-transform-figure-design.md`

## Global Constraints

- Notation per page: $f(y)$, $F(x)$ with the kernel written out; $f(\tau)$, $g(t - \tau)$, $(f \ast g)(t)$; $f(t)$, $e^{-st}$, $F(s)$.
- A is `OKABE_ITO.blue`, B is `OKABE_ITO.vermillion`, C is `OKABE_ITO.bluishGreen`, and $b$ is `SUM_VIOLET`.
- Ranges: $[-6, 6]$, $[-4, 8]$, $t \in [0, 4]$ with $s \in [-0.5, 4]$. Heights go from 0 to 1.5.
- The sweep takes 8 seconds across the axis and then 1 second to infinity.
- No captions. No commits until the user asks.

## Review Focus

- $s = 0$ and $s < 0$ with the step or the wave: a warning, never `NaN` or a frozen page.
- Edges dragged past each other or out of the plot: they stop.
- $t$ to the left of every block: every value is 0, and the lines still make sense.
- Changing $f$ or dragging a height during the sweep: the sweep goes on.
- A figure in a hidden level, or off screen: no frames are spent on it.

### Task 1: The math

**Files:** create `assets/ts/src/figures/integral_transform_math.ts`; test `assets/ts/test/integral_transform.test.ts`.

**Produces:**

- `type TransformName`, `type FnName`, `interface State { transform; fn; heights: number[]; edges: number[] }`
- `TRANSFORMS`, `FUNCTIONS`, `initialState(transform, fn): State`
- `fAt(state, u, part): number`, `partIntegral(state, part, v, b = Infinity): number`
- `diverges(state, v): boolean`, `moveEdge(state, i, to): void`, `sweepLimit(place, range): number`
- `layerTable(state, n): number[][]` (cumulative sums), `calcLines(state, v, b): string[]`

- [x] Write tests: every transform and function against its closed form; layers add up; partial integrals add up to the whole; divergence; edges stay in order; the sweep's limit; the lines before A, inside B, past $\tau = t$, and at infinity.
- [x] Run them and see them fail, implement, and run them again.

### Task 2: The widget

**Files:** create `assets/ts/src/figures/integral_transform.ts`; modify `assets/ts/src/dictionary_figures.ts` (register `integral-transform`) and `assets/ts/src/common/drag_points.ts` (an optional `start` callback, since a click must set $x$).

**Consumes:** everything from Task 1. **Produces:** `integralTransform: Widget` with params `transform`, `fn`, and `at`.

- [x] Settings above the canvas, the three plots, the calculation below, dragging, and the sweep.
- [x] `npm run build:ts` and a type check of the new files.

### Task 3: The pages

**Files:** modify `weierstrass_transform.md`, `convolution.md`, and `laplace_transform.md` in `collections/_definitions/`, and `collections/README.md`.

- [x] Add the figures with alt text, and the widget's row in the README's table.
- [x] Build the site outside `_site`, and check the three pages in Chrome and Firefox, at desktop and phone widths: every function, dragging, the sweep, and the warning.
- [x] Run `npm test`.
