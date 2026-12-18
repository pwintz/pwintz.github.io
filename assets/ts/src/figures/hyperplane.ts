// ╭───────────────────────────────────────────────────────────────╮
// │   A hyperplane ⟨a, x⟩ = b in the plane, with a point to test   │
// ╰───────────────────────────────────────────────────────────────╯
// The line H = {x : ⟨a, x⟩ = b} in ℝ², its normal vector a from the origin, and a point x. The reader drags the tip of a
// (which snaps to a grid of tenths), drags x (which lands exactly on H when it comes within a few pixels of it), and sets
// b with a slider. A box gives ⟨a, x⟩ and says whether x is in H.
//
// Params:
//   a:      the normal vector at the start (default [1, 2]).
//   b:      the offset at the start (default 2).
//   x:      the point at the start (default [1.5, 2]).
//   range:  the view shows at least [−range, range] on both axes (default 3).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { drawArrow, snapTo } from "./plane_arrows";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addSlider, fixed, mathLabel, showCalc, showInstruction, showReadout, steadyFixedTex, texColor, texHTML } from "./widget";

const H_COLOR = PLOT_COLORS[0], A_COLOR = PLOT_COLORS[1], X_COLOR = "#000";

export const dot = (a: Pt, x: Pt) => a[0] * x[0] + a[1] * x[1];

/** The point of the line ⟨a, y⟩ = b nearest to x. */
export function projectOntoHyperplane(x: Pt, a: Pt, b: number): Pt {
  const t = (dot(a, x) - b) / dot(a, a);
  return [x[0] - t * a[0], x[1] - t * a[1]];
}

/**
 * Where the point x goes: onto the line ⟨a, y⟩ = b when it is within `tol` of the line, or when ⟨a, x⟩ is so close to b
 * that the two would look equal with two decimals (so that the box never shows them equal while x is not on the line);
 * otherwise, x itself.
 */
export function placeOnHyperplane(x: Pt, a: Pt, b: number, tol: number): Pt {
  const gap = Math.abs(dot(a, x) - b);
  if (gap === 0) return x;
  return gap / Math.hypot(a[0], a[1]) <= tol || gap < 0.005 ? projectOntoHyperplane(x, a, b) : x;
}

/** Whether x is on the line ⟨a, y⟩ = b (up to round-off). */
export const onHyperplane = (x: Pt, a: Pt, b: number) => Math.abs(dot(a, x) - b) <= 1e-9 * Math.max(1, Math.abs(b));

/**
 * The part of the line through p in the direction d inside the box [x0, x1] × [y0, y1] (its two ends), or null when the
 * line misses the box (Liang–Barsky clipping).
 */
export function lineInBox(p: Pt, d: Pt, xr: [number, number], yr: [number, number]): [Pt, Pt] | null {
  let lo = -Infinity, hi = Infinity;
  for (const [pc, dc, [a, b]] of [[p[0], d[0], xr], [p[1], d[1], yr]] as [number, number, [number, number]][]) {
    if (Math.abs(dc) < 1e-15) {
      if (pc < a || pc > b) return null;
      continue;
    }
    const t0 = (a - pc) / dc, t1 = (b - pc) / dc;
    lo = Math.max(lo, Math.min(t0, t1));
    hi = Math.min(hi, Math.max(t0, t1));
  }
  if (!(hi > lo)) return null;
  return [[p[0] + lo * d[0], p[1] + lo * d[1]], [p[0] + hi * d[0], p[1] + hi * d[1]]];
}

