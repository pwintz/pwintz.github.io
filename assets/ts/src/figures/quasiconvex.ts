// ╭───────────────────────────────────────────────────────────────╮
// │   A quasiconvex function: the graph between two of its points   │
// │   stays on or below the line through the higher one             │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f on an interval, with two points on it that the reader drags along the graph, and the
// horizontal line through the higher of the two, drawn between them (dashed, in green). Where the graph between the points
// rises above that line, it is drawn thick in orange. Buttons choose a function that is quasiconvex or one that isn't, and a menu
// chooses among examples of each. The verdict says whether the graph between the two points stays on or below the line;
// for a quasiconvex function it does, wherever the points are, and for the others some points show a part above it.
//
// Params (all optional):
//   example:  the id of the example shown first (see EXAMPLES; default: the first quasiconvex function).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Example, NO, avoidDot, avoidPath, begin2D, clamp, exampleChoice, nearestKey, roundTo, showVerdict } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, showKey, texHTML } from "./widget";

export interface QuasiconvexExample extends Example {
  f: (x: number) => number;
  /** The interval that f is defined on (and the plot's horizontal range). */
  x: [number, number];
  /** The plot's vertical range. */
  y: [number, number];
  /** Where the two points start. */
  at: [number, number];
}

export const EXAMPLES: QuasiconvexExample[] = [
  { id: "sqrt-abs", name: "√|x|", f: x => Math.sqrt(Math.abs(x)), yes: true, x: [-2, 4.5], y: [-0.5, 2.5], at: [-1, 3] },
  { id: "cube", name: "x³", f: x => x ** 3, yes: true, x: [-1.6, 1.6], y: [-4.5, 4.5], at: [-1.2, 0.8] },
  { id: "minus-bell", name: "−e^(−x²)", f: x => -Math.exp(-x * x), yes: true, x: [-3, 3], y: [-1.3, 0.3], at: [-1.5, 0.8] },
  { id: "bell", name: "e^(−x²)", f: x => Math.exp(-x * x), yes: false, x: [-3, 3], y: [-0.3, 1.3], at: [-1.5, 0.8] },
  { id: "double-well", name: "x⁴ − 2x²", f: x => x ** 4 - 2 * x * x, yes: false, x: [-1.7, 1.7], y: [-1.5, 3], at: [-1, 1.1] },
  { id: "sin", name: "sin x", f: Math.sin, yes: false, x: [-1, 7], y: [-1.6, 1.6], at: [0, 4.5] },
];

/**
 * The parts of [a, b] (in either order) where f is above max(f(a), f(b)) (by more than a hair, so that the higher point
 * itself doesn't count), found at `n` + 1 evenly spaced points, as intervals.
 */
export function partsAbove(f: (x: number) => number, a: number, b: number, n = 600): [number, number][] {
  const [lo, hi] = a <= b ? [a, b] : [b, a];
  const top = Math.max(f(a), f(b)), eps = 1e-9 * Math.max(1, Math.abs(top));
  const parts: [number, number][] = [];
  let start: number | null = null;
  for (let k = 0; k <= n; k++) {
    const u = lo + ((hi - lo) * k) / n, above = f(u) > top + eps;
    if (above && start === null) start = u;
    if (!above && start !== null) { parts.push([start, u]); start = null; }
  }
  if (start !== null) parts.push([start, hi]);
  return parts;
}

const BLUE = PLOT_COLORS[0], LINE = PLOT_COLORS[2];
const HANDLE = 6.5;

export const quasiconvex: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let xs: [number, number] = [0, 0];
  const reset = () => { xs = [...choice.current().at]; };
  const choice = exampleChoice(env, "The function <i>f</i> is", ["Quasiconvex", "Not quasiconvex"], "f(x) =", EXAMPLES, () => reset());
  reset();
  let plot: Plot2D | null = null, dragged = false;
  // A point of the graph, dragged along it.
  enableDrag<0 | 1>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const p = plot, f = choice.current().f;
      return nearestKey(([0, 1] as const).map(i => ({ key: i, at: p.px(xs[i], f(xs[i])) })), px, py, 18);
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
    const [a, b] = xs, top = Math.max(f(a), f(b)), above = partsAbove(f, a, b);
    showKey(env, [
      { line: "solid", color: BLUE, label: texHTML(env, "y = f(x)") },
      { line: "dashed", color: LINE, label: "Line through the higher point" },
    ], "top-right");
    showVerdict(env, above.length === 0, above.length === 0
      ? "Between the points, the graph is on or below the line."
      : "Between the points, part of the graph is above the line.", dragged ? "" : "Drag the points along the graph.");

    const s = begin2D(env), rect = canvasRect(s, 4, env.key);
    const p = (plot = new Plot2D(s, rect, ex.x, ex.y));
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    const n = 400, graph = Array.from({ length: n + 1 }, (_, k): [number, number] => {
      const u = ex.x[0] + ((ex.x[1] - ex.x[0]) * k) / n;
      return [u, f(u)];
    });
    const piece = ([u0, u1]: [number, number]) => Array.from({ length: 101 }, (_, k): [number, number] => {
      const u = u0 + ((u1 - u0) * k) / 100;
      return [u, f(u)];
    });
    p.clipped(() => {
      p.path(graph, BLUE, 2.5);
      for (const part of above) p.path(piece(part), NO, 6);
      p.segment([Math.min(a, b), top], [Math.max(a, b), top], LINE, 2.5, [7, 5]);
    });
    avoidPath(s, graph.filter((_, k) => k % 10 === 0).map(q => p.px(...q)));
    for (const i of [0, 1] as const) {
      p.dot(xs[i], f(xs[i]), HANDLE, BLUE);
      avoidDot(s, ...p.px(xs[i], f(xs[i])), HANDLE);
    }
    s.finish();
  };
};
