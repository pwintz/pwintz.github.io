// ╭───────────────────────────────────────────────────────────────╮
// │    A contraction: |f(x) − f(y)| ≤ L |x − y| for all x and y      │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f, two numbers x and y on the horizontal axis, which the reader drags, and their values f(x)
// and f(y) on the vertical axis, joined to the graph by dashed guides. The distance |x − y| is a thick orange segment on
// the horizontal axis, and the distance |f(x) − f(y)| a thick green one on the vertical axis; both axes have the same
// scale, so that the two lengths can be compared by eye. Buttons choose a function that is a contraction or one that
// isn't, and a menu chooses among examples of each. A box works out both distances and their ratio, which is at most
// L < 1 for a contraction, whichever x and y the reader picks; for a function that isn't a contraction, some x and y
// give a ratio of 1 or more.
//
// Params (all optional):
//   example:  the id of the example shown first (see EXAMPLES; default: the first contraction).
//   x, y:     where x and y start (default −1.4 and 2.6).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Example, GUIDE, avoidDot, avoidPath, begin2D, clamp, exampleChoice, nearestKey, roundTo } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, pointGap, showCalc, showInstruction, showReadout, steadyFixedTex, texColor } from "./widget";

export interface ContractionExample extends Example {
  f: (x: number) => number;
  /** For a contraction, its constant L, in TeX. */
  L?: string;
  /** Where x and y can be dragged (f stays in view there). */
  x: [number, number];
  /** The vertical axis shows at least this range. */
  y: [number, number];
}

export const EXAMPLES: ContractionExample[] = [
  { id: "half-plus-one", name: "x/2 + 1", f: x => x / 2 + 1, yes: true, L: "1/2", x: [-3, 4], y: [-1, 3.5] },
  { id: "half-cos", name: "(cos x)/2", f: x => Math.cos(x) / 2, yes: true, L: "1/2", x: [-3, 4], y: [-1, 1] },
  { id: "two-minus-third", name: "2 − x/3", f: x => 2 - x / 3, yes: true, L: "1/3", x: [-3, 4], y: [-0.5, 3.5] },
  { id: "plus-one", name: "x + 1", f: x => x + 1, yes: false, x: [-3, 3], y: [-2.5, 4.5] },
  { id: "double", name: "2x", f: x => 2 * x, yes: false, x: [-2, 2], y: [-4.5, 4.5] },
  { id: "quarter-square", name: "x²/4", f: x => (x * x) / 4, yes: false, x: [-3, 4], y: [-1, 4.5] },
];

/** |x − y|, |f(x) − f(y)|, and their ratio (null when x = y). */
export function distances(f: (x: number) => number, x: number, y: number): { d: number; fd: number; ratio: number | null } {
  const d = Math.abs(x - y), fd = Math.abs(f(x) - f(y));
  return { d, fd, ratio: d > 1e-9 ? fd / d : null };
}

/** The comparison that ends the line of the ratio, in TeX: with L for a contraction, and with 1 when the ratio is at least 1. */
export function ratioBound(ex: ContractionExample, ratio: number): string {
  if (ex.L) return ` \\leq L = ${ex.L}`;
  return Number(fixed(ratio)) >= 1 ? " \\geq 1" : "";
}

const BLUE = PLOT_COLORS[0], ORANGE = PLOT_COLORS[1], GREEN = PLOT_COLORS[2];
const HANDLE = 6.5, DOT = 4.5;

