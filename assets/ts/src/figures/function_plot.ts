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
//       - { at: [1, 0], tick: true, label: a }   # a tick mark on the horizontal axis instead of a dot, in black, labeled
//                                 # below it (unless `label_side`), such as a point a of the domain, so it isn't read
//                                 # as a point of the graph; the axis's number there gives way to it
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
// `select` lets the reader select a term of the sequence, with a slider for n above the plot or by pressing or dragging
// on the terms: a larger dot in another color, a guide from n on the horizontal axis, and the term's value beside it:
//
//   select:
//     n: 3                        # the index selected at first (default: the first term's)
//     curve: 0                    # the sequence, by number (default: the first with `discrete: true`)
//     color: 1                    # the color of the selected term, by number (default 1)
//     digits: 3                   # decimals of its value (default 3), with ≈ if the value is rounded
//     tex: '(-1)^{@ + 1}'         # (TeX, optional) the formula with @ for n: the calculation of the term, such as
//                                 # a_3 = (-1)^{3 + 1} = 1, goes below the slider
//
// `sliders` are numbers in the formulas that the reader sets with sliders, such as the constants of a family of
// functions. A point's `at` may then be formulas of them too, such as a point that follows the midpoint of a curve:
//
//   sliders:
//     - { name: L, tex: L, min: 0.5, max: 3, value: 1 }   # `name` (letters only) in the formulas; `tex` on the slider
//     - { name: c, tex: 'x_0', min: -3, max: 3, value: 0 } # (default: the name); `step` (default 0.1)
//   curves:
//     - { f: "L/(1 + exp(-k (x - c)))" }
//   points:
//     - { at: ["c", "L/2"] }
//
// A slider's `color` (by number) colors its name and value on the slider, the slider itself, and its name and value in
// `formula`. A point's `label` may color a name with `\plotcolor{n}{tex}`, such as a slider's name in its color.
// `formula` (TeX) is shown in a box over the plot's top-left corner, with `@name` replaced by the slider's value, such as
// 'f(x) = \dfrac{@L}{1 + e^{-@k (x - @c)}}'; "- @c" with a negative value becomes "+" and the value's size.
// `@{expr}` is the value of a formula of the sliders' numbers, such as @{sin(1/d)}.
// `controls_above: true` puts the sliders above the plot.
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
// `probe` is a value x of the variable that the reader drags along the horizontal axis, for a definition that holds for
// every x (its handle and value in black): a dot on the graph of each curve that it names, and a box that works out
// values at x, such as f(x), or says that f(x) is undefined there:
//
//   probe:
//     at: 1.5                     # where x starts
//     name: 'x_0'                 # (TeX) x's name, beside it on the axis with its value (default: the variable's name)
//     from: 0                     # (optional) the smallest and the largest x (default: the edges of the plot)
//     to: 10
//     values:                     # the box's lines, each a curve's value at x (with a dot on its
//       - { curve: 0, tex: 'T(x_0)' }   # graph) or a formula's value, such as the ratio of two curves; `suffix` (TeX)
//       - { f: "1/x", tex: '1/x_0' }    # goes after the number, such as '\leq \pi'
//       - { f: "x^2", tex: 'f(x)', on_graph: true }   # on_graph: a dot at (x, value) labeled "f(x) = 0.25" beside it,
//                                   # in the color of curve `color` (default 0), instead of a line in the box
//                                   # (above or below the plot, an arrowhead at its edge, with the label beside it;
//                                   # undefined, "f(x) = undefined" beside x's guide)
//     digits: 2                   # decimals (default 2); x moves in steps of `snap` (default: 10^-digits)
//     snap_to: [1]                # (optional) x values that x jumps to when dragged within 10 pixels of one, such as
//                                 # the point a of a discontinuity
//     hint: Drag <i>x</i>         # (HTML) the instruction shown until the reader drags x (default: "Drag" and the name)
//     overlay: true               # the box over the plot, in a corner that the graphs stay out of, instead of above it
//
// An @ in a value's `tex` is x's value, in parentheses when it is negative (unless the @ is already in parentheses),
// to show the value put into a formula: tex: '\sigma(@) = \frac{1}{1 + e^{-@}}' gives σ(1.00) = 1/(1 + e^(−1.00)) = 0.73.
//
// `choices` (see ../dictionary_figures.ts) draws one of several versions of the figure, chosen with buttons above the
// plot, such as a function of each kind that the page tells apart:
//
//   choice_label: "<i>f</i> is"
//   choices:
//     - { label: "Nondecreasing", curves: [{ f: "x + 1", to: -1 }, { f: "0", from: -1, same: true }] }
//     - { label: "Not monotonic", curves: [{ f: "x^2 - 1" }] }

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { addAnimation } from "./animation";
import { Fn, parseFormula, parseFormulaIn } from "./expression";
import { distanceToPolyline } from "./geometry";
import { addMathSlider } from "./kit";
import { seeded } from "./matched_filter";
import { Plot2D, canvasRect, equalRanges, stepFor } from "./plot2d";
import {
  KeyEntry, HoverTips, Widget, addButton, anchorsAround, controlsAbove, fixed, hoverKey, markKey, mathLabel, pointGap, showCalc, showInstruction, showKey, steadyFixedTex, texColor,
  texHTML, texNumber, showReadout,
} from "./widget";

