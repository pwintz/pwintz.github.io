// ╭───────────────────────────────────────────────────────────────╮
// │      Interpolation vs. extrapolation: estimating from data      │
// ╰───────────────────────────────────────────────────────────────╯
// Data points (dark) measured from a quantity whose true values (dashed gray) the estimate doesn't know, a function f
// fitted to the data (blue), and a point x that the reader drags along the horizontal axis. The estimate f(x) (blue dot)
// and the true value (hollow gray dot) are joined by the error (orange). The range of the data, [x_1, x_n], is shaded.
// A verdict says whether x is inside the range (interpolation) or outside it (extrapolation), and a box works out the
// estimate, the true value, and the error. Inside the range, the error is small; outside it, the error grows quickly.
//
// With `drag_data`, the reader can also drag the data points (up and down, and sideways between their neighbors), which
// moves the fitted function and the range of the data; a hint names what can be dragged until the reader drags something.
//
// Params (all optional):
//   x:          where x starts (default 2.5).
//   fit:        "polynomial" (default: the polynomial through all of the data points) or "linear" (the broken line
//               through the data points, continued past the ends along its first and last pieces).
//   drag_data:  true to let the reader drag the data points (default false).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { clamp, nearestKey, roundTo, verdictHTML } from "./kit";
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

/**
 * Where a data point dragged to (x, y) goes: x kept at least `gap` from its neighbors' (so that the points stay in
 * order) and inside `xr`, y inside `yr`, both rounded to 0.05.
 */
export function placeDataPoint(xs: number[], i: number, x: number, y: number, xr: [number, number], yr: [number, number], gap = 0.25): [number, number] {
  const lo = i > 0 ? xs[i - 1] + gap : xr[0] + 0.2, hi = i < xs.length - 1 ? xs[i + 1] - gap : xr[1] - 0.2;
  return [clamp(roundTo(x, 0.05), lo, hi), clamp(roundTo(y, 0.05), yr[0] + 0.1, yr[1] - 0.1)];
}

/** A number as the readout writes an end of the data's range: at most two decimals, without trailing zeros. */
export const endText = (v: number) => fixed(v, 2).replace(/\.?0+$/, "");

/** Whether estimating at x is interpolation (x in the range of the data) or extrapolation. */
export const kindAt = (xs: number[], x: number): "interpolation" | "extrapolation" =>
  x >= Math.min(...xs) && x <= Math.max(...xs) ? "interpolation" : "extrapolation";

const FIT = OKABE_ITO.blue, DATA = "#2f3542", TRUE = "#7a8088", ERROR = OKABE_ITO.vermillion, GOOD = OKABE_ITO.bluishGreen;
const RANGE = "rgba(0, 158, 115, 0.12)";
const XR: [number, number] = [-1, 8], YR: [number, number] = [-1, 6];

export const interpolation: Widget = env => {
  const p = env.params;
  const linear = p.fit === "linear", dragData = p.drag_data === true;
  const xs = [...DATA_X], ys = DATA_X.map(trueValue);
  const f = (x: number) => (linear ? brokenLine(xs, ys, x) : lagrange(xs, ys, x));
  const ends = { x: Math.min(XR[1] - 0.2, Math.max(XR[0] + 0.2, Number(p.x ?? 2.5))) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let plot: Plot2D | null = null, dragged = false;
  // A data point (when they can be dragged), or else x, anywhere along the vertical line through it.
  enableDrag<number | "x">(env.canvas, {
    pick: (px, py) => {
      const pl = plot;
      if (!pl) return null;
      const point = dragData ? nearestKey(xs.map((u, i) => ({ key: i, at: pl.px(u, ys[i]) })), px, py, 14) : null;
      if (point !== null) return point;
      const r = pl.rect;
      return py >= r.y && py <= r.y + r.h + 8 && Math.abs(px - pl.px(ends.x, 0)[0]) < 12 ? "x" : null;
    },
    move: (k, px, py) => {
      const pl = plot;
      if (!pl) return;
      const [u, v] = pl.fromPx(px, py);
      if (k === "x") {
        const margin = (XR[1] - XR[0]) / 80;
        ends.x = clamp(u, XR[0] + margin, XR[1] - margin);
      } else [xs[k], ys[k]] = placeDataPoint(xs, k, u, v, XR, YR);
      dragged = true;
      env.redraw();
    },
  });
  const T = (t: string) => texHTML(env, t);

  return () => {
    const s = env.scene;
    const x = ends.x, fx = f(x), gx = trueValue(x), kind = kindAt(xs, x);
    const lo = xs[0], hi = xs[xs.length - 1], range = `[${endText(lo)}, ${endText(hi)}]`.replace(/−/g, "-");
    showKey(env, [
      { symbol: "●", color: DATA, label: "Data" },
      { line: "solid", color: FIT, label: `Fitted ${T("f")}` },
      { line: "dashed", color: TRUE, label: "True values" },
    ], "top-left");
    const num = (v: number) => steadyTex(fixed(v, 2).replace("−", "-"), v < 0 ? "-0.00" : "0.00");
    showCalc(env, [
      `${texColor(FIT, `f(${num(x)})`)} = ${texColor(FIT, num(fx))}`,
      `\\text{true value} = ${num(gx)}`,
      `${texColor(ERROR, "\\text{error}")} = ${texColor(ERROR, steadyTex(fixed(Math.abs(fx - gx), 2), "00.00"))}`,
    ], "bottom-right");
    const where = kind === "interpolation"
      ? `${T(`x = ${fixed(x, 2)}`)} is inside the range ${T(range)} of the data, so estimating ${T("y")} at ${T("x")} is interpolation.`
      : `${T(`x = ${fixed(x, 2).replace("−", "-")}`)} is outside the range ${T(range)} of the data, so estimating ${T("y")} at ${T("x")} is extrapolation.`;
    const hint = dragData && !dragged ? "Drag <i>x</i> or a data point." : "";
    showReadout(env, verdictHTML(where, hint), "bottom-left", { accent: kind === "interpolation" ? GOOD : ERROR });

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
    // The data points, larger when they can be dragged.
    for (let i = 0; i < xs.length; i++) pl.dot(xs[i], ys[i], dragData ? 6 : 5, DATA);
    const inView = (v: number) => v >= YR[0] && v <= YR[1];
    if (inView(gx)) pl.dot(x, gx, 5, TRUE, true);
    if (inView(fx)) pl.dot(x, fx, 5.5, FIT);
    // The handle for x, on the horizontal axis.
    pl.dot(x, 0, 7, AXIS_COLOR);
    pl.pointLabel({ text: "x", tex: "x" }, x, 0, AXIS_COLOR, 7, "s");
    s.finish();
  };
};
