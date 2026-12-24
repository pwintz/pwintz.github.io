# Spyrotechnics Tool Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A tool page at `/tools/spyrotechnics/` that ports the Spyrotechnics desktop app (curves traced by chains of rolling circles, styled by formulas) to the browser.

**Architecture:** Pure, tested modules under `assets/ts/src/spyrotechnics/` (formula parser, circle model, colors and stroke geometry, settings and address encoding) and one page entry `assets/ts/src/spyrotechnics.ts` that wires the DOM, the animation loop, and two stacked canvases (drawing and overlay).
The page is a Jekyll HTML page with inline CSS in the style of the other tools.

**Tech Stack:** TypeScript bundled by esbuild (`npm run build:ts`), `node:test` (`npm test`), Canvas 2D, MediaRecorder, MathJax (already on the site).

**Spec:** `docs/superpowers/specs/2026-12-24-spyrotechnics-design.md`

## Global Constraints

- Page front matter: `published: false`, `layout: single`, `permalink: /tools/spyrotechnics/`, `title: Spyrotechnics`, `tool_categories: [Art, Math]`, `date_added: 2026-12-24`, `full_width: true`.
- Element-id prefix `sp-`; saved-data key `spyrotechnics_settings`.
- Radii and speeds are nonzero integers; rₙ ≠ rₙ₋₁; 2 to 8 circles (circle 0 included).
- Number boxes use `keepNumberChars(input, integerChars)`; sliders step ≤ 0.1 for continuous values; changing numbers use fixed decimals.
- "?" help on every setting whose meaning isn't obvious (`setupHelp("sp")`); option lists in help are bullets in a `<template>`.
- Prose on the page: one sentence per line; no "always/never" for math truths; MathJax for math.
- No commits unless the user asks (user preference overrides the skill's commit steps).

## Review Focus

1. A formula that evaluates to NaN or ±Infinity (e.g. `1/0`, `log(-1)`, `curvature` at a cusp where speed is 0): the step is skipped or clamped, the drawing goes on (Task 3 test `colorFromChannels clamps NaN`; Task 1 test `evaluates to NaN without throwing`).
2. Radii whose period is enormous (e.g. 97, 89, 83, 79 with speeds 1): Animate mode caps the steps and stays responsive; Trace mode still draws (Task 2 test `period of coprime radii is finite`; Task 3 test `stepsPerCurve caps at 60000`).
3. Stale or hand-edited saved settings and addresses (wrong lengths, zero radius, equal neighbors, non-integer text): decoding falls back to defaults field by field (Task 4 test `decodeSettings rejects invalid circles`).
4. Tracer offset 0 (the tracer sits at the last center): the period ignores the vanished term, and speeds don't divide by zero (Task 2 test `tracer offset 0 drops φ_N from the period`).
5. Editing while Animate mode plays or while recording: changes apply on the next frame; Record is disabled during a recording (checked in the browser in Task 6).

---

### Task 1: Formula parser

**Files:**
- Create: `assets/ts/src/spyrotechnics/formula.ts`
- Test: `assets/ts/test/spyrotechnics.test.ts`

**Interfaces:**
- Produces:
  - `type Formula = { source: string; evaluate(vars: Readonly<Record<string, number>>): number; names: ReadonlySet<string> }`
  - `compileFormula(source: string, allowed: readonly string[]): Formula | { error: string }` — `allowed` lists the variable names (aliases included) the box accepts.
  - `STYLE_VARIABLES: readonly string[]` (every name and alias from the spec), `FRAME_VARIABLES = ["frame", "f"]`.
  - `canonicalVariable(name: string): string` — alias → canonical name (`s` → `speed`, `tracerRadius` → `radius`, …).

- [ ] **Step 1: Write failing tests**: `compileFormula("1 + 2 * 3 ^ 2", [])` → 19; `"-2^2"` → −4 (exp4j: unary minus binds looser than `^`); `"7 % 3"` → 1; `"ncos(0)"` → 1, `"ncos(0.5)"` → 0, `"nsin(0.25)"` → 1; `"steps(0.6, 2)"` → 0.5 (floor(3·0.6)/2); `"square(0.25, 1)"` → 0, `"square(0.75, 1)"` → 1, `"square(0.25, -1)"` → 1; `"round(2.5)"` → 3; `"max(1, 4, 2)"` → error (exp4j's max isn't variadic; ours takes 2); `"pi"` ≈ π, `"π"` ≈ π, `"tau"` ≈ 2π; `"speed + s"` with `{speed: 0.25}` → 0.5 via aliases; `"sped"` → `{ error: /Unknown name "sped"/ }`; `"frame"` allowed with FRAME_VARIABLES but `"speed"` → error `/can't use "speed" here/`; `"(1 + 2"` → error; `"sin()"` → error `/sin takes 1/`; `"1/0"` → Infinity and `"log(-1)"` → NaN without throwing; names of `"2*speed + d"` = {speed, direction}.
- [ ] **Step 2: Run `npm test`**: fails (module missing).
- [ ] **Step 3: Implement** a recursive-descent parser (tokens: numbers incl. `.5` and `1e-3`, names incl. `π`, operators `+ - * / ^ %`, `( ) ,`). Precedence low→high: `+ -`, `* / %`, unary `-`/`+`, `^` (right-associative). Compile to closures. Functions table with arities: 1-arg built-ins from the spec plus `round`, `ncos`, `nsin`; 2-arg `steps`, `square`, `pow`, `min`, `max`, `atan2`. `%` is JS `%`.
- [ ] **Step 4: Run `npm test`**: passes.

### Task 2: Circle model

**Files:**
- Create: `assets/ts/src/spyrotechnics/model.ts`
- Test: `assets/ts/test/spyrotechnics.test.ts`

**Interfaces:**
- Produces:
  - `interface Circles { radii: number[]; speeds: number[] }` — `speeds[0]` is ignored (circle 0 is fixed).
  - `circlesError(c: Circles): string | null` — null when valid (2–8 circles, integers, nonzero, neighbors differ).
  - `class Spiro { constructor(c: Circles); readonly n: number; theta: Float64Array; phi: Float64Array; period(tracerOffset: number): number; maxRadius(): number; centers(t, offsets: number[], out: Float64Array): void; tracer(t, offsets, k, out: {x,y,vx,vy,ax,ay}): void; extrema(offsets, k, samples = 2000): { maxSpeed: number; maxAcceleration: number } }` — `offsets` in turns, one per circle; `centers` writes x0,y0,x1,y1,…
  - `periodLikeApp(c: Circles): number` — port of `PeriodCalculator.calculateTotalPeriod`, for tests only.
  - `equationsTeX(c: Circles, k: number): { x: string; y: string; period: string }`.
- Consumes: nothing.

- [ ] **Step 1: Write failing tests**: `theta`/`phi` for radii [5, 3, 1], speeds [0, 1, 2]: θ₁ = 1, φ₁ = 1·(1 − 5/3) = −2/3, θ₂ = −2/3 + 2 = 4/3, φ₂ = −2/3 + 2·(1 − 3) = −14/3. `tracer(0, [0,0,0], 1)` = (2 + 2 + 1, 0) = (5, 0). Velocity and acceleration match central differences of position (h = 1e-5, tol 1e-4) at t = 0.37 with offsets [0, 0.1, 0.3], k = 0.8. Period: for radii [5, 3, 1] speeds [0, 1, 2], T = 2π / gcd(1, 2/3... over θ₁, θ₂, φ₂) = 2π / (1/3) = 6π; `tracer(T)` equals `tracer(0)` (tol 1e-9) and `tracer(T/2)` doesn't; for 50 random valid configs (radii in ±9, speeds in ±5, 2–5 circles), p(T) = p(0) (tol 1e-6·maxRadius); `periodLikeApp` equals `period(1)` or a multiple of it for those configs. `period of coprime radii is finite` (radii [97, 89, 83, 79], speeds 1) and < 1e7. `tracer offset 0 drops φ_N from the period`: radii [3, 1] speeds [0, 1]: period(1) = 2π, period(0) = 2π (θ₁ only; still finite and positive). `maxRadius` of [5, 3, 1] = 2 + 2 + 1 = 5; of [3, −2] = 5 + 2 = 7. `circlesError` for [3, 3], [3, 0], [3], nine circles, [3, 1.5] gives messages; [3, −2] valid. `equationsTeX` for [5, 3, 1]/[0, 1, 2] contains `\cos` three times in x.
- [ ] **Step 2: Run `npm test`**: fails.
- [ ] **Step 3: Implement.** Period: represent each nonzero angular velocity that appears with a nonzero coefficient (θ₁…θ_N, and φ_N when k ≠ 0) as a reduced fraction p/q of integers (build φₙ exactly as fractions); g = gcd(|p|) / lcm(q); T = 2π / g. Use BigInt for the fraction arithmetic so large radii can't overflow. TeX: `x(t) = 2\cos(t) + 2\cos(\tfrac{4}{3}t) + 1\cos(-\tfrac{14}{3}t)`-style terms with signs folded in, using `\tfrac` only for exponents-free coefficients of t (no inline `\frac`).
- [ ] **Step 4: Run `npm test`**: passes.

### Task 3: Colors and stroke geometry

**Files:**
- Create: `assets/ts/src/spyrotechnics/color.ts`, `assets/ts/src/spyrotechnics/render.ts`
- Test: `assets/ts/test/spyrotechnics.test.ts`

**Interfaces:**
- Produces:
  - `colorFromChannels(mode: "hsb" | "rgb", c1, c2, c3, alpha): string` — `rgba(r,g,b,a)`; hue wraps (h − floor h), other channels clamp to [0, 1]; NaN → 0.
  - `ribbonQuad(p0, v0, p1, v1, halfWidth0, halfWidth1, out: Float64Array(8)): boolean` — corners start-left, start-right, end-right, end-left (normals at ±π/2 from each velocity's direction); false when a velocity is zero.
  - `stepsPerCurve(maxSpeed: number, period: number, pxPerUnit: number, cap: number): number` — ceil(maxSpeed·period·pxPerUnit / 1.5), at least 200, at most `cap`.
  - `instantValues(s: InstantState): Record<string, number>` — the style variables (canonical names) from position, velocity, acceleration, maxima, maxRadius, time, period, frame; `random` from `Math.random`.
  - `const ANIMATE_STEP_CAP = 60000`.
- Consumes: `Spiro` from Task 2 only through numbers passed in.

- [ ] **Step 1: Write failing tests**: `colorFromChannels("hsb", 0, 1, 1, 1)` = `rgba(255,0,0,1)`; hue 1.0 = red, hue 1/3 = green `rgba(0,255,0,1)`, hue −1/3 wraps to blue... (= 2/3) `rgba(0,0,255,1)`; `("rgb", 2, -1, 0.5, 0.5)` = `rgba(255,0,128,0.5)`; `colorFromChannels clamps NaN` (`NaN` saturation → gray). `ribbonQuad` for p0 = (0,0), v0 = (1,0), p1 = (1,0), v1 = (1,0), widths 0.5 → [0,0.5, 0,−0.5, 1,−0.5, 1,0.5]; zero velocity → false. `stepsPerCurve caps at 60000` and floors at 200. `instantValues`: speed = |v|/maxSpeed, direction = atan2(vy, vx)/2π, radius = |p|/maxRadius, curvature = (|a|/maxAcc)/(|v|/maxSpeed), time = t/period, frame passed through.
- [ ] **Step 2: Run `npm test`**: fails.
- [ ] **Step 3: Implement** (Java's `Color.HSBtoRGB` rounding: `Math.floor(x·255 + 0.5)`).
- [ ] **Step 4: Run `npm test`**: passes.

### Task 4: Settings, address, examples, randomize

**Files:**
- Create: `assets/ts/src/spyrotechnics/settings.ts`
- Test: `assets/ts/test/spyrotechnics.test.ts`

**Interfaces:**
- Produces:
  - `interface SpiroSettings { radii: number[]; speeds: number[]; offsets: string[]; tracer: string; mode: "trace" | "animate"; drawSpeed: number; showCircles: boolean; showRadius: boolean; showCenters: boolean; stroke: "ribbon" | "dots"; width: string; colorMode: "hsb" | "rgb"; channels: [string, string, string]; alpha: string; frames: number; fps: number; keepFrames: boolean; size: string; zoom: number; centerX: number; centerY: number; rotation: string; background: string }` (`size` is a preset key like `"1080x1080"`).
  - `DEFAULT_SETTINGS`, `SIZE_PRESETS: Record<string, [number, number]>`.
  - `decodeSettings(raw: unknown): SpiroSettings` — validates field by field against defaults (used for storage and the address).
  - `encodeQuery(s: SpiroSettings): string[]` / `queryToRaw(search: string): Partial<SpiroSettings>` — parts like `r=5,3,1`, `v=1,2`, `o=0,frame,0`, `k=1`, `w=…`, `c=…` (formulas `encodeURIComponent`'d), only fields that change the picture (not `drawSpeed`, `fps`, overlays) and only when they differ from the defaults.
  - `EXAMPLES: { group: string; name: string; settings: Partial<SpiroSettings> }[]`.
  - `randomCircles(count: number, rand: () => number): Circles` — radii and speeds nonzero in [−5, 5], radius ≠ previous radius (the app's rule).
  - `addCircle(c: Circles): Circles` (radius |r_last| + 1, speed |v_last| or 1), `removeCircle(c)`.
- Consumes: `Circles`, `circlesError` (Task 2); `compileFormula`, `STYLE_VARIABLES`, `FRAME_VARIABLES` (Task 1).

- [ ] **Step 1: Write failing tests**: `decodeSettings(DEFAULT_SETTINGS)` deep-equals it; `decodeSettings rejects invalid circles` (radii [3, 3] or lengths that differ or `"x"` → default circles, other fields kept); unknown `size` → default; `zoom` clamped to [0.5, 2]; offsets array padded/truncated to the circle count with `"0"`. Round trip: `decodeSettings({...DEFAULT_SETTINGS, ...queryToRaw("?" + encodeQuery(s).join("&"))})` equals `s` for an example with formulas containing `+`, `,` and `/`. Every entry of `EXAMPLES` decodes to valid circles and every formula compiles. `randomCircles` over 200 seeds: valid by `circlesError`. `addCircle` of [5, 3] / [0, 2] → [5, 3, 4] / [0, 2, 2]; `removeCircle` stops at 2 circles.
- [ ] **Step 2: Run `npm test`**: fails.
- [ ] **Step 3: Implement.** Write a first set of 12 examples (groups "Pictures" and "Animations"), to be tuned in Task 6.
- [ ] **Step 4: Run `npm test`**: passes.

### Task 5: Page and wiring

**Files:**
- Create: `collections/_pages/spyrotechnics.html`, `assets/ts/src/spyrotechnics.ts`

**Interfaces:**
- Consumes: everything above; `setupPanels`, `setupHelp`, `loadJSON`/`saveJSON`, `keepNumberChars`/`integerChars`, `replaceQuery`, `mathjax.ts` typesetting helpers.

- [ ] **Step 1: Page HTML and CSS**: toolbar row; `.sp-layout` grid (controls `minmax(19rem, 24rem)` left, canvas right, sticky top; stacked under 900 px with the canvas first); canvas panel with two stacked canvases (drawing and overlay) in a `.sp-panel` (pin + full screen); circles table; tracer offset row; Mode buttons (`aria-pressed`); Drawing speed slider; Show checkboxes; `<details>` Style, Animation, Canvas; error message spans under formula boxes (`role="status"`); help popup and `<template>`s for the variable and function lists; "How it works" prose with `\(…\)`/`$$` math and live equation containers; script tag `/assets/ts/out/spyrotechnics.js` (module).
- [ ] **Step 2: Entry script**: load settings (address over storage over defaults) → build circles table → compile formulas (show errors, keep last valid) → `Spiro` → animation loop with `requestAnimationFrame`: Trace mode draws `drawSpeed` steps per frame onto the drawing canvas; Animate mode clears (unless keep) and draws a whole curve per frame at `fps`; overlay redrawn every frame from the current time; canvas transform translate(centerX·w, centerY·h) · rotate(π/2 + 2π·rotation(frame)) · scale(zoom · min(w, h)/2 / maxRadius). Play/Pause, Restart, Randomize, Examples, +/−, Save PNG (composite both canvases on the background color, `toBlob`, download `spyrotechnics-<r>-<v>.png`), Record (MediaRecorder; hidden without it). Save settings and replace the address on every change (debounced 300 ms); typeset the equations after circle changes.
- [ ] **Step 3: Build and check**: `npm run build:ts` succeeds; `npx tsc --noEmit -p tsconfig.json` has no errors in the new files.

### Task 6: Browser check, examples, and the page text

**Files:**
- Modify: `assets/ts/src/spyrotechnics/settings.ts` (examples, default style), `collections/_pages/spyrotechnics.html` (text)

- [ ] **Step 1**: Build the site to the scratchpad (`bundle exec jekyll build --unpublished --destination <scratchpad>/site`), serve it, and drive headless Chrome over CDP: no exceptions on load; the canvas has non-background pixels after 2 s; each example loads and draws; Animate mode runs; Randomize, +/−, a bad formula (marked, drawing continues), Save PNG (blob created) work.
- [ ] **Step 2**: Screenshot every example; replace dull ones; pick the default.
- [ ] **Step 3**: Check against the Interactive Elements Style Guide checklist (layout holds still while dragging sliders; fixed decimals; help on settings).
- [ ] **Step 4**: `npm test` and `npm run typecheck:test` pass.
