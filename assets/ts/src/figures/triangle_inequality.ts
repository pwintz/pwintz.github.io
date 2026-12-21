// ╭───────────────────────────────────────────────────────────────╮
// │   The triangle inequality: one side ≤ the other two together    │
// ╰───────────────────────────────────────────────────────────────╯
// A triangle that the reader reshapes, and a box at the bottom that compares one side with the other two together.
//
// Without `vectors` (elementary), the reader drags the three corners, and the sides are labeled with their lengths' names
// A, B, and C; the box reads C = … ≤ A + B = … + … = ….
// With `vectors`, the triangle is made of the arrows x (from 0), y (from the tip of x), and x + y (from 0), on axes; the
// reader drags the tip of x (y stays the same) and the tip of x + y (which changes y), and the box reads
// ‖x + y‖ = … ≤ ‖x‖ + ‖y‖ = … + … = ….
// x (or A) is blue, y (or B) vermillion, and x + y (or C), which is made from them, bluish green.
//
// Params (all optional):
//   vectors:  true for the vector version (default false).
//   points:   the corners at the start, without `vectors` (default [[0, 0], [5, 0], [1.5, 3]]).
//   x, y:     the vectors at the start, with `vectors` (default [3, 0.5] and [-1, 2.5]).

import { OKABE_ITO } from "../common/scene3d";
import { Pt } from "./geometry";
import { avoidDot, avoidPath, begin2D, clamp, nearestKey } from "./kit";
import { drawArrow, snapTo } from "./plane_arrows";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, showCalc, showInstruction, steadyTex, texColor } from "./widget";
import { enableDrag } from "../common/drag_points";

const A_COLOR = OKABE_ITO.blue, B_COLOR = OKABE_ITO.vermillion, C_COLOR = OKABE_ITO.bluishGreen, INK = "#2f3542";
const XR: [number, number] = [-1, 6], YR: [number, number] = [-1, 4.5];

const dist = (p: Pt, q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1]);

/**
 * The box's line: the side `c` against the sides `a` and `b` together, with `d` decimals and steady widths.
 * `names` are the TeX names of c, a, and b; `colors` color them and their values.
 */
export function triangleLine(c: number, a: number, b: number, names: [string, string, string], d: number, colors: [string, string, string] | null = null): string {
  const col = (i: number, t: string) => (colors ? texColor(colors[i], t) : t);
  const v = (x: number, i: number) => col(i, steadyTex(fixed(x, d), fixed(8, d)));
  return `${col(0, names[0])} = ${v(c, 0)} \\le ${col(1, names[1])} + ${col(2, names[2])} = ${v(a, 1)} + ${v(b, 2)} = ${steadyTex(fixed(a + b, d), fixed(18, d))}`;
}

