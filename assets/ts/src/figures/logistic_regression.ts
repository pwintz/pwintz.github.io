// ╭───────────────────────────────────────────────────────────────╮
// │   Outcomes 0 and 1 and the logistic curve fitted to them        │
// ╰───────────────────────────────────────────────────────────────╯
// The companion of `regression` (the least squares line): the reader drags data points (xᵢ, yᵢ) whose outcomes yᵢ are
// 0 or 1 (left and right along their row, or up and down to the other row), and the figure draws the logistic curve
// p(x) = σ(a + b x) = 1 / (1 + e^(−(a + b x))) that makes the observed outcomes most probable (the maximum likelihood fit,
// by Newton's method). A box gives the fitted numbers and the probability (with the β notation, the likelihood) of the
// observed outcomes, in the words of the definition, with no other notation or method (such as a product, a
// log-likelihood, or residuals).
//
// When the 0s and the 1s are separated (every x with outcome 0 is at most every x with outcome 1, or the other way), no
// numbers maximize the likelihood: a steeper curve always does better. When all outcomes are the same, shifting the curve
// toward that outcome always does better. Then the figure draws the step (or the level line) that the curves approach,
// dashed, and the box says so.
//
// Params (all optional):
//   points:    the points at the start, each [x, y] with y = 0 or 1 (default 8 points that overlap).
//   notation:  ab (default), for p(x) = 1 / (1 + e^(−(a + b x))) and the probability of the observed outcomes, or beta,
//              for p(x) = σ(β₀ + β₁ x) and the likelihood of the observed outcomes.
//   threshold: true to draw the line p = 1/2 and the x where the curve crosses it, at which the predictions change
//              from 0 to 1 (default false).
//
// Two sliders below the plot move the numbers away from the best fit, so the reader sees the probability drop. They act
// like rubber bands: released, they spring back to the best fit.

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { INK, addMathSlider, clamp, nearestKey, readoutBand } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, controlsBelow, fixed, showCalc, showInstruction, smallSciTex, steadyTex } from "./widget";

const POINT = OKABE_ITO.blue, CURVE = INK, GUIDE = "rgba(95, 99, 104, 0.7)";

/** The logistic function σ(z) = 1 / (1 + e^(−z)), computed without overflow. */
export const sigmoid = (z: number) => (z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z)));

/** The log-likelihood Σ [yᵢ ln p(xᵢ) + (1 − yᵢ) ln(1 − p(xᵢ))] of the outcomes for p(x) = σ(a + b x). */
export function logLikelihood(points: [number, number][], a: number, b: number): number {
  // ln σ(z) = −ln(1 + e^(−z)) and ln(1 − σ(z)) = −ln(1 + e^z), each computed without overflow.
  const softplus = (z: number) => (z > 30 ? z : Math.log1p(Math.exp(z)));
  return points.reduce((s, [x, y]) => s - (y === 1 ? softplus(-(a + b * x)) : softplus(a + b * x)), 0);
}

/**
 * The separation of the outcomes, if they have no maximum likelihood fit: "one" when all outcomes are the same, or
 * the x at the middle of the gap between the 0s and the 1s, and whether the 1s are on the right. Null when the 0s and
 * the 1s overlap, so that the fit exists.
 */
export function separation(points: [number, number][]): { kind: "one"; y: number } | { kind: "split"; at: number; onesRight: boolean } | null {
  const zeros = points.filter(p => p[1] === 0).map(p => p[0]), ones = points.filter(p => p[1] === 1).map(p => p[0]);
  if (zeros.length === 0 || ones.length === 0) return { kind: "one", y: zeros.length === 0 ? 1 : 0 };
  // All at one x: a maximizer exists (any curve with p at that x equal to the fraction of 1s).
  if (points.every(p => p[0] === points[0][0])) return null;
  const [max0, min0, max1, min1] = [Math.max(...zeros), Math.min(...zeros), Math.max(...ones), Math.min(...ones)];
  if (max0 <= min1) return { kind: "split", at: (max0 + min1) / 2, onesRight: true };
  if (max1 <= min0) return { kind: "split", at: (max1 + min0) / 2, onesRight: false };
  return null;
}