interface CurveSpec {
  f: string; from?: number; to?: number; ends?: string; label?: string; label_at?: number;
  same?: boolean; color?: number; dash?: boolean; samples?: number; discrete?: boolean; key?: string; width?: number;
}
interface PointSpec { at: [number | string, number | string]; open?: boolean; tick?: boolean; color?: number; label?: string; label_side?: string; key?: string }
interface ChordSpec { curve?: number; at: [number, number]; names?: [string, string]; color?: number; lambda?: boolean }
interface SegmentSpec { from: [number, number]; to: [number, number]; color?: number; dash?: boolean; key?: string; width?: number }
/**
 * `tex` with each `@name` replaced by its value, wrapped (such as colored); "- @name" or "+ @name" with a negative value
 * flips the sign in front and drops the value's minus sign. Longer names are replaced first, so @kk isn't read as @k.
 */
export function substituteSliders(tex: string, values: { name: string; value: string; wrap?: (t: string) => string }[]): string {
  const sorted = [...values].sort((a, b) => b.name.length - a.name.length);
  for (const { name, value, wrap = (t: string) => t } of sorted) {
    const negative = value.startsWith("-");
    const size = negative ? value.slice(1) : value;
    tex = tex.replace(new RegExp(`([+-])(\\s*)@${name}(?![A-Za-z])`, "g"), (_m, sign: string, space: string) => `${negative ? (sign === "-" ? "+" : "-") : sign}${space}${wrap(negative ? size : value)}`);
    tex = tex.replace(new RegExp(`@${name}(?![A-Za-z])`, "g"), () => wrap(value));
  }
  return tex;
}

interface SelectSpec { n?: number; tex?: string; curve?: number; color?: number; digits?: number }
interface SliderSpec { name: string; tex?: string; min: number; max: number; value: number; step?: number; color?: number }
interface ProbeValue { curve?: number; f?: string; tex: string; suffix?: string; on_graph?: boolean; color?: number }
interface ProbeSpec { at: number; overlay?: boolean; name?: string; from?: number; to?: number; values?: ProbeValue[]; digits?: number; snap?: number; snap_to?: number[]; hint?: string }
interface SampleSpec {
  n?: number; curve?: number; names?: [string, string]; color?: number; point_color?: number; keys?: [string, string]; seed?: number;
}

