// ╭───────────────────────────────────────────────────────────────╮
// │            Plots of functions given by formulas                 │
// ╰───────────────────────────────────────────────────────────────╯
// The graphs of one or more functions of one variable, each given by a formula in the front matter
// (see ./expression.ts), with dots for endpoints and single values. For example, the step function:
//
//   params:
//     x: [-2, 2]                  # the x-range shown
//     y: [-0.5, 1.5]              # the y-range shown (default: fit to the graphs)
//     var: x                      # the variable's name in the formulas and on the axis (default x)
//     var_tex: \omega              # (optional) the variable's name (TeX) on the axis, when the formulas use a plain name
//     y_var: y                    # the name (TeX) on the vertical axis (default y)
//     curves:
//       - { f: "0", to: 0, ends: "  )", label: f }
//       - { f: "1", from: 0, ends: "[ ", same: true }
//     points:
//       - { at: [0, 1] }          # a filled dot; `open: true` for a hollow one; `label` (TeX) names it, centered
//                                 # on a side clear of the graphs, or on `label_side` ("n", "e", "s", "w", "ne", …);
//                                 # `key` (TeX, or words in \text{}) names it in the key, once for points with the same key
//     segments:
//       - { from: [0, -1], to: [0, 1], color: 1 }   # a segment, such as a vertical one; `dash: true` dashes it
//
// A curve is drawn from `from` to `to` (default: the edges of the plot). `ends` marks its ends: "["
// or "]" is a filled dot (the end is in the domain), "(" or ")" a hollow one, and a space nothing.
// Curves get the colors in order; `same: true` keeps the previous curve's color (for the pieces of
// one function), and `color` picks one by number. `label` (TeX) names the curve beside its graph,
// at `label_at` (default: near the right end of what is in view), and `dash: true` dashes it.
// `discrete: true` draws a sequence instead: a dot at each integer from `from` to `to`, such as
// `{ f: "1/n", from: 1, to: 12, discrete: true }` with `var: n`. The pointer over a term shows its value.
//
// `key` (TeX) on a curve or a segment names it in a key in a corner of the figure. Pointing at a part, in the plot or in
// the key, highlights it in both, such as the two parts of the topologist's sine curve.
//
// `equal: true` gives both axes the same scale (widening the shorter range), so that slopes and shapes are true, such
// as the line y = x at 45° and the graphs of a function and its inverse as mirror images across it. A figure `aspect`
// near the ratio of the ranges keeps the widening small.
//
// `zoom: { at: "sqrt(2)", factor: 10, steps: 6 }` adds buttons that stretch the y-axis by `factor` (default 10)
// about the height `at` (a number or a formula), up to `steps` times (default 6), to tell apart values too close
// to see apart, such as the terms of a sequence near its limit.
//
// `chord` draws the segment between two points of a curve's graph, which the reader drags along the graph:
//
//   chord:
//     curve: 0                    # the curve, by number (default 0)
//     at: [-1.5, 0.5]             # where the endpoints start (their x-coordinates)
//     names: ["a", "b"]           # (TeX) the endpoints are labeled (a, f(a)) and (b, f(b)), with the curve's `label` as f
//     color: 1                    # the segment's color, by number (default 1)
//     lambda: true                # (optional) a point sliding back and forth along the segment, as λ goes from 0 to 1
//                                 # and back, over the point of the graph below it; a box works out both heights
//
// With `lambda`, the endpoints are named x and y as in the definition of a convex function (λx + (1 − λ)y is at x
// when λ = 1), and the moving point's place on the horizontal axis is labeled λx + (1 − λ)y.
//
// `sample` draws a random sample of the variable, uniform on a curve's domain (from `from` to `to`) and recorded to
// hundredths, as dots on the horizontal axis, each with its point on the graph above it (a diamond in another color),
// such as values of a random variable X uniform on [−1, 1] and of Y = X². A button draws a new sample, and the pointer
// over a marker shows its value. With `keys`, the key names both kinds of marker.
//
//   sample:
//     n: 20                       # how many values (default 20)
//     curve: 0                    # the curve, by number (default 0)
//     names: ["X", "Y"]           # (TeX) the names in the tips, such as X = 0.42 and (X, Y) = (0.42, 0.1764)
//                                 # (default: the names on the axes)
//     color: 1                    # the color of the values on the axis, by number (default 1)
//     point_color: 4              # the color of their points on the graph, by number (default: black)
//     keys: ["X", "(X, Y)"]       # (TeX, optional) the key's names for the values on the axis and their points
//     seed: 1                     # the seed of the first sample (default 1), so that it is the same at every visit
//
// `choices` draws one of several versions of the figure, chosen with buttons above the plot, such as a function of each
// kind that the page tells apart. Each choice has a `label` (HTML) for its button and its own params (such as `curves`),
// which replace the figure's params of the same names. `choice_label` (HTML) goes before the buttons, and `choice`
// (a number, from 0) is the one shown first (default 0):
//
//   choice_label: "<i>f</i> is"
//   choices:
//     - { label: "Nondecreasing", curves: [{ f: "x + 1", to: -1 }, { f: "0", from: -1, same: true }] }
//     - { label: "Not monotonic", curves: [{ f: "x^2 - 1" }] }

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { Fn, parseFormula } from "./expression";
import { distanceToPolyline } from "./geometry";
import { seeded } from "./matched_filter";
import { Plot2D, canvasRect, equalRanges, stepFor } from "./plot2d";
import {
  FigureEnv, HoverTips, Widget, addButton, addChoices, anchorsAround, fixed, hoverKey, markKey, showCalc, showKey, steadyFixedTex, texColor, texHTML,
  texNumber, showReadout,
} from "./widget";

