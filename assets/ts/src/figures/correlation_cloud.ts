// ╭───────────────────────────────────────────────────────────────╮
// │        A cloud of random points with a chosen correlation       │
// ╰───────────────────────────────────────────────────────────────╯
// Many random points (x, y) whose correlation is exactly the value set by a slider, from −1 to 1. The points come from
// two lists of random numbers u and v (normally distributed), made uncorrelated and with standard deviation 1, and
// y = r u + √(1 − r²) v; at r = ±1 they lie on a line. Each change of the slider draws new random numbers, so that the
// new points look like a new sample with the new correlation instead of the old points moved by a linear map. A
// sentence on the figure says whether y tends to rise or fall as x rises. A button draws new random numbers too.
//
// Params:
//   r:  the correlation at the start (default 0.6).
//   n:  the number of points (default 150).

import { OKABE_ITO } from "../common/scene3d";
import { gaussianNoise } from "./matched_filter";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addButton, addSlider, fixed, mathLabel, showReadout, texNumber } from "./widget";

const POINT = OKABE_ITO.blue;
const CENTER = 5, SPREAD = 1.4;

const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);

/**
 * Points whose correlation is exactly r, from two lists of random numbers u and v of the same length (at least 3, and
 * not all on a line): x is u, and y mixes u with the part of v that is uncorrelated with u, both scaled to standard
 * deviation 1, as y = r u + √(1 − r²) v. The points are centered at (center, center) and spread by `spread`.
 */
export function correlatedPoints(u: number[], v: number[], r: number, center = CENTER, spread = SPREAD): [number, number][] {
  const mu = mean(u), mv = mean(v);
  let a = u.map(x => x - mu), b = v.map(x => x - mv);
  const along = dot(a, b) / dot(a, a);
  b = b.map((x, i) => x - along * a[i]);
  const unit = (w: number[]) => { const sd = Math.sqrt(dot(w, w) / w.length); return w.map(x => x / sd); };
  a = unit(a);
  b = unit(b);
  const c = Math.sqrt(Math.max(0, 1 - r * r));
  return a.map((x, i) => [center + spread * x, center + spread * (r * x + c * b[i])]);
}

/** The correlation of paired data (dividing by n), or null when x or y does not vary. */
export function sampleCorrelation(points: [number, number][]): number | null {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const mx = mean(xs), my = mean(ys);
  const dx = xs.map(x => x - mx), dy = ys.map(y => y - my);
  const sxx = dot(dx, dx), syy = dot(dy, dy);
  return sxx < 1e-12 || syy < 1e-12 ? null : dot(dx, dy) / Math.sqrt(sxx * syy);
}

/** The sentence on the figure: what the correlation r (rounded to 2 decimals) says about how y changes as x rises. */
export function correlationSentence(r: number): string {
  const shown = Number(r.toFixed(2));
  if (shown === 0) return "No correlation: as <i>x</i> rises, <i>y</i> tends neither to rise nor to fall.";
  if (shown === 1) return "Correlation 1: the points lie on a line that rises.";
  if (shown === -1) return "Correlation −1: the points lie on a line that falls.";
  return shown > 0
    ? "Positive correlation: as <i>x</i> rises, <i>y</i> tends to rise."
    : "Negative correlation: as <i>x</i> rises, <i>y</i> tends to fall.";
}

export const correlationCloud: Widget = env => {
  const p = env.params;
  const n = Math.max(3, Math.round(Number(p.n ?? 150)));
  const o = { r: Math.min(1, Math.max(-1, Number(p.r ?? 0.6))) };
  // Square, so that the x- and y-axes have the same scale without wasting room.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let seed = 11;
  let noise = gaussianNoise(2 * n, seed);
  const redrawNoise = () => { seed += 1; noise = gaussianNoise(2 * n, seed); };

  const input = addSlider(env, "", { min: -1, max: 1, step: 0.01, value: o.r }, v => {
    if (v !== o.r) redrawNoise();
    o.r = v;
    label();
  });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `\\text{correlation} = ${texNumber(fixed(o.r))}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
  };
  label();
  addButton(env, "New points", () => { redrawNoise(); env.redraw(); });

  return () => {
    const s = env.scene;
    const points = correlatedPoints(noise.slice(0, n), noise.slice(n), o.r);
    showReadout(env, correlationSentence(o.r));
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4);
    const [x, y] = equalRanges([-0.5, 10.5], [-0.5, 10.5], rect.w, rect.h);
    const plot = new Plot2D(s, rect, x, y);
    plot.axes({ xStep: 1, yStep: 1, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    plot.clipped(() => { for (const [px, py] of points) plot.dot(px, py, 3.5, POINT); });
    s.finish();
  };
};