export const hyperplane: Widget = env => {
  const p = env.params;
  const range = Number(p.range ?? 3);
  let a = ((p.a as number[] | undefined) ?? [1, 2]).map(Number) as Pt;
  let b = Number(p.b ?? 2);
  let x = ((p.x as number[] | undefined) ?? [1.5, 2]).map(Number) as Pt;
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-range, range], [-range, range]);
  let dragged = false;
  // Pixels per unit of the plot as last drawn.
  const unit = () => plot.px(1, 0)[0] - plot.px(0, 0)[0];

  const input = addSlider(env, "", { min: -3, max: 3, step: 0.1, value: b }, v => { b = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `b = ${fixed(b, 1)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  enableDrag<"a" | "x">(env.canvas, {
    pick: (px, py) => {
      const d = (q: Pt) => Math.hypot(px - plot.px(...q)[0], py - plot.px(...q)[1]);
      const da = d(a), dx = d(x);
      if (Math.min(da, dx) > 18) return null;
      return dx <= da ? "x" : "a";
    },
    move: (name, px, py) => {
      const [u, v] = plot.fromPx(px, py);
      const lim = (r: [number, number], w: number) => Math.max(r[0] + 0.03 * (r[1] - r[0]), Math.min(r[1] - 0.03 * (r[1] - r[0]), w));
      const q: Pt = [lim(plot.xRange, u), lim(plot.yRange, v)];
      if (name === "a") {
        const next: Pt = [snapTo(q[0], 0.1), snapTo(q[1], 0.1)];
        // A normal vector is never zero; it stays a little away from the origin.
        if (Math.hypot(...next) < 0.25 || (next[0] === a[0] && next[1] === a[1])) return;
        a = next;
      } else {
        x = placeOnHyperplane(q, a, b, 10 / unit());
      }
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    // A change of b or a that brings ⟨a, x⟩ within rounding of b puts x on H, so that the box never shows them equal
    // while x is off H.
    x = placeOnHyperplane(x, a, b, 0);
    const value = dot(a, x), inH = onHyperplane(x, a, b);
    const A = texColor(A_COLOR, "\\vect{a}"), X = texColor(X_COLOR, "\\vect{x}"), Hn = texColor(H_COLOR, "H");
    showCalc(env, [
      `\\ip{${A}}{${X}} = ${steadyFixedTex(value, -99, 99)} ${inH ? "=" : "\\neq"} b`,
      `\\text{so } ${X} ${inH ? "\\in" : "\\notin"} ${Hn}`,
    ]);
    if (!dragged) showInstruction(env, `Drag ${texHTML(env, "\\vect{a}")} or ${texHTML(env, "\\vect{x}")}`, "bottom-left");
    else showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // Below the box of calculations, so that it covers none of the plot.
    const rect = canvasRect(s, 4, env.calc);
    const [xr, yr] = equalRanges([-range, range], [-range, range], rect.w, rect.h);
    plot = new Plot2D(s, rect, xr, yr);
    plot.axes({ xStep: 1, yStep: 1 });

    // H: the line through (b/‖a‖²) a, perpendicular to a.
    const n2 = dot(a, a), foot: Pt = [(b / n2) * a[0], (b / n2) * a[1]], dir: Pt = [-a[1], a[0]];
    const seen = lineInBox(foot, dir, xr, yr);
    if (seen) {
      plot.clipped(() => plot.segment(seen[0], seen[1], H_COLOR, 2.5));
      const [sx, sy] = plot.px(...seen[0]), [ex, ey] = plot.px(...seen[1]);
      s.avoidSegment(sx, sy, ex, ey);
      // The name of H, near one end of the part in view (the end farther up, so it is clear of the x-axis's numbers).
      const end = seen[1][1] >= seen[0][1] ? seen[1] : seen[0], other = end === seen[1] ? seen[0] : seen[1];
      const at: Pt = [end[0] + 0.12 * (other[0] - end[0]), end[1] + 0.12 * (other[1] - end[1])];
      const [lx, ly] = plot.px(...at), len = Math.hypot(ex - sx, ey - sy) || 1;
      const nx = -(ey - sy) / len, ny = (ex - sx) / len;
      plot.label({ text: "H", tex: "H" }, at[0], at[1], H_COLOR, [[lx, ly, nx, ny], [lx, ly, -nx, -ny]], 8);
    }
    drawArrow(plot, [0, 0], a, A_COLOR);
    plot.label({ text: "a", tex: "\\vect{a}" }, a[0], a[1], A_COLOR);
    plot.dot(x[0], x[1], 5.5, X_COLOR);
    plot.pointLabel({ text: "x", tex: "\\vect{x}" }, x[0], x[1], X_COLOR, 5.5);
    s.finish();
  };
};