interface CurveSpec {
  f: string; from?: number; to?: number; ends?: string; label?: string; label_at?: number;
  same?: boolean; color?: number; dash?: boolean; samples?: number; discrete?: boolean; key?: string;
}
interface PointSpec { at: [number, number]; open?: boolean; color?: number; label?: string; label_side?: string; key?: string }
interface ChordSpec { curve?: number; at: [number, number]; names?: [string, string]; color?: number; lambda?: boolean }
interface SegmentSpec { from: [number, number]; to: [number, number]; color?: number; dash?: boolean; key?: string }
interface SampleSpec {
  n?: number; curve?: number; names?: [string, string]; color?: number; point_color?: number; keys?: [string, string]; seed?: number;
}

// A neutral gray (number 6) is for guides, such as lines of symmetry, that should not compete with the shapes. Dark red
// (number 7) is only for the jumps of hybrid systems, with the flows in blue (number 0), and for the first of two objects
// that are combined (see the color style guide), so a curve is dark red only when its `color` asks for it.
export const PLOT_COLORS = [
  OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen, OKABE_ITO.orange, OKABE_ITO.reddishPurple, OKABE_ITO.skyBlue, "#5f6368", DARK_RED,
];

/**
 * Samples f on [a, b] and splits the samples into runs that can be joined by lines: a run ends at a
 * value that isn't a finite number, or at a jump (such as at an asymptote) of more than `jump`.
 */
export function sampleRuns(f: Fn, a: number, b: number, n: number, jump: number): [number, number][][] {
  const runs: [number, number][][] = [];
  let run: [number, number][] = [];
  let prev: number | null = null;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y) || (prev !== null && Math.abs(y - prev) > jump)) {
      if (run.length > 1) runs.push(run);
      run = [];
    }
    if (Number.isFinite(y)) run.push([x, y]);
    prev = Number.isFinite(y) ? y : null;
  }
  if (run.length > 1) runs.push(run);
  return runs;
}

/** A y-range that shows the finite values, with a margin, and the x-axis if it is nearby. */
export function fitRange(values: number[]): [number, number] {
  const ys = values.filter(Number.isFinite).sort((p, q) => p - q);
  if (ys.length === 0) return [-1, 1];
  // Ignore the most extreme 1% at each end, so that a value near an asymptote doesn't flatten the rest.
  const cut = Math.floor(ys.length * 0.01);
  let lo = ys[cut], hi = ys[ys.length - 1 - cut];
  if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  const span = hi - lo;
  if (lo > 0 && lo < span * 0.6) lo = 0;
  if (hi < 0 && -hi < span * 0.6) hi = 0;
  const pad = 0.1 * (hi - lo);
  return [lo - pad, hi + pad];
}

/** The range [y0, y1] stretched by the factor `scale` about the height `at`, which keeps its place in the range. */
export function zoomRange([y0, y1]: [number, number], at: number, scale: number): [number, number] {
  return [at - (at - y0) / scale, at + (y1 - at) / scale];
}