/**
 * The maximum likelihood fit p(x) = σ(a + b x) to outcomes that overlap, by Newton's method (with the step halved
 * whenever it would lower the likelihood). Null when the outcomes are separated, since then no fit exists.
 */
export function logisticFit(points: [number, number][]): { a: number; b: number } | null {
  if (separation(points)) return null;
  // All at one x: the flat curve at the fraction of 1s (one of many maximizers, which differ only away from that x).
  if (points.every(p => p[0] === points[0][0])) {
    const frac = points.filter(p => p[1] === 1).length / points.length;
    return { a: Math.log(frac / (1 - frac)), b: 0 };
  }
  let a = 0, b = 0, ll = logLikelihood(points, a, b);
  for (let it = 0; it < 100; it++) {
    // The gradient g and the negative Hessian H of the log-likelihood.
    let g0 = 0, g1 = 0, h00 = 0, h01 = 0, h11 = 0;
    for (const [x, y] of points) {
      const p = sigmoid(a + b * x), w = p * (1 - p);
      g0 += y - p; g1 += (y - p) * x;
      h00 += w; h01 += w * x; h11 += w * x * x;
    }
    const det = h00 * h11 - h01 * h01;
    if (!(Math.abs(det) > 1e-14)) break;
    let da = (h11 * g0 - h01 * g1) / det, db = (h00 * g1 - h01 * g0) / det, step = 1;
    let next = logLikelihood(points, a + da, b + db);
    while (next < ll - 1e-12 && step > 1e-6) {
      step /= 2;
      next = logLikelihood(points, a + step * da, b + step * db);
    }
    da *= step; db *= step;
    a += da; b += db; ll = next;
    if (Math.abs(da) + Math.abs(db) < 1e-10) break;
  }
  return { a, b };
}

export type LogisticNotation = "ab" | "beta";

const d2 = (v: number) => fixed(v).replace("−", "-");

/** A probability with two significant digits, in scientific notation when it is below 0.001. */
export const probabilityTex = (v: number) => (v >= 0.001 ? Number(v.toPrecision(2)).toString() : smallSciTex(v, 2) ?? "0");

/**
 * The two short lines of TeX for the box: the curve's numbers and how probable the outcomes are (with the best value
 * beside it while `shift` moves the curve away from the best fit), or why no curve fits best.
 */
export function logisticLines(points: [number, number][], notation: LogisticNotation, shift: { a: number; b: number } = { a: 0, b: 0 }): string[] {
  const fit = logisticFit(points), sep = separation(points);
  const beta = notation === "beta";
  const [A, B] = beta ? ["\\beta_0", "\\beta_1"] : ["a", "b"];
  // Only the words and the notation of the definition's level: "probability" (high school) or "likelihood"
  // (undergraduate).
  if (!fit) {
    return sep?.kind === "one"
      ? [`\\text{All outcomes ${sep.y}: no best } ${A}, ${B}`, `\\text{(curves closer to ${sep.y} do better)}`]
      : [`\\text{Separated: no best } ${A}, ${B}`, "\\text{(steeper curves do better)}"];
  }
  const num = (v: number) => steadyTex(d2(v), "-88.88");
  const prob = (a: number, b: number) => probabilityTex(Math.exp(logLikelihood(points, a, b)));
  const moved = shift.a !== 0 || shift.b !== 0;
  const best = moved ? ` \\ (\\text{best: } ${prob(fit.a, fit.b)})` : " \\ (\\text{best})";
  return [`${A} = ${num(fit.a + shift.a)}, \\ ${B} = ${num(fit.b + shift.b)}`,
    `\\text{${beta ? "likelihood" : "probability"}} = ${prob(fit.a + shift.a, fit.b + shift.b)}${best}`];
}

/**
 * A rubber band's pull back toward 0: the offset `v` after `dt` seconds, shrinking by a factor of e every 0.1 s, and
 * exactly 0 once it is below 0.2% of `size` (the slider's range), too small to see.
 */
