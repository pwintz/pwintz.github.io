# Spyrotechnics tool page — design

Date: 2026-12-24.
Status: approach C chosen by the user on 2026-12-24 ("Do C").

## Intent

Spyrotechnics was a desktop Java app (JavaFX and Processing views) in `~/code/spyrotechnics` that draws the curve traced by a point on the last of a chain of circles, each rolling inside (or outside) the one before it.
Its pictures and looping animations were posted to a Tumblr blog.
The app runs only on a desktop with an old Java setup, and its saved drawings lived in a Google Drive folder that is not in the repository.

The tool page brings the app to the website, so the user and visitors can make the drawings in a browser.
It is a port of the app's behavior to TypeScript, not a wrapper around the Java code.

## Goals

- Simple controls first: an Examples menu, Randomize, a table of circles (radius, speed, rotation offset), a tracer offset, play/pause, restart, and Save PNG.
- The app's signature features below them, in sections that start closed:
  - **Style:** formulas for the stroke's width and its color (HSB or RGB) and opacity, in terms of the tracer's speed, direction, and other values.
  - **Animation:** a loop of frames in which formulas that use `frame` change the drawing; video recording.
  - **Canvas:** picture size, zoom, center, rotation (a formula), background color.
- Overlay toggles that show the circles, the tracer's radius, and the lines between centers, so the reader can watch the circles turn.
- A "How it works" section with the rolling rule and the current curve's equations in MathJax.
- Settings remembered in the browser; the address holds every setting that changes the picture, so a copied link shares the drawing.

## Non-goals

- The app's ellipse and square "circles" (`generalizedspirotechnic`), which are only half connected in the app.
- GIF export (needs an encoder written for the site); the app's "Lines" and "Snake" drawing modes.
- Loading the user's old saved drawings (not available); the Examples menu replaces Previous/Next.
- Calling or compiling the Java code.

## Anti-goals

- A drawing that doesn't close: radii and speeds stay whole numbers, so every curve has an exact period.
- Formula boxes on the first screen that a visitor must understand before anything happens: the page draws a good-looking example on load with no input.
- A broken drawing from a typo: an invalid formula or number is marked, and the last valid drawing stays.

## The model (ported from `spirotechnics/src/paul/wintz/spirotechnics/cirlcesspirotechnic`)

Circles 0…N, with nonzero integer radii rₙ and rₙ ≠ rₙ₋₁; circle 0 is fixed at the origin.
Each moving circle n has a nonzero integer speed vₙ: the angular velocity of the line from center n − 1 to center n, measured in circle n − 1's rotating frame.
Absolute angular velocities (`AngularVelocityConverter`), with φ₀ = 0:

- line from center n − 1 to center n: θₙ = φₙ₋₁ + vₙ
- circle n (rolling without slipping): φₙ = φₙ₋₁ + vₙ (1 − rₙ₋₁ / rₙ)

Positions (`SpirotechnicVectorCalculator`), with rotation offsets αₙ (in turns, ×2π) and tracer offset k:

- center: cₙ(t) = cₙ₋₁(t) + (rₙ₋₁ − rₙ) (cos(θₙ t + 2παₙ), sin(θₙ t + 2παₙ))
- tracer: p(t) = c_N(t) + k r_N (cos(φ_N t + 2πα_N), sin(φ_N t + 2πα_N))

Velocity and acceleration are the exact derivatives of these sums.

**Period (my call):** the app computes it from LCMs of radii and speeds (`PeriodCalculator`).
The page computes the exact period of the parametrization instead: every angular velocity above is a rational number, and T = 2π / g, where g is the greatest common divisor of the nonzero rationals that appear in p(t) (gcd of numerators over lcm of denominators).
Tests check that p(T) = p(0) and compare with the app's formula on cases where the app's formula is right.