/** A term of a sequence for a tip, with up to 10 significant digits (enough for 1.4142135, but not its rounding error). */
export const termText = (y: number) => texNumber(String(Number(y.toPrecision(10))));

/**
 * The TeX name of the term with index n, such as a_{3} for the name a_n with the variable n, or, for a name without
 * the variable as its subscript, the name with the index beside it, such as "y \text{ at } n = 3".
 */
export function termName(name: string, v: string, n: number): string {
  for (const sub of [`_${v}`, `_{${v}}`]) {
    if (name.endsWith(sub)) return `${name.slice(0, -sub.length)}_{${n}}`;
  }
  return `${name} \\text{ at } ${v} = ${n}`;
}

/** The id of the part (in `lines`, polylines on the canvas) within `radius` of the point, the nearest if several are. */
export function nearestPart(parts: { id: string; lines: [number, number][][] }[], at: [number, number], radius: number): string | null {
  let best: string | null = null, bestD = radius;
  for (const part of parts) {
    for (const line of part.lines) {
      const d = distanceToPolyline(at, line);
      if (d <= bestD) { bestD = d; best = part.id; }
    }
  }
  return best;
}

/**
 * The direction (a unit vector, in canvas pixels) in which to label a point of a graph: across the graph, whose
 * direction there is `tangent`, on the side away from `from` (such as the other end of a chord), so that the label
 * keeps clear of both. Straight up or down, if the tangent is not a direction.
 */
export function awayFromGraph(tangent: [number, number], from: [number, number]): [number, number] {
  const len = Math.hypot(...tangent);
  if (!(len > 0)) return [0, from[1] > 0 ? -1 : 1];
  let n: [number, number] = [-tangent[1] / len, tangent[0] / len];
  if (n[0] * from[0] + n[1] * from[1] > 0) n = [-n[0], -n[1]];
  return n;
}

/** λ at the time t (in seconds), going from 0 to 1 and back once every `period` seconds, slowing down at the ends. */
export const lambdaAt = (t: number, period: number) => (1 - Math.cos((2 * Math.PI * t) / period)) / 2;

/**
 * n values drawn uniformly from the hundredths in [a, b] (such as 0.42), with the random numbers in [0, 1) that `rand`
 * gives: a sample of a random variable uniform on [a, b], recorded to two decimals. None if [a, b] has no hundredths.
 */
export function uniformSample(rand: () => number, n: number, a: number, b: number): number[] {
  const lo = Math.ceil(a * 100 - 1e-9), hi = Math.floor(b * 100 + 1e-9);
  if (!(hi >= lo)) return [];
  return Array.from({ length: n }, () => (lo + Math.floor(rand() * (hi - lo + 1))) / 100);
}

/**
 * The TeX of the tips over a value x of a sample (on the horizontal axis) and over its point (x, y) on the graph, with
 * the exact values, such as (0.42, 0.1764) for y = x².
 */
export function sampleTipTex([xName, yName]: [string, string], x: number, y: number): [string, string] {
  const xText = termText(x), yText = termText(y);
  return [`${xName} = ${xText}`, `(${xName}, ${yName}) = (${xText}, ${yText})`];
}

/** The integers from a to b (at most 1000 of them). */
export function integersIn(a: number, b: number): number[] {
  const out: number[] = [];
  for (let n = Math.ceil(a); n <= b && out.length < 1000; n++) out.push(n);
  return out;
}

/** A version of a function plot, chosen with a button (see `choices` in the header). */
export interface ChoiceSpec { label: string; [param: string]: unknown }

/** The params of a choice: the figure's params, without the choices, and with the choice's own params in their place. */
export function choiceParams(params: Record<string, unknown>, choice: ChoiceSpec): Record<string, unknown> {
  const { choices: _c, choice_label: _l, choice: _i, ...base } = params;
  const { label: _label, ...own } = choice;
  return { ...base, ...own };
}