// A neutral gray (number 6) is for guides, such as lines of symmetry, that should not compete with the shapes. Dark red
// (number 7) is only for the jumps of hybrid systems, with the flows in blue (number 0), and for the first of two objects
// that are combined (see the color style guide), so a curve is dark red only when its `color` asks for it. Violet
// (number 8), like dark red, is used only when asked for, such as for a third slider in place of pink. Black (number 9),
// also only when asked for, is for a fixed point of reference, such as the origin.
export const PLOT_COLORS = [
  OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen, OKABE_ITO.orange, OKABE_ITO.reddishPurple, OKABE_ITO.skyBlue, "#5f6368", DARK_RED,
  SUM_VIOLET, "#000000",
];
// The colors given to curves in order: those before dark red.
const AUTO_COLORS = 7;

/**
 * TeX with each `\plotcolor{n}{tex}` replaced by `tex` in plot color number n, such as a point's label
 * `(\plotcolor{8}{x_0}, \plotcolor{1}{L}/2)` with each name in its slider's color.
 */
export function plotColorTex(tex: string): string {
  return tex.replace(/\\plotcolor\{(\d+)\}\{([^{}]*)\}/g, (_, n: string, inner: string) => texColor(PLOT_COLORS[Number(n) % PLOT_COLORS.length], inner));
}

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

/** "= " and a term's value (TeX) with at most `digits` decimals, or "\\approx " and the value if that rounds it
 * (in scientific notation if it would round to 0, such as 1.9 × 10⁻⁹). */
export function termValueTex(y: number, digits: number): string {
  const rounded = Number(y.toFixed(digits)) + 0;
  const exact = Math.abs(y - rounded) <= 1e-12 * Math.abs(y);
  if (!exact && rounded === 0) {
    const [size, power] = y.toExponential(1).split("e");
    return `\\approx ${size} \\times 10^{${Number(power)}}`;
  }
  return `${exact ? "=" : "\\approx"} ${texNumber(exact ? String(rounded) : fixed(y, digits))}`;
}

/**
 * The calculation of the term with index n (TeX): its name, the formula `tex` with each @ replaced by n (wrapped, such
 * as colored), and its value, such as a_{3} = (-1)^{3 + 1} = 1. The formula alone if it is only n, which is the value.
 */
export function termCalculation(name: string, tex: string, n: number, value: string, wrap = (t: string) => t): string {
  const formula = tex.replace(/@/g, () => wrap(String(n)));
  return `\\displaystyle ${name} = ${formula}${tex.trim() === "@" ? "" : ` ${value}`}`;
}