export const triangleInequality: Widget = env => {
  const p = env.params, vectors = p.vectors === true;
  const pt = (v: unknown, fallback: Pt): Pt => (Array.isArray(v) ? [Number(v[0]), Number(v[1])] : fallback);
  const pts = Array.isArray(p.points) ? (p.points as unknown[]).map((q, i) => pt(q, [0, 0])) : [[0, 0], [5, 0], [1.5, 3]] as Pt[];
  let x = pt(p.x, [3, 0.5]), y = pt(p.y, [-1, 2.5]);
  let plot: Plot2D | null = null, dragged = false;
  const snap = vectors ? 0.5 : 0.1;
  type K = "0" | "1" | "2" | "x" | "s";
  enableDrag<K>(env.canvas, {
    pick: (px, py) => {
      const pl = plot;
      if (!pl) return null;
      const keys: { key: K; at: [number, number] }[] = vectors
        ? [{ key: "s", at: pl.px(x[0] + y[0], x[1] + y[1]) }, { key: "x", at: pl.px(...x) }]
        : pts.map((q, i) => ({ key: String(i) as K, at: pl.px(...q) }));
      return nearestKey<K>(keys, px, py, 18);
    },
    move: (k, px, py) => {
      if (!plot) return;
      const [a, b] = plot.fromPx(px, py);
      const q: Pt = [snapTo(clamp(a, plot.xRange[0] + 0.3, plot.xRange[1] - 0.3), snap), snapTo(clamp(b, plot.yRange[0] + 0.3, plot.yRange[1] - 0.3), snap)];
      if (k === "x") x = q;
      else if (k === "s") y = [q[0] - x[0], q[1] - x[1]];
      else pts[Number(k)] = q;
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    // The corners: 0, the tip of x, and the tip of x + y (or the dragged corners). Side C joins corners 0 and 1, A
    // joins 1 and 2, and B joins 2 and 0 — or x joins 0 and the tip of x, y the tip of x and the tip of x + y.
    const corners: [Pt, Pt, Pt] = vectors ? [[0, 0], x, [x[0] + y[0], x[1] + y[1]]] : [pts[0], pts[1], pts[2]];
    const s = begin2D(env);
    if (vectors) {
      const nx = Math.hypot(...x), ny = Math.hypot(...y), ns = dist(corners[0], corners[2]);
      const v = (t: string) => `\\norm{\\vect{${t}}}`;
      showCalc(env, [triangleLine(ns, nx, ny, [v("x} + \\vect{y"), v("x"), v("y")], 2, [C_COLOR, A_COLOR, B_COLOR])], "bottom-left");
    } else {
      const [c, a, b] = [dist(corners[0], corners[1]), dist(corners[1], corners[2]), dist(corners[2], corners[0])];
      showCalc(env, [triangleLine(c, a, b, ["C", "A", "B"], 1, [C_COLOR, A_COLOR, B_COLOR])], "bottom-left");
    }
    showInstruction(env, dragged ? "" : vectors ? "Drag the tips of <b>x</b> and <b>y</b>." : "Drag the corners.");

    const rect = canvasRect(s, 4, env.calc);
    const [xr, yr] = equalRanges(XR, YR, rect.w, rect.h);
    const pl = (plot = new Plot2D(s, rect, xr, yr));
    if (vectors) pl.axes({ xStep: 1, yStep: 1 });
    const mid = (i: number, j: number): Pt => [(corners[i][0] + corners[j][0]) / 2, (corners[i][1] + corners[j][1]) / 2];
    const center: Pt = [(corners[0][0] + corners[1][0] + corners[2][0]) / 3, (corners[0][1] + corners[1][1] + corners[2][1]) / 3];
    // Each side's label at its middle, on the side away from the triangle's inside.
    const sideLabel = (i: number, j: number, text: string, tex: string, color: string) => {
      const m = mid(i, j), [mx, my] = pl.px(...m), [cx, cy] = pl.px(...center);
      // The normal to the side that points away from the center (in pixels).
      const [ax, ay] = pl.px(...corners[i]), [bx, by] = pl.px(...corners[j]);
      let ux = -(by - ay), uy = bx - ax;
      const l = Math.hypot(ux, uy) || 1;
      ux /= l; uy /= l;
      if ((mx - cx) * ux + (my - cy) * uy < 0) { ux = -ux; uy = -uy; }
      pl.label({ text, tex }, m[0], m[1], color, [[mx, my, ux, uy], [mx, my, -ux, -uy]], 6);
    };
    if (vectors) {
      drawArrow(pl, corners[0], corners[2], C_COLOR);
      drawArrow(pl, corners[0], corners[1], A_COLOR);
      drawArrow(pl, corners[1], corners[2], B_COLOR);
      for (const [i, j] of [[0, 1], [1, 2], [0, 2]]) avoidPath(s, [pl.px(...corners[i]), pl.px(...corners[j])]);
      pl.dot(...corners[1], 5, A_COLOR);
      pl.dot(...corners[2], 5, B_COLOR);
      for (const q of corners) avoidDot(s, ...pl.px(...q), 5);
      sideLabel(0, 1, "x", "\\vect{x}", A_COLOR);
      sideLabel(1, 2, "y", "\\vect{y}", B_COLOR);
      sideLabel(0, 2, "x + y", "\\vect{x} + \\vect{y}", C_COLOR);
    } else {
      pl.polygon(corners, "rgba(47, 53, 66, 0.06)");
      pl.segment(corners[0], corners[1], C_COLOR, 3.5);
      pl.segment(corners[1], corners[2], A_COLOR, 3.5);
      pl.segment(corners[2], corners[0], B_COLOR, 3.5);
      for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) avoidPath(s, [pl.px(...corners[i]), pl.px(...corners[j])]);
      for (const q of corners) {
        pl.dot(q[0], q[1], 6.5, INK);
        avoidDot(s, ...pl.px(...q), 6.5);
      }
      sideLabel(0, 1, "C", "C", C_COLOR);
      sideLabel(1, 2, "A", "A", A_COLOR);
      sideLabel(2, 0, "B", "B", B_COLOR);
    }
    s.finish();
  };
};