export function relax(v: number, dt: number, size: number): number {
  const next = v * Math.exp(-dt / 0.1);
  return Math.abs(next) < size * 0.002 ? 0 : next;
}

const DEFAULT_POINTS: [number, number][] = [[0.5, 0], [1.25, 0], [2, 0], [2.5, 1], [3, 0], [3.75, 1], [4.5, 1], [5.25, 1]];
const XR: [number, number] = [-0.3, 6.3], YR: [number, number] = [-0.18, 1.18];
const DOT = 6;

export const logisticRegression: Widget = env => {
  const p = env.params;
  const notation: LogisticNotation = p.notation === "beta" ? "beta" : "ab";
  const start = Array.isArray(p.points) ? (p.points as number[][]).map(q => [Number(q[0]), Number(q[1]) >= 0.5 ? 1 : 0] as [number, number]) : DEFAULT_POINTS;
  const pts = start.map(q => [...q] as [number, number]);
  let plot: Plot2D | null = null;
  enableDrag<number>(env.canvas, {
    pick: (px, py) => (plot ? nearestKey(pts.map((q, i) => ({ key: i, at: plot!.px(...q) })), px, py, 16) : null),
    move: (i, px, py) => {
      if (!plot) return;
      const [x, y] = plot.fromPx(px, py);
      const next: [number, number] = [clamp(Math.round(x * 4) / 4, 0, 6), y >= 0.5 ? 1 : 0];
      if (next[0] === pts[i][0] && next[1] === pts[i][1]) return;
      pts[i] = next;
      env.redraw();
    },
  });
  const hint = notation === "beta" ? "Drag the points. (One feature: β = β<sub>1</sub>.)" : "Drag the points.";

  // Sliders below the plot that move the curve away from the best fit, and spring back when released.
  controlsBelow(env);
  const [A, B] = notation === "beta" ? ["\\beta_0", "\\beta_1"] : ["a", "b"];
  const RANGE = { a: 4, b: 1.5 };
  const shift = { a: 0, b: 0 };
  const reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let held: "a" | "b" | null = null, frame = 0, last = 0, keyTimer = 0;
  const springBack = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    for (const k of ["a", "b"] as const) {
      if (held !== k) shift[k] = reduceMotion ? 0 : relax(shift[k], dt, 2 * RANGE[k]);
      sliders[k].value = String(shift[k]);
    }
    env.redraw();
    const moving = (["a", "b"] as const).some(k => held !== k && shift[k] !== 0);
    frame = moving ? requestAnimationFrame(springBack) : 0;
    if (!moving) last = 0;
  };
  const release = () => {
    held = null;
    if (!frame) frame = requestAnimationFrame(springBack);
  };
  const band = (k: "a" | "b", sym: string) => {
    const slider = addMathSlider(env, () => `\\text{Move } ${sym}`, { min: -RANGE[k], max: RANGE[k], step: RANGE[k] / 100, value: 0 }, v => { shift[k] = v; });
    slider.addEventListener("pointerdown", () => { held = k; });
    slider.addEventListener("pointerup", release);
    slider.addEventListener("pointercancel", release);
    slider.addEventListener("blur", release);
    // With the keyboard, the curve springs back shortly after the last key press.
    slider.addEventListener("keydown", () => { held = k; clearTimeout(keyTimer); keyTimer = window.setTimeout(release, 700); });
    return slider;
  };
  const sliders = { a: band("a", A), b: band("b", B) };

  return () => {
    const s = env.scene;
    const fit = logisticFit(pts), sep = separation(pts);
    // With no best fit, there is nothing to move away from.
    sliders.a.disabled = sliders.b.disabled = !fit;
    if (!fit) shift.a = shift.b = 0;
    showCalc(env, logisticLines(pts, notation, shift), "top-left");
    showInstruction(env, hint, "bottom-left");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    rect.h -= readoutBand(env, [hint]);
    // A margin on the left for the rows' values and what they mean ("1 (yes)"), clear of the plot's lines.
    const rowFont = `${s.px(12)}px system-ui, sans-serif`;
    s.ctx.font = s.font(rowFont);
    const margin = s.ctx.measureText("1 (yes)").width + 10;
    rect.x += margin; rect.w -= margin;
    const pl = (plot = new Plot2D(s, rect, XR, YR));
    pl.axes({ xStep: 1, yStep: 0.5, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], yTickLabels: false });
    // The rows' values, with what they mean, left of the y-axis.
    s.ctx.textBaseline = "middle";
    for (const [y, words] of [[1, "1 (yes)"], [0.5, "0.5"], [0, "0 (no)"]] as [number, string][]) {
      s.haloText(words, rect.x - 6, pl.px(0, y)[1], AXIS_COLOR, rowFont, "right");
    }
    s.ctx.textBaseline = "alphabetic";
    let curveLabel = () => {};
    const curve = (f: (x: number) => number) => Array.from({ length: 401 }, (_, i) => {
      const x = (XR[1] * i) / 400;
      return [x, f(x)] as [number, number];
    });
    if (fit) {
      const a = fit.a + shift.a, b = fit.b + shift.b;
      const f = (x: number) => sigmoid(a + b * x);
      pl.clipped(() => {
        // The best fit, faint and dashed, while the sliders move the curve away from it.
        if (shift.a !== 0 || shift.b !== 0) pl.path(curve(x => sigmoid(fit.a + fit.b * x)), GUIDE, 1.5, [6, 4], true);
        if (p.threshold === true && Math.abs(b) > 1e-9) {
          const cut = -a / b;
          pl.segment([0, 0.5], [XR[1], 0.5], GUIDE, 1.25, [6, 4]);
          pl.segment([cut, YR[0]], [cut, YR[1]], GUIDE, 1.25, [6, 4]);
        }
        pl.path(curve(f), CURVE, 2.5, [], true);
      });
      curveLabel = () => {
        // Beside the curve, near where it is steepest or farther along it, diagonally away from it, clear of the points
        // and of the dashed segments.
        const mid = clamp(-a / (b || 1), 0.5, 5.5);
        const up: [number, number] = b >= 0 ? [-Math.SQRT1_2, -Math.SQRT1_2] : [Math.SQRT1_2, -Math.SQRT1_2];
        const anchors = [0, -0.5, 0.5, -1, 1, -1.6, 1.6].map(d => clamp(mid + d, 0.2, 6)).flatMap(x => {
          const [px, py] = pl.px(x, f(x));
          return [[px, py, up[0], up[1]], [px, py, -up[0], -up[1]]] as [number, number, number, number][];
        });
        pl.label({ text: "p(x)", tex: "p(x)" }, 0, 0, CURVE, anchors, 6);
      };
    } else if (sep) {
      // The step that steeper and steeper curves approach.
      const step: [number, number][] = sep.kind === "one"
        ? [[0, sep.y], [XR[1], sep.y]]
        : [[0, sep.onesRight ? 0 : 1], [sep.at, sep.onesRight ? 0 : 1], [sep.at, sep.onesRight ? 1 : 0], [XR[1], sep.onesRight ? 1 : 0]];
      pl.clipped(() => pl.path(step, CURVE, 2.5, [8, 5], true));
      const at: [number, number] = sep.kind === "one" ? [3, sep.y] : [sep.at, 0.5];
      const [sx, sy] = pl.px(...at);
      s.labelAway(sep.kind === "one" ? "the curves approach this line" : "steeper curves approach this step",
        [[sx, sy, 1, sep.kind === "one" && sep.y === 1 ? 1 : -1], [sx, sy, -1, 0], [sx, sy, 1, 0]], CURVE, `${s.px(13)}px system-ui, sans-serif`, 8);
    }
    for (const [x, y] of pts) {
      pl.dot(x, y, DOT, POINT);
      const [px, py] = pl.px(x, y);
      s.avoidSegment(px - DOT, py, px + DOT, py);
      s.avoidSegment(px, py - DOT, px, py + DOT);
    }
    curveLabel();
    s.finish();
  };
};