/** The index in `ns` nearest x (the first, among indices equally near), or null if there are none. */
export function nearestIndex(ns: number[], x: number): number | null {
  return ns.length ? ns.reduce((best, n) => (Math.abs(n - x) < Math.abs(best - x) ? n : best)) : null;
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

/** The radii, in pixels, of the dots of a sequence's terms and of its selected term. */
const TERM_RADIUS = 6, SELECTED_RADIUS = 9;

/** The radius of a term's dot when neighboring terms are `spacing` pixels apart: smaller if the dots would run together. */
export const termRadius = (spacing: number): number => Math.max(2.5, Math.min(TERM_RADIUS, 0.4 * spacing));

/** The integers from a to b (at most 1000 of them). */
export function integersIn(a: number, b: number): number[] {
  const out: number[] = [];
  for (let n = Math.ceil(a); n <= b && out.length < 1000; n++) out.push(n);
  return out;
}

export const functionPlot: Widget = env => {
  const p = env.params;
  const v = String(p.var ?? "x");
  const vTex = String(p.var_tex ?? v);
  const yName = String(p.y_var ?? "y");
  const xAsked = (p.x as [number, number] | undefined) ?? [-3, 3];
  const specs = (p.curves as CurveSpec[] | undefined) ?? [];
  const points = (p.points as PointSpec[] | undefined) ?? [];
  const segments = (p.segments as SegmentSpec[] | undefined) ?? [];
  // The sliders' numbers, after x, in the values that every formula reads.
  const sliders = (p.sliders as SliderSpec[] | undefined) ?? [];
  const vars = [v, ...sliders.map(sl => sl.name)];
  const varValues = [0, ...sliders.map(sl => Number(sl.value))];
  const formula = (src: string): Fn => {
    const g = parseFormulaIn(src, vars);
    return x => { varValues[0] = x; return g(varValues); };
  };
  if (p.controls_above === true) controlsAbove(env);
  // A slider's value has as many decimals as its step (at least 1).
  const sliderDigits = (sl: SliderSpec) => Math.max(1, String(sl.step ?? 0.1).split(".")[1]?.length ?? 0);
  const sliderColor = (sl: SliderSpec, tex: string) => (sl.color === undefined ? tex : texColor(PLOT_COLORS[sl.color % PLOT_COLORS.length], tex));
  sliders.forEach((sl, i) => {
    addMathSlider(env, value => sliderColor(sl, `${sl.tex ?? sl.name} = ${fixed(value, sliderDigits(sl)).replace("−", "-")}`),
      {
        min: sl.min, max: sl.max, step: sl.step ?? 0.1, value: Number(sl.value),
        color: sl.color === undefined ? undefined : PLOT_COLORS[sl.color % PLOT_COLORS.length],
      }, value => { varValues[i + 1] = value; });
  });
  // A point's coordinates, which may be formulas of the sliders' numbers.
  const coordinate = (c: number | string): number => {
    if (typeof c === "number") return c;
    try { return formula(c)(0); } catch (e) { console.warn(`Function plot: ${(e as Error).message}`); return NaN; }
  };
  const pointAt = (pt: PointSpec): [number, number] => [coordinate(pt.at[0]), coordinate(pt.at[1])];
  // A tick on the axis is black unless it has a color; a dot is blue (number 0) unless it has one.
  const pointColor = (pt: PointSpec) => pt.tick && pt.color === undefined ? "#000" : PLOT_COLORS[(pt.color ?? 0) % PLOT_COLORS.length];
  const curves = specs.map(c => {
    try {
      return { spec: c, f: formula(c.f) };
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
    return PLOT_COLORS[next % AUTO_COLORS];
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
    ...points.map(pt => pointAt(pt)[1]),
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

  // The probe: x, which the reader drags along the horizontal axis (or anywhere along its guide up to the graphs).
  const probe = p.probe as ProbeSpec | undefined;
  const probeDigits = probe?.digits ?? 2;
  const probeSnap = probe?.snap ?? 10 ** -probeDigits;
  let probeX = Number(probe?.at ?? 0), probeDragged = false;
  // The probe's values: from a curve (with a dot on its graph) or from a formula.
  const probeValues = (probe?.values ?? []).map(pv => {
    let f: Fn = () => NaN;
    if (pv.curve !== undefined && curves[pv.curve]) f = curves[pv.curve].f;
    else if (pv.f !== undefined) {
      try { f = formula(pv.f); } catch (e) { console.warn(`Function plot: ${(e as Error).message}`); }
    }
    return { spec: pv, f };
  });
  // The guide's extent on the canvas in the last frame, from the axis to the farthest dot.
  let probeSpan: [number, number, number] | null = null;
  if (probe) {
    enableDrag<"probe">(env.canvas, {
      pick: (px, py) => probeSpan && Math.abs(px - probeSpan[0]) < 14 && py > probeSpan[1] - 14 && py < probeSpan[2] + 14 ? "probe" : null,
      move: (_, px, py) => {
        if (!plotNow) return;
        const [lo, hi] = probeRange(probe, plotNow.xRange);
        const near = Math.abs(plotNow.fromPx(px + PROBE_SNAP_PX, py)[0] - plotNow.fromPx(px, py)[0]);
        const x = snapProbe(plotNow.fromPx(px, py)[0], probe.snap_to ?? [], near);
        probeX = Math.round(Math.min(hi, Math.max(lo, x)) / probeSnap) * probeSnap + 0;
        probeDragged = true;
        env.redraw();
      },
    });
  }

  // The selected term of a sequence: its index n, set with a slider or by pressing or dragging on the terms.
  const select = p.select as SelectSpec | undefined;
  const selectCurve = select ? select.curve ?? specs.findIndex(c => c.discrete) : -1;
  const selectable = curves[selectCurve] ? integersIn(...domain(curves[selectCurve].spec, xAsked)) : [];
  const selectColor = PLOT_COLORS[(select?.color ?? 1) % PLOT_COLORS.length];
  let selected = nearestIndex(selectable, Number(select?.n ?? selectable[0]));
  if (selected !== null) {
    const { f } = curves[selectCurve];
    controlsAbove(env);
    const digits = select?.digits ?? 3;
    const calculation = document.createElement("div");
    calculation.className = "dict-figure__term";
    const calculate = (n: number) => {
      if (select?.tex) calculation.innerHTML = mathLabel(termCalculation(termName(yName, v, n), select.tex, n, termValueTex(f(n), digits), t => texColor(selectColor, t)));
    };
    const slider = addMathSlider(env, n => texColor(selectColor, `${vTex} = ${n}`),
      { min: selectable[0], max: selectable[selectable.length - 1], step: 1, value: selected, color: selectColor },
      n => { selected = n; calculate(n); });
    if (select?.tex) { env.controls.append(calculation); calculate(selected); }
    slider.parentElement!.classList.add("dict-figure__slider--wide");
    slider.setAttribute("aria-label", `Selected term: ${v}`);
    const selectAt = (px: number, py: number) => {
      const n = plotNow && nearestIndex(selectable, plotNow.fromPx(px, py)[0]);
      if (n === null || n === selected) return;
      // Through the slider, so that its label and its fill follow.
      slider.value = String(n);
      slider.dispatchEvent(new Event("input"));
    };
    enableDrag<"term">(env.canvas, {
      pick: (px, py) => plotNow && selectable.some(n => {
        const [x, y] = plotNow!.px(n, f(n));
        return Math.hypot(px - x, py - y) < 14;
      }) ? "term" : null,
      move: (_, px, py) => selectAt(px, py),
    });
    // A press alone selects a term too.
    env.canvas.addEventListener("pointerdown", e => {
      const r = env.canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      const n = plotNow && nearestIndex(selectable, plotNow.fromPx(px, py)[0]);
      if (!plotNow || n === null) return;
      const [x, y] = plotNow.px(n, f(n));
      if (Math.hypot(px - x, py - y) < 14) selectAt(px, py);
    });
  }

  return () => {
    const zoomed = zoom ? zoomRange(fullRange, at, Math.pow(factor, shown)) : fullRange;
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    if (typeof p.formula === "string") {
      // @{expr}: the value of a formula of the sliders' numbers, such as @{sin(1/d)}.
      const evaluated = p.formula.replace(/@\{([^}]*)\}/g, (_m, e: string) => fixed(coordinate(e)).replace("−", "-"));
      showCalc(env, [substituteSliders(evaluated, sliders.map((sl, i) => ({
        name: sl.name, value: fixed(varValues[i + 1], sliderDigits(sl)).replace("−", "-"), wrap: (t: string) => sliderColor(sl, t),
      })))], "top-left");
    }
    const rect = hasKey || probe ? canvasRect(s, 4, env.key, probe && !probe.overlay ? env.calc : null) : canvasRect(s);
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
      clearOf: [...(chord?.lambda && chordAt ? [chordAt.z - lambdaHalf, chordAt.z, chordAt.z + lambdaHalf] : []), ...(probe ? [probeX] : []), ...points.filter(pt => pt.tick).map(pt => pointAt(pt)[0])],
      // Values labeled on the graph move with x, so they keep clear of the tick labels.
      avoidTickLabels: selected !== null || probeValues.some(pv => pv.spec.on_graph),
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
      const width = spec.width ?? 2.25;
      faded(id, () => { for (const run of runs) plot.path(run, colors[i], id === hovered ? width + 1.75 : width, spec.dash ? [7, 5] : [], true); });
    };
    const drawSegment = (i: number) => {
      const sg = segments[i];
      const id = sg.key ? `segment-${i}` : undefined;
      if (id) drawn.set(id, [pxLine([sg.from, sg.to])]);
      const width = sg.width ?? 2.5;
      faded(id, () => plot.segment(sg.from, sg.to, PLOT_COLORS[(sg.color ?? 0) % PLOT_COLORS.length], id === hovered ? width + 2 : width, sg.dash ? [7, 5] : []));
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
    // The probe: the guide from x on the axis to the graphs, a dot on each graph, and x's handle on the axis.
    const drawProbe = (plot: Plot2D) => {
      // x's handle and value in black, apart from the graphs' colors.
      const x = probeX, color = "#000", axisY = Math.min(yRange[1], Math.max(yRange[0], 0));
      const ys = probeValues.filter(pv => pv.spec.curve !== undefined || pv.spec.on_graph)
        .map(pv => ({ y: pv.f(x), spec: pv.spec, color: pv.spec.curve !== undefined ? colors[pv.spec.curve] ?? PLOT_COLORS[0] : PLOT_COLORS[(pv.spec.color ?? 0) % PLOT_COLORS.length] }))
        // A value on the graph above or below the plot (near a vertical asymptote) is shown at the plot's edge.
        .filter(d => Number.isFinite(d.y) && (d.spec.on_graph || (d.y >= yRange[0] && d.y <= yRange[1])))
        .map(d => ({ ...d, shown: Math.min(yRange[1], Math.max(yRange[0], d.y)), off: d.y > yRange[1] ? 1 : d.y < yRange[0] ? -1 : 0 }));
      const [hx, hy] = plot.px(x, axisY);
      const far = ys.reduce((m, d) => (Math.abs(d.shown - axisY) > Math.abs(m - axisY) ? d.shown : m), axisY);
      plot.clipped(() => plot.segment([x, axisY], [x, far], "rgba(60, 64, 67, 0.55)", 1.25, [4, 4]));
      s.avoidSegment(hx, hy, hx, plot.px(x, far)[1]);
      for (const d of ys) {
        const [dx, dy] = plot.px(x, d.shown);
        // Off the plot: an arrowhead at the edge, pointing the way the value lies.
        if (d.off) plot.polygon([[x, d.shown], ...[-1, 1].map(k => plot.fromPx(dx + 6 * k, dy + 10 * d.off))], d.color);
        else plot.dot(x, d.y, 5, d.color);
        s.avoidSegment(dx - 5, dy, dx + 5, dy);
      }
      plot.dot(x, axisY, 6.5, color);
      const [, fy] = plot.px(x, far);
      probeSpan = [hx, Math.min(hy, fy), Math.max(hy, fy)];
      // x's name and value ("x = 1.50") on the side of the axis away from the graphs, by x itself, not in the box.
      const name = probe?.name ?? vTex, value = probeX.toFixed(probeDigits);
      const below = far >= axisY;
      plot.label({ text: `${name} = ${value.replace("-", "−")}`, tex: `${name} = ${value}` }, x, axisY, color,
        [[hx, hy, 0, below ? 1 : -1], [hx, hy, 0, below ? -1 : 1]], pointGap(s, 6.5));
      // The values labeled on the graph ("f(x) = 2.25"), drawn with the points' names, once the graphs are kept clear of.
      probeLabels = ys.filter(d => d.spec.on_graph).map(d => {
        const tex = `${substituteProbe(d.spec.tex, value, probeX < 0)} = ${fixed(d.y, probeDigits).replace("−", "-")}`;
        if (!d.off) return () => plot.pointLabel({ text: tex, tex }, x, d.y, d.color, 5);
        // At the edge, the label goes inside the plot, beside the arrowhead.
        const [dx, dy] = plot.px(x, d.shown);
        return () => plot.label({ text: tex, tex }, x, d.shown, d.color, [1, -1].map((k): [number, number, number, number] => [dx, dy + 10 * d.off, k, d.off]), pointGap(s, 6));
      });
      // A value on the graph that is undefined at x (such as f(a) at an asymptote) is said so beside x's guide: on its
      // right if there is room clear of the graphs (the highest such spot), else on its left.
      probeValues.filter(pv => pv.spec.on_graph && !Number.isFinite(pv.f(x))).forEach(pv => {
        const tex = `${substituteProbe(pv.spec.tex, value, probeX < 0)} = \\text{undefined}`;
        const top = plot.px(x, yRange[1])[1] + 12, bottom = hy - 24;
        const anchors = [1, -1].flatMap(k => Array.from({ length: 9 }, (_, i): [number, number, number, number] =>
          [hx, top + ((bottom - top) * i) / 8, k, 0]));
        probeLabels.push(() => plot.label({ text: tex.replace("\\text{undefined}", "undefined"), tex }, x, yRange[1],
          PLOT_COLORS[(pv.spec.color ?? 0) % PLOT_COLORS.length], anchors, pointGap(s, 3)));
      });
    };
    let probeLabels: (() => void)[] = [];
    plot.clipped(() => {
      curves.forEach((_, i) => { if (`curve-${i}` !== hovered) drawCurve(i); });
      segments.forEach((_, i) => { if (`segment-${i}` !== hovered) drawSegment(i); });
      if (hovered?.startsWith("curve-")) drawCurve(Number(hovered.slice(6)));
      if (hovered?.startsWith("segment-")) drawSegment(Number(hovered.slice(8)));
    });
    // The terms of sequences (with their values in tips), then dots at the ends of the curves and at single points,
    // over the curves.
    tips?.clear();
    const dotRadius = termRadius(plot.px(1, 0)[0] - plot.px(0, 0)[0]);
    curves.forEach(({ spec, f }, i) => {
      if (!spec.discrete) return;
      const [a, b] = domain(spec, xRange);
      for (const n of integersIn(a, b)) {
        const y = f(n);
        if (!Number.isFinite(y) || y < yRange[0] || y > yRange[1]) continue;
        plot.dot(n, y, dotRadius, colors[i]);
        tips?.add(...plot.px(n, y), texHTML(env, `${termName(yName, v, n)} = ${termText(y)}`));
      }
    });
    // The selected term, over the others, with a guide from its index on the horizontal axis. Its label, drawn with the
    // names of the points, keeps clear of the other terms.
    if (selected !== null) {
      const n = selected, y = curves[selectCurve].f(n);
      if (y >= yRange[0] && y <= yRange[1]) {
        const axisY = Math.min(yRange[1], Math.max(yRange[0], 0));
        plot.segment([n, axisY], [n, y], selectColor, 1.5, [4, 4]);
        s.avoidSegment(...plot.px(n, axisY), ...plot.px(n, y));
        for (const m of selectable) {
          const [mx, my] = plot.px(m, curves[selectCurve].f(m));
          if (m !== n && Number.isFinite(my)) s.avoidSegment(mx - dotRadius, my, mx + dotRadius, my);
        }
        plot.dot(n, y, SELECTED_RADIUS, selectColor);
        const tex = `${termName(yName, v, n)} ${termValueTex(y, select?.digits ?? 3)}`;
        probeLabels.push(() => plot.pointLabel({ text: tex, tex }, n, y, selectColor, SELECTED_RADIUS));
      }
    }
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
    for (const pt of points) {
      if (!pt.tick) { plot.dot(...pointAt(pt), 4.5, pointColor(pt), pt.open === true); continue; }
      const [px, py] = plot.px(...pointAt(pt));
      plot.segment(plot.fromPx(px, py - 6), plot.fromPx(px, py + 6), pointColor(pt), 2);
    }
    if (probe) drawProbe(plot);
    // The names of the points, after the graphs, keeping clear of them.
    if (points.some(pt => pt.label) || probeLabels.length) {
      curves.forEach(({ spec, f }) => {
        const [a, b] = domain(spec, xRange);
        for (const run of sampleRuns(f, a, b, 200, jump)) {
          const pts = run.map(([x, y]) => plot.px(x, y));
          pts.slice(1).forEach((q, i) => s.avoidSegment(...pts[i], ...q));
        }
      });
    }
    probeLabels.forEach(draw => draw());
    for (const pt of points) {
      if (pt.label) plot.pointLabel({ text: pt.label.replace(/\\plotcolor\{\d+\}\{([^{}]*)\}/g, "$1"), tex: plotColorTex(pt.label) }, ...pointAt(pt), pointColor(pt), pt.tick ? 6 : 4.5, pt.label_side ?? (pt.tick ? "s" : undefined));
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
        ...parts.map((pt): KeyEntry => ({ line: pt.dash ? "dashed" : "solid", color: pt.color, label: texHTML(env, pt.key), id: pt.id })),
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
    if (probe) {
      const name = probe.name ?? vTex, d = probeDigits;
      const [lo, hi] = probeRange(probe, xRange);
      // The values keep the width of the widest number in view (and grow past it only for a value off the plot). x's
      // own value is beside it on the axis.
      const wide = (u: number) => steadyFixedTex(u, Math.min(lo, yRange[0]), Math.max(hi, yRange[1]), d);
      showCalc(env, [
        ...probeValues.filter(({ spec }) => !spec.on_graph).map(({ spec, f }) => {
          const y = f(probeX);
          // In a formula, the number at its own width (padding would open gaps in the formula).
          const tex = substituteProbe(spec.tex, fixed(probeX, d).replace("−", "-"), probeX < 0);
          return Number.isFinite(y) ? `${tex} = ${wide(y)}${spec.suffix ? ` ${spec.suffix}` : ""}` : `${tex} \\text{ is undefined}`;
        }),
      ]);
      if (!probeDragged) {
        // In the bottom corner away from x.
        const right = probeX > (xRange[0] + xRange[1]) / 2;
        showInstruction(env, probe.hint ?? `Drag ${texHTML(env, name)}`, right ? "bottom-left" : "bottom-right");
        return;
      }
    }
    showReadout(env, "");
  };
};

/**
 * A probe value's TeX with each @ replaced by x's value (TeX), in parentheses when x is negative, unless the @ is
 * already between parentheses: \sigma(@) and e^{-@} become \sigma(-2.00) and e^{-(-2.00)}.
 */
export function substituteProbe(tex: string, value: string, negative: boolean): string {
  return tex.replace(/(\()?@(\))?/g, (_m, open?: string, close?: string) =>
    open && close ? `(${value})` : `${open ?? ""}${negative ? `(${value})` : value}${close ?? ""}`);
}

/** How close, in pixels, a dragged probe must come to one of its `snap_to` values to jump to it. */
const PROBE_SNAP_PX = 10;

/** x, or the nearest of the targets if it is within `near` of x. */
export function snapProbe(x: number, targets: number[], near: number): number {
  let best = x, bestDist = near;
  for (const t of targets) if (Math.abs(t - x) <= bestDist) { best = t; bestDist = Math.abs(t - x); }
  return best;
}

/** The values that a probe's x can take: its `from` and `to`, within the x-range shown. */
export function probeRange(probe: { from?: number; to?: number }, xRange: [number, number]): [number, number] {
  return [Math.max(xRange[0], probe.from ?? -Infinity), Math.min(xRange[1], probe.to ?? Infinity)];
}