/** A function plot with `choices`: buttons above the plot, and the plot of the chosen version (each set up when first chosen). */
function choosePlot(env: FigureEnv, choices: ChoiceSpec[]): () => void {
  let chosen = Math.min(choices.length - 1, Math.max(0, Math.round(Number(env.params.choice ?? 0)) || 0));
  const frames = new Map<number, () => void>();
  addChoices(env, String(env.params.choice_label ?? ""), choices.map((c, i): [string, string] => [String(i), c.label]), String(chosen), v => { chosen = Number(v); });
  return () => {
    let frame = frames.get(chosen);
    if (!frame) {
      frame = functionPlot({ ...env, params: choiceParams(env.params, choices[chosen]) });
      frames.set(chosen, frame);
    }
    // A key or a box of calculations left by another choice goes away, unless this one shows its own.
    env.key.hidden = true;
    env.calc.hidden = true;
    frame();
  };
}

export const functionPlot: Widget = env => {
  if (Array.isArray(env.params.choices) && env.params.choices.length > 0) return choosePlot(env, env.params.choices as ChoiceSpec[]);
  const p = env.params;
  const v = String(p.var ?? "x");
  const vTex = String(p.var_tex ?? v);
  const yName = String(p.y_var ?? "y");
  const xAsked = (p.x as [number, number] | undefined) ?? [-3, 3];
  const specs = (p.curves as CurveSpec[] | undefined) ?? [];
  const points = (p.points as PointSpec[] | undefined) ?? [];
  const segments = (p.segments as SegmentSpec[] | undefined) ?? [];
  const curves = specs.map(c => {
    try {
      return { spec: c, f: parseFormula(c.f, v) };
    } catch (e) {
      console.warn(`Function plot: ${(e as Error).message}`);
      return { spec: c, f: (() => NaN) as Fn };
    }
  });
  // Each curve's color: the next color, the previous curve's (`same`), or the one asked for.
  let next = -1;
  const colors = curves.map(({ spec }) => {
    if (spec.color !== undefined) { next = spec.color; return PLOT_COLORS[spec.color % PLOT_COLORS.length]; }
    if (!spec.same || next < 0) next++;
    // Dark red, the last color, only when asked for.
    return PLOT_COLORS[next % (PLOT_COLORS.length - 1)];
  });
  // The part of a curve's domain within the x-range xr.
  const domain = (c: CurveSpec, xr: [number, number]): [number, number] =>
    [Math.max(xr[0], c.from ?? -Infinity), Math.min(xr[1], c.to ?? Infinity)];
  const fullRange = (p.y as [number, number] | undefined) ?? fitRange([
    ...curves.flatMap(({ spec, f }) => {
      const [a, b] = domain(spec, xAsked);
      if (spec.discrete) return integersIn(a, b).map(f);
      return Array.from({ length: 401 }, (_, i) => f(a + ((b - a) * i) / 400));
    }),
    ...points.map(pt => pt.at[1]),
  ]);

  // Zooming in on the y-axis: the number of times stretched by the zoom factor (`level`), and the level shown, which
  // moves to `level` gradually.
  const zoom = p.zoom as { at: number | string; factor?: number; steps?: number } | undefined;
  const factor = zoom?.factor ?? 10, steps = zoom?.steps ?? 6;
  let at = 0, level = 0, shown = 0;
  if (zoom) {
    try {
      at = typeof zoom.at === "number" ? zoom.at : parseFormula(String(zoom.at), v)(0);
    } catch (e) {
      console.warn(`Function plot: ${(e as Error).message}`);
    }
    const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from = 0, started = 0;
    const DURATION = 450;
    const zoomTo = (next: number) => {
      level = Math.max(0, Math.min(steps, next));
      zoomIn.disabled = level === steps;
      zoomOut.disabled = level === 0;
      if (reduce) { shown = level; env.redraw(); return; }
      from = shown;
      started = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - started) / DURATION);
        shown = from + (level - from) * t * t * (3 - 2 * t);
        env.redraw();
        if (t < 1) requestAnimationFrame(step);
      };
      step();
    };
    const zoomIn = addButton(env, `Zoom in ×${factor}`, () => zoomTo(level + 1));
    const zoomOut = addButton(env, "Zoom out", () => zoomTo(level - 1));
    zoomOut.disabled = true;
  }
  // The sample: values of the variable, uniform on a curve's domain, taken again (with the next seed) by a button.
  const sample = p.sample as SampleSpec | undefined;
  const sampleCurve = sample ? curves[sample.curve ?? 0] : undefined;
  let seed = sample?.seed ?? 1;
  const takeSample = () => sample && sampleCurve
    ? uniformSample(seeded(seed), Math.max(0, Math.min(1000, Math.round(sample.n ?? 20))), ...domain(sampleCurve.spec, xAsked))
    : [];
  let sampleXs = takeSample();
  if (sampleCurve) addButton(env, "New sample", () => { seed += 1; sampleXs = takeSample(); env.redraw(); });
  const tips = curves.some(c => c.spec.discrete) || sampleCurve ? new HoverTips(env) : null;

  // The parts named in the key (curves and segments with a `key`), where each was drawn on the canvas in the last
  // frame, and the one the reader points at, in the plot or in the key.
  const parts = [
    ...curves.flatMap(({ spec }, i) => (spec.key ? [{ id: `curve-${i}`, key: spec.key, color: colors[i], dash: spec.dash === true }] : [])),
    ...segments.flatMap((sg, i) => (sg.key ? [{ id: `segment-${i}`, key: sg.key, color: PLOT_COLORS[(sg.color ?? 0) % PLOT_COLORS.length], dash: sg.dash === true }] : [])),
  ];
  const sampleColors = sample
    ? [PLOT_COLORS[(sample.color ?? 1) % PLOT_COLORS.length], sample.point_color === undefined ? "#000" : PLOT_COLORS[sample.point_color % PLOT_COLORS.length]] as [string, string]
    : null;
  const sampleKeys = sampleCurve && sampleColors && sample?.keys
    ? [{ symbol: "●", color: sampleColors[0], tex: sample.keys[0] }, { symbol: "◆", color: sampleColors[1], tex: sample.keys[1] }]
    : [];
  // Points named in the key, once for each name (such as several zeros of a function under one name), in its color.
  const pointKeys = [...new Map(points.filter(pt => pt.key).map(pt => [pt.key!, {
    symbol: pt.open ? "○" : "●", color: PLOT_COLORS[(pt.color ?? 0) % PLOT_COLORS.length], tex: pt.key!,
  }])).values()];
  const hasKey = parts.length > 0 || sampleKeys.length > 0 || pointKeys.length > 0;
  const drawn = new Map<string, [number, number][][]>();
  let hovered: string | null = null;
  const hover = (id: string | null) => { if (id !== hovered) { hovered = id; env.redraw(); } };
  if (parts.length) {
    hoverKey(env, hover);
    const track = (e: PointerEvent) => {
      const r = env.canvas.getBoundingClientRect();
      hover(nearestPart(parts.map(pt => ({ id: pt.id, lines: drawn.get(pt.id) ?? [] })), [e.clientX - r.left, e.clientY - r.top], 8));
    };
    env.canvas.addEventListener("pointermove", track);
    env.canvas.addEventListener("pointerdown", track);
    env.canvas.addEventListener("pointerleave", () => hover(null));
  }

  // The chord: its endpoints, which the reader drags along the graph, and, with `lambda`, the time of the animation.
  const chord = p.chord as ChordSpec | undefined;
  const chordCurve = chord ? curves[chord.curve ?? 0] : undefined;
  const ends = chord ? [...chord.at] : [];
  let plotNow: Plot2D | null = null, time = 0;
  if (chord && chordCurve) {
    const { f } = chordCurve;
    enableDrag<number>(env.canvas, {
      pick: (px, py) => {
        if (!plotNow) return null;
        let best: number | null = null, bestD = 16;
        ends.forEach((x, i) => {
          const [ex, ey] = plotNow!.px(x, f(x));
          const d = Math.hypot(px - ex, py - ey);
          if (d < bestD) { bestD = d; best = i; }
        });
        return best;
      },
      move: (i, px, py) => {
        if (!plotNow) return;
        const [x0, x1] = domain(chordCurve.spec, plotNow.xRange), [y0, y1] = plotNow.yRange;
        const margin = (plotNow.xRange[1] - plotNow.xRange[0]) / 80;
        const x = Math.min(x1 - margin, Math.max(x0 + margin, plotNow.fromPx(px, py)[0]));
        // The endpoint stays in view.
        const y = f(x);
        if (!Number.isFinite(y) || y < y0 || y > y1 - 0.03 * (y1 - y0)) return;
        ends[i] = x;
        env.redraw();
      },
    });
    if (chord.lambda) addAnimation(env, dt => { time += dt; });
  }

  return () => {
    const zoomed = zoom ? zoomRange(fullRange, at, Math.pow(factor, shown)) : fullRange;
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = hasKey ? canvasRect(s, 4, env.key) : canvasRect(s);
    // The ranges shown: as asked for, or wider for equal scales.
    const [xRange, yRange] = p.equal === true ? equalRanges(xAsked, zoomed, rect.w, rect.h) : [xAsked, zoomed];
    const plot = new Plot2D(s, chord?.lambda ? canvasRect(s, 4, env.key, env.calc) : rect, xRange, yRange);
    plotNow = plot;
    const lambda = lambdaAt(time, 8);
    // Half the width of the moving point's label on the horizontal axis, in the units of the axis.
    const lambdaHalf = (s.px(16) * 4.5) * (xRange[1] - xRange[0]) / plot.rect.w;
    const chordAt = chord && chordCurve ? (() => {
      const [a, b] = ends, f = chordCurve.f;
      const z = lambda * a + (1 - lambda) * b;
      return { a, b, fa: f(a), fb: f(b), z, fz: f(z), cz: lambda * f(a) + (1 - lambda) * f(b) };
    })() : null;
    // With equal scales, the same grid step on both axes, so that the grid is of squares.
    const step = p.equal === true ? stepFor(Math.max(xRange[1] - xRange[0], yRange[1] - yRange[0])) : undefined;
    plot.axes({
      names: [{ text: v, tex: vTex }, { text: yName, tex: yName }], xStep: step, yStep: step,
      clearOf: chord?.lambda && chordAt ? [chordAt.z - lambdaHalf, chordAt.z, chordAt.z + lambdaHalf] : [],
    });
    const jump = 2 * (yRange[1] - yRange[0]);
    // While a part of the key is pointed at, the other parts are faded, and it is drawn wider, over them.
    const ctx = plot.ctx;
    const faded = (id: string | undefined, draw: () => void) => {
      ctx.save();
      if (hovered && id !== hovered) ctx.globalAlpha = 0.3;
      draw();
      ctx.restore();
    };
    const pxLine = (line: [number, number][]) => line.map(([x, y]) => plot.px(x, y));
    drawn.clear();
    const drawCurve = (i: number) => {
      const { spec, f } = curves[i];
      const [a, b] = domain(spec, xRange);
      if (!(b > a) || spec.discrete) return;
      const id = spec.key ? `curve-${i}` : undefined;
      const runs = sampleRuns(f, a, b, spec.samples ?? 1500, jump);
      if (id) drawn.set(id, runs.map(pxLine));
      faded(id, () => { for (const run of runs) plot.path(run, colors[i], id === hovered ? 4 : 2.25, spec.dash ? [7, 5] : [], true); });
    };
    const drawSegment = (i: number) => {
      const sg = segments[i];
      const id = sg.key ? `segment-${i}` : undefined;
      if (id) drawn.set(id, [pxLine([sg.from, sg.to])]);
      faded(id, () => plot.segment(sg.from, sg.to, PLOT_COLORS[(sg.color ?? 0) % PLOT_COLORS.length], id === hovered ? 4.5 : 2.5, sg.dash ? [7, 5] : []));
    };
    const chordColor = PLOT_COLORS[(chord?.color ?? 1) % PLOT_COLORS.length], lambdaColor = PLOT_COLORS[2];
    const fName = chordCurve?.spec.label ?? "f";
    const names = chord?.names ?? (chord?.lambda ? ["\\vect{x}", "\\vect{y}"] : ["a", "b"]);
    const combo = `\\lambda ${names[0]} + (1 - \\lambda) ${names[1]}`;
    const drawChord = (c: ChordSpec, at: NonNullable<typeof chordAt>, curveColor: string) => {
      const f = curves[c.curve ?? 0].f;
      if (c.lambda) {
        // The moving point: its place on the horizontal axis, and the points of the graph and of the chord above it.
        plot.segment([at.z, 0], [at.z, at.cz], lambdaColor, 1.25, [4, 3]);
        plot.dot(at.z, 0, 4.5, lambdaColor);
        const [zx, zy] = plot.px(at.z, 0);
        plot.label({ text: "λx + (1 − λ)y", tex: combo }, at.z, 0, lambdaColor, at.cz >= 0 ? [[zx, zy, 0, 1], [zx, zy, 0, -1]] : [[zx, zy, 0, -1], [zx, zy, 0, 1]], 7);
      }
      plot.clipped(() => plot.segment([at.a, at.fa], [at.b, at.fb], chordColor, 2.5));
      if (c.lambda) {
        plot.dot(at.z, at.fz, 4.5, curveColor);
        plot.dot(at.z, at.cz, 4.5, chordColor);
      }
      // The labels keep clear of the graph, the chord, the axes, and the numbers along the horizontal axis.
      const [left, top] = plot.px(xRange[0], yRange[1]), [right, bottom] = plot.px(xRange[1], yRange[0]);
      const [ax, ay] = plot.px(0, 0);
      const avoid = (pts: [number, number][]) => pts.slice(1).forEach((q, i) => s.avoidSegment(...pts[i], ...q));
      for (const run of sampleRuns(f, xRange[0], xRange[1], 200, jump)) avoid(run.map(([x, y]) => plot.px(x, y)));
      avoid([plot.px(at.a, at.fa), plot.px(at.b, at.fb)]);
      if (ay >= top && ay <= bottom) { avoid([[left, ay], [right, ay]]); avoid([[left, ay + s.px(12)], [right, ay + s.px(12)]]); }
      if (ax >= left && ax <= right) avoid([[ax, top], [ax, bottom]]);
      // The endpoints, each labeled across the graph on the side away from the other endpoint (or wherever is clearest).
      ([[at.a, at.fa, at.b, at.fb, names[0]], [at.b, at.fb, at.a, at.fa, names[1]]] as [number, number, number, number, string][])
        .forEach(([x, y, ox, oy, name]) => {
          plot.dot(x, y, 6, chordColor);
          const [px, py] = plot.px(x, y), h = (xRange[1] - xRange[0]) / 1000;
          const [qx, qy] = plot.px(x + h, f(x + h)), [rx, ry] = plot.px(x - h, f(x - h)), [ox2, oy2] = plot.px(ox, oy);
          const [ux, uy] = awayFromGraph([qx - rx, qy - ry], [ox2 - px, oy2 - py]);
          const tex = `(${name}, ${fName}(${name}))`;
          plot.label({ text: tex, tex }, x, y, chordColor, [[px, py, ux, uy], [px, py, -ux, -uy], ...anchorsAround(px, py)], 7);
        });
    };
    plot.clipped(() => {
      curves.forEach((_, i) => { if (`curve-${i}` !== hovered) drawCurve(i); });
      segments.forEach((_, i) => { if (`segment-${i}` !== hovered) drawSegment(i); });
      if (hovered?.startsWith("curve-")) drawCurve(Number(hovered.slice(6)));
      if (hovered?.startsWith("segment-")) drawSegment(Number(hovered.slice(8)));
    });
    // The terms of sequences (with their values in tips), then dots at the ends of the curves and at single points,
    // over the curves.
    tips?.clear();
    curves.forEach(({ spec, f }, i) => {
      if (!spec.discrete) return;
      const [a, b] = domain(spec, xRange);
      for (const n of integersIn(a, b)) {
        const y = f(n);
        if (!Number.isFinite(y) || y < yRange[0] || y > yRange[1]) continue;
        plot.dot(n, y, 4, colors[i]);
        tips?.add(...plot.px(n, y), texHTML(env, `${termName(yName, v, n)} = ${termText(y)}`));
      }
    });
    curves.forEach(({ spec, f }, i) => {
      const ends = spec.ends ?? "";
      const at = [[spec.from, ends[0]], [spec.to, ends[ends.length - 1]]] as [number | undefined, string | undefined][];
      for (const [x, mark] of at) {
        if (x === undefined || !mark || mark === " " || x < xRange[0] || x > xRange[1]) continue;
        const y = f(x);
        if (Number.isFinite(y)) plot.dot(x, y, 4.5, colors[i], mark === "(" || mark === ")");
      }
    });
    // The sample, over the ends of the curves: each value on the horizontal axis and its point on the graph, with their
    // values in tips. Labels keep clear of the dots.
    if (sample && sampleCurve && sampleColors) {
      const r = 4;
      const names = sample.names ?? [vTex, yName];
      const axisY = Math.min(yRange[1], Math.max(yRange[0], 0));
      const sampleDot = (x: number, y: number, tex: string, onAxis: boolean) => {
        if (x < xRange[0] || x > xRange[1] || y < yRange[0] || y > yRange[1]) return;
        if (onAxis) plot.dot(x, y, r, sampleColors[0]);
        else plot.diamond(x, y, r + 1.5, sampleColors[1]);
        const [px, py] = plot.px(x, y);
        s.avoidSegment(px - r, py, px + r, py);
        s.avoidSegment(px, py - r, px, py + r);
        tips?.add(px, py, texHTML(env, tex));
      };
      for (const x of sampleXs) {
        const y = sampleCurve.f(x);
        const [axisTip, pointTip] = sampleTipTex(names, x, y);
        sampleDot(x, axisY, axisTip, true);
        if (Number.isFinite(y)) sampleDot(x, y, pointTip, false);
      }
    }
    tips?.update();
    if (chord && chordCurve && chordAt) drawChord(chord, chordAt, colors[chord.curve ?? 0]);
    for (const pt of points) plot.dot(pt.at[0], pt.at[1], 4.5, PLOT_COLORS[(pt.color ?? 0) % PLOT_COLORS.length], pt.open === true);
    // The names of the points, after the graphs, keeping clear of them.
    if (points.some(pt => pt.label)) {
      curves.forEach(({ spec, f }) => {
        const [a, b] = domain(spec, xRange);
        for (const run of sampleRuns(f, a, b, 200, jump)) {
          const pts = run.map(([x, y]) => plot.px(x, y));
          pts.slice(1).forEach((q, i) => s.avoidSegment(...pts[i], ...q));
        }
      });
    }
    for (const pt of points) {
      if (pt.label) plot.pointLabel({ text: pt.label, tex: pt.label }, pt.at[0], pt.at[1], PLOT_COLORS[(pt.color ?? 0) % PLOT_COLORS.length], 4.5, pt.label_side);
    }
    // The names of the curves, beside their graphs.
    curves.forEach(({ spec, f }, i) => {
      if (!spec.label) return;
      const [a, b] = domain(spec, xRange);
      let x = spec.label_at;
      if (x === undefined) {
        // The rightmost place, in the right part of the curve's domain, where the graph is in view.
        for (let t = 0.9; t >= 0.1; t -= 0.05) {
          const cand = spec.discrete ? Math.round(a + t * (b - a)) : a + t * (b - a), y = f(cand);
          if (Number.isFinite(y) && y > yRange[0] + 0.08 * (yRange[1] - yRange[0]) && y < yRange[1] - 0.08 * (yRange[1] - yRange[0])) { x = cand; break; }
        }
      }
      if (x === undefined || !Number.isFinite(f(x))) return;
      const [px, py] = plot.px(x, f(x));
      const dirs: [number, number, number, number][] = [[px, py, -0.6, -0.8], [px, py, 0.6, 0.8], [px, py, 0.6, -0.8], [px, py, -0.6, 0.8]];
      plot.label({ text: spec.label, tex: spec.label }, x, f(x), colors[i], dirs, 6);
    });
    if (hasKey) {
      showKey(env, [
        ...parts.map(pt => ({ symbol: pt.dash ? "╍" : "━", color: pt.color, label: texHTML(env, pt.key), id: pt.id })),
        ...sampleKeys.map(k => ({ symbol: k.symbol, color: k.color, label: texHTML(env, k.tex) })),
        ...pointKeys.map(k => ({ symbol: k.symbol, color: k.color, label: texHTML(env, k.tex) })),
      ]);
      markKey(env, hovered);
    }
    s.finish();
    if (chord?.lambda && chordAt) {
      const lo = yRange[0], hi = yRange[1], applied = `${fName}(${combo})`;
      showCalc(env, [
        `${texColor(lambdaColor, "\\lambda")} = ${texNumber(fixed(lambda))}`,
        `${texColor(colors[chord.curve ?? 0], applied)} = ${steadyFixedTex(chordAt.fz, lo, hi)}`,
        `${texColor(chordColor, `\\lambda ${fName}(${names[0]}) + (1 - \\lambda) ${fName}(${names[1]})`)} = ${steadyFixedTex(chordAt.cz, lo, hi)}`,
      ]);
    }
    showReadout(env, "");
  };
};
