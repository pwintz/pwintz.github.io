// ╭───────────────────────────────────────────────────────────────╮
// │      Extrema: is f(c) a largest or smallest value of f?         │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of f(x) = x⁴ − 4x² + x and a point (c, f(c)) that the reader drags along it (it snaps to the three extrema),
// with the value f(c) as a dashed line across the plot, to compare with every value of f, and the inputs near c as a
// shaded band. A box gives c and f(c), and the verdict says what f(c) is: the global minimum, a local minimum or a local
// maximum (and not a global one), or not an extremum, since f has both larger and smaller values near c.
//
// Params (all optional):
//   c:  where c starts (default −0.8).

import { enableDrag } from "../common/drag_points";
import { CRITICAL, f } from "./local_extremum";
import { GUIDE, avoidDot, avoidPath, begin2D, clamp, nearestKey, readoutBand, roundTo, showVerdict, verdictHTML } from "./kit";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, pointGap, showCalc, steadyFixedTex } from "./widget";

export type ExtremumKind = "global-min" | "local-min" | "local-max" | "none";

/** What f(c) is, for c exactly at one of the critical points of f (CRITICAL) or elsewhere. */
export const extremumKind = (c: number): ExtremumKind =>
  c === CRITICAL[0] ? "global-min" : c === CRITICAL[1] ? "local-max" : c === CRITICAL[2] ? "local-min" : "none";

const VERDICTS: Record<ExtremumKind, string> = {
  "global-min": "<i>f</i>(<i>c</i>) is the global minimum: no value of <i>f</i> is smaller.",
  "local-min": "<i>f</i>(<i>c</i>) is a local minimum: no value of <i>f</i> near <i>c</i> is smaller. It isn't the global minimum.",
  "local-max": "<i>f</i>(<i>c</i>) is a local maximum: no value of <i>f</i> near <i>c</i> is larger. It isn't a global maximum.",
  "none": "<i>f</i>(<i>c</i>) isn't an extremum: near <i>c</i>, <i>f</i> has both larger and smaller values.",
};
export const verdictText = (kind: ExtremumKind) => VERDICTS[kind];
const KINDS = Object.keys(VERDICTS) as ExtremumKind[];
const HINT = "Drag the point along the graph.";

const XR: [number, number] = [-2.4, 2.4], YR: [number, number] = [-7.5, 3.5];
const BLUE = PLOT_COLORS[0], LEVEL = PLOT_COLORS[1], GREEN = PLOT_COLORS[2], BAND = "rgba(0, 158, 115, 0.13)";
const HANDLE = 6.5, NEAR = 0.35;

export const extremum: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let c = Number(env.params.c ?? -0.8), plot: Plot2D | null = null, dragged = false;
  enableDrag<true>(env.canvas, {
    pick: (px, py) => (plot ? nearestKey([{ key: true as const, at: plot.px(c, f(c)) }], px, py, 18) : null),
    move: (_, px, py) => {
      if (!plot) return;
      const p = plot, x = clamp(p.fromPx(px, py)[0], XR[0] + 0.1, XR[1] - 0.1);
      // Snaps to an extremum within 12 pixels of the pointer's x.
      const snap = CRITICAL.find(k => Math.abs(p.px(k, 0)[0] - p.px(x, 0)[0]) < 12);
      c = snap ?? roundTo(x, 0.01);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const fc = f(c), kind = extremumKind(c);
    showCalc(env, [`c = ${steadyFixedTex(c, XR[0], XR[1])}`, `f(c) = ${steadyFixedTex(fc, YR[0], YR[1])}`]);
    showVerdict(env, kind !== "none", verdictText(kind), dragged ? "" : HINT);

    // The plot keeps clear of the verdict box, whatever it says.
    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    rect.h -= readoutBand(env, KINDS.flatMap(k => [verdictHTML(verdictText(k), HINT), verdictHTML(verdictText(k))]));
    const p = (plot = new Plot2D(s, rect, XR, YR));
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: [c] });
    // The inputs near c.
    p.polygon([[c - NEAR, YR[0]], [c + NEAR, YR[0]], [c + NEAR, YR[1]], [c - NEAR, YR[1]]], BAND);
    const graph = Array.from({ length: 401 }, (_, k): [number, number] => {
      const u = XR[0] + ((XR[1] - XR[0]) * k) / 400;
      return [u, f(u)];
    });
    p.clipped(() => {
      p.path(graph, BLUE, 2.5);
      p.segment([XR[0], fc], [XR[1], fc], LEVEL, 2, [7, 5]);
      p.segment([c, 0], [c, fc], GUIDE, 1.25, [4, 4]);
    });
    avoidPath(s, graph.filter((_, k) => k % 10 === 0).map(q => p.px(...q)));
    avoidPath(s, [p.px(XR[0], fc), p.px(XR[1], fc)]);
    const [bx, by] = p.px(c, YR[1]);
    p.label({ text: "near c", tex: "\\text{near } c" }, c, YR[1], GREEN, [[bx, by, 0, 1]], 4);
    p.dot(c, fc, HANDLE, BLUE);
    avoidDot(s, ...p.px(c, fc), HANDLE);
    const [cx, cy] = p.px(c, 0);
    p.label({ text: "c", tex: "c" }, c, 0, BLUE, [[cx, cy, 0, fc <= 0 ? -1 : 1], [cx, cy, 0, fc <= 0 ? 1 : -1]], pointGap(s, 2));
    p.label({ text: "y = f(c)", tex: "y = f(c)" }, XR[1], fc, LEVEL, [[...p.px(XR[1] - 0.05, fc), -1, -1], [...p.px(XR[1] - 0.05, fc), -1, 1]], 4);
    s.finish();
  };
};