**Scale:** as in the app, the drawing is scaled so that Σ|rₙ₋₁ − rₙ| + |r_N| (the app's `getMaxRadius`) fills the canvas at zoom 1; the tracer offset is not included, so offsets above 1 can leave the canvas (zoom fixes it).

## Formulas (ported from `MainPresenter`, `StyleControlsPresenter`, `ExtraFunctions`)

A small parser written for the site (the app used exp4j), compiled to closures once per edit:

- Numbers, `+ - * / ^ %`, unary minus, parentheses, function calls.
- Functions: exp4j's built-ins (`abs acos asin atan cbrt ceil cos cosh exp floor log log10 log2 sin sinh sqrt tan tanh signum`), `min`, `max`, `pow`, and the app's `ncos(x) = 0.5 cos(2πx) + 0.5`, `nsin`, `round`, `steps(x, n)`, `square(x, f)`.
- Constants: `pi`, `π`, `e`, `tau`.
- Variables, with the app's names and aliases, each normalized as in the app:
  `speed` (`s`), `direction` (`angle`, `d`), `acceleration` (`a`), `accelerationDirection` (`accelerationAngle`), `radius` (`r`, `tracerRadius`), `polarAngle` (`theta`, `tracerAngle`, `tracerDirection`), `curvature` (`c`), `time` (`t`), `frame` (`f`), `random` (`rand`).
  Speed and acceleration are divided by their maxima over the curve (estimated by sampling), angles are in turns, `time` and `frame` run from 0 to 1.
  `curvature` keeps the app's definition (normalized acceleration over normalized speed), and its help says so.
- Rotation offsets, the tracer offset, and the canvas rotation may use only `frame` (as in the app), since they apply to a whole frame; the style formulas may use all of them.

Errors (unknown name, bad syntax, wrong argument count) give a message for the box; the drawing keeps the last valid formula.

## Drawing (ported from `SegmentDrawerPresenter`, `DotDrawerPresenter`, `StandardDrawerPresenter`, `FullGraph`, `SpirotechnicCircleDrawer`)

- **Ribbon** (default): each step fills the quadrilateral between the previous and current tracer positions, offset to each side along the normal of the velocity by the width formula × 0.01 × the drawing's radius, in the step's color.
- **Dots:** a filled circle of that radius at each step.
- **Trace mode:** the picture builds up as time advances by a few steps per animation frame (the "Drawing speed" slider), and keeps drawing over itself after one period; `frame` advances once per animation frame, looping over the frame count.
- **Animate mode:** each frame clears the canvas (unless "Keep previous frames" is checked) and draws the whole curve, with `frame` = frame index / frame count.
- Steps: the time step is chosen so the tracer moves about 1.5 px per step at its fastest; Animate mode caps a frame at 60,000 steps.
- Overlay on a separate canvas: circles, tracer dots, the last circle's radius to the tracer, and the lines between centers, in white (the app's defaults).
- The canvas is drawn as in the app: translated to the center, rotated by π/2 + 2π × rotation, scaled.

## Page layout

- Page `collections/_pages/spyrotechnics.html`, permalink `/tools/spyrotechnics/`, title "Spyrotechnics", `published: false`, `tool_categories: [Art, Math]`, `date_added: 2026-12-24`, `full_width: true`.
  Element-id prefix `sp-`, saved-data key `spyrotechnics_settings`.
- Wide screens: two columns, the controls on the left and the canvas on the right, sticky, so it stays in view while the reader edits.
  Narrow screens (≤ 900 px): stacked, the canvas first in a pinnable panel.
- Toolbar (above both columns): Examples menu (prompt "Examples", resets after loading), Randomize | Play/Pause, Restart, Save PNG, Record.
- Left column, top: the circles table (circle 0 has no speed or offset), "+"/"−" circle buttons (2 to 8 circles), tracer offset (formula box with a slider for plain numbers), Mode (Trace/Animate buttons), Drawing speed, Show: circles, radius, centers.
- Left column, `<details>` sections: Style, Animation (frames per loop, frames per second, keep previous frames), Canvas (picture size presets, zoom, center, rotation formula, background).
- Below: "How it works", with live equations and the period.
- Shared modules: `setupPanels`, `setupHelp` ("?" on every setting whose meaning isn't obvious; lists as bullets via `<template>`), `storage.ts`, `keepNumberChars` (`integerChars` for radii and speeds), `replaceQuery`, `mathjax.ts`.

## Code structure

- `assets/ts/src/spyrotechnics.ts` — page entry: DOM, settings, storage, address, animation loop.
- `assets/ts/src/spyrotechnics/model.ts` — circles, angular velocities, positions and derivatives, exact period, scale, TeX of the equations.
- `assets/ts/src/spyrotechnics/formula.ts` — parser, compiler, errors.
- `assets/ts/src/spyrotechnics/color.ts` — HSB/RGB with alpha to CSS (hue wraps; others clamp to [0, 1]).
- `assets/ts/src/spyrotechnics/render.ts` — steps, ribbon/dot geometry, overlay, frame logic (canvas-free parts testable).
- `assets/ts/src/spyrotechnics/settings.ts` — settings type, defaults, validation, address encoding, examples, randomize.
- Tests: `assets/ts/test/spyrotechnics.test.ts` (`npm test`).

## Recording

"Record" restarts the drawing and records one loop (Animate mode) or one period (Trace mode) with `MediaRecorder` on the canvas's stream, at the chosen frames per second, then downloads it (WebM, or MP4 where WebM isn't supported).
Without `MediaRecorder`, the button is hidden.

## Approaches considered

- **A. The whole app:** every panel up front. Faithful, but the formula boxes would greet visitors first.
- **B. A drawing toy:** circles, examples, presets, PNG. Small, but drops the formula-driven art that made the app's pictures.
- **C. The toy on top, the full app below (chosen):** B's controls first, A's formulas in closed sections.

## Calls left to the builder

- The examples (about a dozen, including an outside-rolling circle, the app's style, and animated ones) and the default style, chosen by looking at the results. (The app's default five circles were tried and dropped: their curve fills only half the canvas, off center.)
- Exact slider ranges and the picture-size presets.
