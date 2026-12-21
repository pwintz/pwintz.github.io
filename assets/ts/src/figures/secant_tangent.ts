// ╭───────────────────────────────────────────────────────────────╮
// │   The derivative as the limit of slopes of secant lines          │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f, a point (x, f(x)) that the reader drags along it, and a second point (x + h, f(x + h)),
// with h set by a slider above the plot. The secant line through the two points is drawn, and so is the tangent line at
// x, whose slope is f′(x). A box below the plot works out the secant's slope (f(x + h) − f(x))/h and gives f′(x), so the
// reader can see the slopes agree more and more as h shrinks toward 0. At h = 0 there is no secant line.
//
// Params (all optional):
//   f:  the function's formula in x (default "0.25 x^3 - x + 1").
//   x:  where x starts (default -1).
//   h:  where h starts (default 1.5).
//   x_range, y_range: the view (default [-3, 3] and [-2, 4]).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { parseFormula } from "./expression";
import { addMathSlider, begin2D, clamp } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, controlsAbove, fixed, showCalc, showInstruction, steadyTex, texColor } from "./widget";

const CURVE = OKABE_ITO.blue, SECANT = OKABE_ITO.vermillion, TANGENT = OKABE_ITO.bluishGreen, INK = "#2f3542";

/** The slope of the secant line of f from x to x + h (NaN when h = 0). */
export const secantSlope = (f: (x: number) => number, x: number, h: number) => (h === 0 ? NaN : (f(x + h) - f(x)) / h);

/** f′(x), by a central difference with a small step. */
export const numericDerivative = (f: (x: number) => number, x: number, e = 1e-5) => (f(x + e) - f(x - e)) / (2 * e);

/** The box's lines: the secant's slope worked out from the values, and f′(x). */
export function secantLines(fx: number, fxh: number, h: number, slope: number, d: number, color = { secant: (t: string) => t, tangent: (t: string) => t }): string[] {
  const n = (v: number) => steadyTex(fixed(v).replace("−", "-"), "-8.88");
  const q = h === 0
    ? `\\dfrac{f(x + h) - f(x)}{h} \\text{ is undefined at } h = 0`
    : `${color.secant("\\dfrac{f(x + h) - f(x)}{h}")} = \\dfrac{${n(fxh)} - (${n(fx)})}{${n(h)}} = ${color.secant(n(slope))}`;
  return [q, `${color.tangent("f^{\\prime}(x)")} = ${color.tangent(n(d))}`];
}

export const secantTangent: Widget = env => {
  const p = env.params;
  const f = parseFormula(String(p.f ?? "0.25 x^3 - x + 1"));
  const XR = (p.x_range as [number, number] | undefined) ?? [-3, 3], YR = (p.y_range as [number, number] | undefined) ?? [-2, 4];
  let x = Number(p.x ?? -1), h = Number(p.h ?? 1.5), dragged = false;
  let plot: Plot2D | null = null;
  controlsAbove(env);
  addMathSlider(env, v => `h = ${fixed(v).replace("−", "-")}`, { min: -2, max: 2, step: 0.05, value: h }, v => { h = Math.round(v * 100) / 100; dragged = true; env.redraw(); });
  enableDrag<"x">(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const [ax, ay] = plot.px(x, f(x));
      return Math.hypot(px - ax, py - ay) < 18 ? "x" : null;
    },
    move: (_k, px, py) => {
      if (!plot) return;
      x = clamp(Math.round(plot.fromPx(px, py)[0] * 10) / 10, XR[0] + 0.2, XR[1] - 0.2);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const fx = f(x), fxh = f(x + h), slope = secantSlope(f, x, h), d = numericDerivative(f, x);
    showCalc(env, secantLines(fx, fxh, h, slope, d, { secant: t => texColor(SECANT, t), tangent: t => texColor(TANGENT, t) }), "bottom-left");
    showInstruction(env, dragged ? "" : "Drag the point on the graph, and move h toward 0.");
    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    const pl = (plot = new Plot2D(s, rect, XR, YR));
    pl.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: h === 0 ? [x] : [x, x + h] });
    const n = 240, pts: [number, number][] = [];
    for (let i = 0; i <= n; i++) {
      const t = XR[0] + ((XR[1] - XR[0]) * i) / n;
      pts.push([t, f(t)]);
    }
    const far = 50;
    pl.clipped(() => {
      pl.path(pts, CURVE, 2.5, [], true);
      pl.segment([x - far, fx - far * d], [x + far, fx + far * d], TANGENT, 2, [8, 5]);
      if (h !== 0) pl.segment([x - far, fx - far * slope], [x + far, fx + far * slope], SECANT, 2);
    });
    // x and x + h on the axis, with guides up to the graph.
    pl.segment([x, 0], [x, fx], "rgba(95, 99, 104, 0.7)", 1.25, [4, 4]);
    if (h !== 0) pl.segment([x + h, 0], [x + h, fxh], "rgba(95, 99, 104, 0.7)", 1.25, [4, 4]);
    const [ax, ay] = pl.px(x, 0), [bx, by] = pl.px(x + h, 0);
    pl.label({ text: "x", tex: "x" }, x, 0, INK, [[ax, ay, 0, fx >= 0 ? 1 : -1]], 6);
    if (h !== 0) pl.label({ text: "x + h", tex: "x + h" }, x + h, 0, SECANT, [[bx, by, 0, fxh >= 0 ? 1 : -1]], 6);
    if (h !== 0) {
      pl.dot(x + h, fxh, 5.5, SECANT);
      // Above the point when the graph is above the axis (the label of x + h is below the axis), and below otherwise.
      pl.pointLabel({ text: "(x + h, f(x + h))", tex: "(x + h, f(x + h))" }, x + h, fxh, SECANT, 5.5, fxh >= 0 ? "n" : "s");
    }
    pl.dot(x, fx, 6.5, INK);
    pl.pointLabel({ text: "(x, f(x))", tex: "(x, f(x))" }, x, fx, INK, 6.5, fx >= 0 ? "n" : "s");
    s.finish();
  };
};
