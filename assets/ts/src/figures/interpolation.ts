// ╭───────────────────────────────────────────────────────────────╮
// │      Interpolation vs. extrapolation: estimating from data      │
// ╰───────────────────────────────────────────────────────────────╯
// Data points (dark) measured from a quantity whose true values (dashed gray) the estimate doesn't know, a function f
// fitted to the data (blue), and a point x that the reader drags along the horizontal axis. The estimate f(x) (blue dot)
// and the true value (hollow gray dot) are joined by the error (orange). The range of the data, [x_1, x_n], is shaded.
// A verdict says whether x is inside the range (interpolation) or outside it (extrapolation), and a box works out the
// estimate, the true value, and the error. Inside the range, the error is small; outside it, the error grows quickly.
//
// Params (all optional):
//   x:     where x starts (default 2.5).
//   fit:   "polynomial" (default: the polynomial through all of the data points) or "linear" (the broken line through
//          the data points, continued past the ends along its first and last pieces).

import { OKABE_ITO } from "../common/scene3d";
import { dragEndpoints } from "./integral";
import { Plot2D, AXIS_COLOR, canvasRect } from "./plot2d";
import { Widget, fixed, showCalc, showKey, showReadout, steadyTex, texColor, texHTML } from "./widget";

/** The quantity's true values: a logistic curve, which levels off at both ends. */
export const trueValue = (x: number) => 0.5 + 3 / (1 + Math.exp(-(x - 3)));
/** Where the data are measured. */
export const DATA_X = [1, 2, 3, 4, 5];

/** The value at x of the polynomial through the points (xs[i], ys[i]) (Lagrange's form). */
export function lagrange(xs: number[], ys: number[], x: number): number {
  let sum = 0;
  for (let i = 0; i < xs.length; i++) {
    let term = ys[i];
    for (let j = 0; j < xs.length; j++) if (j !== i) term *= (x - xs[j]) / (xs[i] - xs[j]);
    sum += term;
  }
  return sum;
}

/** The value at x of the broken line through the points (in increasing order of xs), continued past the ends. */
export function brokenLine(xs: number[], ys: number[], x: number): number {
  const n = xs.length;
  let i = 0;
  while (i < n - 2 && x > xs[i + 1]) i++;
  return ys[i] + ((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i])) * (x - xs[i]);
}

/** Whether estimating at x is interpolation (x in the range of the data) or extrapolation. */
export const kindAt = (xs: number[], x: number): "interpolation" | "extrapolation" =>
  x >= Math.min(...xs) && x <= Math.max(...xs) ? "interpolation" : "extrapolation";

const FIT = OKABE_ITO.blue, DATA = "#2f3542", TRUE = "#7a8088", ERROR = OKABE_ITO.vermillion, GOOD = OKABE_ITO.bluishGreen;
const RANGE = "rgba(0, 158, 115, 0.12)";
const XR: [number, number] = [-1, 8], YR: [number, number] = [-1, 6];

export const interpolation: Widget = env => {
  const p = env.params;
  const linear = p.fit === "linear";
  const ys = DATA_X.map(trueValue);
  const f = (x: number) => (linear ? brokenLine(DATA_X, ys, x) : lagrange(DATA_X, ys, x));
  const ends = { x: Math.min(XR[1] - 0.2, Math.max(XR[0] + 0.2, Number(p.x ?? 2.5))) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let plot: Plot2D | null = null;
  dragEndpoints(env, () => plot!, ends);
  const T = (t: string) => texHTML(env, t);

  return () => {
    const s = env.scene;
    const x = ends.x, fx = f(x), gx = trueValue(x), kind = kindAt(DATA_X, x);
    const lo = DATA_X[0], hi = DATA_X[DATA_X.length - 1];
    showKey(env, [
      { symbol: "●", color: DATA, label: "Data" },
      { symbol: "━", color: FIT, label: `Fitted ${T("f")}` },
      { symbol: "╍", color: TRUE, label: "True values" },
    ], "top-left");
    const num = (v: number) => steadyTex(fixed(v, 2).replace("−", "-"), v < 0 ? "-0.00" : "0.00");
    showCalc(env, [
      `${texColor(FIT, `f(${num(x)})`)} = ${texColor(FIT, num(fx))}`,
      `\\text{true value} = ${num(gx)}`,
      `${texColor(ERROR, "\\text{error}")} = ${texColor(ERROR, steadyTex(fixed(Math.abs(fx - gx), 2), "00.00"))}`,
    ], "bottom-right");
    const where = kind === "interpolation"
      ? `${T(`x = ${fixed(x, 2)}`)} is inside the range ${T(`[${lo}, ${hi}]`)} of the data, so estimating ${T("y")} at ${T("x")} is interpolation.`
      : `${T(`x = ${fixed(x, 2).replace("−", "-")}`)} is outside the range ${T(`[${lo}, ${hi}]`)} of the data, so estimating ${T("y")} at ${T("x")} is extrapolation.`;
    showReadout(env, where, "bottom-left", { accent: kind === "interpolation" ? GOOD : ERROR });

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The key goes over the empty top-left corner of the plot.
    const pl = new Plot2D(s, canvasRect(s, 4, env.calc), XR, YR);
    plot = pl;
    pl.polygon([[lo, YR[0]], [hi, YR[0]], [hi, YR[1]], [lo, YR[1]]], RANGE);
    pl.axes({ xStep: 1, yStep: 1 });
    const curve = (g: (u: number) => number) => Array.from({ length: 401 }, (_, i) => {
      const u = XR[0] + ((XR[1] - XR[0]) * i) / 400;
      return [u, g(u)] as [number, number];
    });
    pl.clipped(() => {
      pl.path(curve(trueValue), TRUE, 2, [6, 5]);
      pl.path(curve(f), FIT, 2.5);
      pl.segment([x, YR[0]], [x, YR[1]], AXIS_COLOR, 1, [3, 4]);
      pl.segment([x, fx], [x, gx], ERROR, 3.5);
    });
    for (let i = 0; i < DATA_X.length; i++) pl.dot(DATA_X[i], ys[i], 5, DATA);
    const inView = (v: number) => v >= YR[0] && v <= YR[1];
    if (inView(gx)) pl.dot(x, gx, 5, TRUE, true);
    if (inView(fx)) pl.dot(x, fx, 5.5, FIT);
    // The handle for x, on the horizontal axis.
    pl.dot(x, 0, 7, AXIS_COLOR);
    pl.pointLabel({ text: "x", tex: "x" }, x, 0, AXIS_COLOR, 7, "s");
    s.finish();
  };
};