export const contraction: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const choice = exampleChoice(env, `The function <i>f</i> is`, ["A contraction", "Not a contraction"], "f(x) =", EXAMPLES);
  const xs: [number, number] = [Number(env.params.x ?? -1.4), Number(env.params.y ?? 2.6)];
  // x and y as shown: kept where the example's graph is in view (without changing them, for the other examples).
  const shown = () => xs.map(v => clamp(v, ...choice.current().x)) as [number, number];
  let plot: Plot2D | null = null, dragged = false;
  // x or y: its handle on the horizontal axis, or its point on the graph.
  enableDrag<0 | 1>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const p = plot, f = choice.current().f, at = shown();
      return nearestKey(([0, 1] as const).flatMap(i => [{ key: i, at: p.px(at[i], 0) }, { key: i, at: p.px(at[i], f(at[i])) }]), px, py, 18);
    },
    move: (i, px, py) => {
      if (!plot) return;
      const [lo, hi] = choice.current().x;
      xs[i] = clamp(roundTo(plot.fromPx(px, py)[0], 0.05), lo, hi);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    choice.fit();
    const ex = choice.current(), f = ex.f;
    const [x, y] = shown(), { d, fd, ratio } = distances(f, x, y);
    const span = ex.y[1] - ex.y[0], dx = texColor(ORANGE, "\\abs{x - y}"), dfx = texColor(GREEN, "\\abs{f(x) - f(y)}");
    showCalc(env, [
      `${dx} = ${steadyFixedTex(d, 0, ex.x[1] - ex.x[0])}`,
      `${dfx} = ${steadyFixedTex(fd, 0, span)}`,
      ratio === null ? `x = y` : `${dfx} / ${dx} = ${steadyFixedTex(ratio, 0, 9.99)}${ratioBound(ex, ratio)}`,
    ]);
    if (!dragged) showInstruction(env, "Drag <i>x</i> and <i>y</i>");
    else showReadout(env, "");

    // Both axes have the same scale, so that the lengths of the two distances can be compared.
    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    const margin = 0.3;
    const [xr, yr] = equalRanges([ex.x[0] - margin, ex.x[1] + margin], ex.y, rect.w, rect.h);
    const p = (plot = new Plot2D(s, rect, xr, yr));
    // No numbers on the vertical axis, where f(x) and f(y) go (the box gives the distances).
    p.axes({ clearOf: [x, y], yTickLabels: false });
    const graph = Array.from({ length: 401 }, (_, k): [number, number] => {
      const u = xr[0] + ((xr[1] - xr[0]) * k) / 400;
      return [u, f(u)];
    });
    p.clipped(() => {
      p.path(graph, BLUE, 2.5);
      // The guides: from x and y to the graph, and across to the vertical axis.
      for (const u of [x, y]) p.path([[u, 0], [u, f(u)], [0, f(u)]], GUIDE, 1.25, [4, 4]);
      // The two distances, along the axes.
      p.segment([x, 0], [y, 0], ORANGE, 5);
      p.segment([0, f(x)], [0, f(y)], GREEN, 5);
    });
    // Labels keep off the graph, the guides, the axes, and the axes' numbers.
    avoidPath(s, graph.filter((_, k) => k % 10 === 0).map(q => p.px(...q)));
    for (const u of [x, y]) avoidPath(s, [p.px(u, 0), p.px(u, f(u)), p.px(0, f(u))]);
    const [ax, ay] = p.px(0, 0), { x: left, y: top, w, h } = rect;
    s.avoidSegment(left, ay, left + w, ay);
    s.avoidSegment(left, ay + s.px(12), left + w, ay + s.px(12));
    s.avoidSegment(ax, top, ax, top + h);
    // The points of the graph, the values on the vertical axis, and the handles x and y on the horizontal axis.
    for (const u of [x, y]) {
      p.dot(u, f(u), DOT, BLUE);
      p.dot(0, f(u), DOT, GREEN);
      p.dot(u, 0, HANDLE, BLUE);
      for (const [qx, qy] of [p.px(u, f(u)), p.px(0, f(u)), p.px(u, 0)]) avoidDot(s, qx, qy, HANDLE);
    }
    // x and y on the side of the axis away from their guides, and f(x) and f(y) on the side away from theirs.
    ([[x, "x"], [y, "y"]] as [number, string][]).forEach(([u, name]) => {
      const [hx, hy] = p.px(u, 0), down = f(u) >= 0 ? 1 : -1;
      p.label({ text: name, tex: name }, u, 0, BLUE, [[hx, hy, 0, down], [hx, hy, 0, -down]], pointGap(s, HANDLE));
      const [vx, vy] = p.px(0, f(u)), side = u >= 0 ? -1 : 1;
      p.label({ text: `f(${name})`, tex: `f(${name})` }, 0, f(u), GREEN, [[vx, vy, side, 0], [vx, vy, -side, 0]], pointGap(s, DOT));
    });
    s.finish();
  };
};
