// ╭───────────────────────────────────────────────────────────────╮
// │       Arrows and draggable points on a plot of the plane       │
// ╰───────────────────────────────────────────────────────────────╯
// Shared by the figures where the reader drags points or vectors in ℝ² (distances.ts, dot_product.ts,
// eigen_drag.ts): an arrow drawn on a Plot2D, and dragging named points that snap to a grid.

import { enableDrag } from "../common/drag_points";
import { Plot2D } from "./plot2d";
import { FigureEnv } from "./widget";

/** An arrow from `from` to `to` (plot coordinates), clipped to the plot, which labels placed after it avoid. */
export function drawArrow(plot: Plot2D, from: [number, number], to: [number, number], color: string, width = 2.75): void {
  const s = plot.scene, ctx = s.ctx;
  const [x0, y0] = plot.px(...from), [x1, y1] = plot.px(...to);
  const l = Math.hypot(x1 - x0, y1 - y0);
  if (l < 1) return;
  const ux = (x1 - x0) / l, uy = (y1 - y0) / l, h = Math.min(s.px(12), l * 0.45);
  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.rect.x, plot.rect.y, plot.rect.w, plot.rect.h);
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1 - ux * h * 0.8, y1 - uy * h * 0.8);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - ux * h - uy * h * 0.45, y1 - uy * h + ux * h * 0.45);
  ctx.lineTo(x1 - ux * h + uy * h * 0.45, y1 - uy * h - ux * h * 0.45);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
  s.avoidSegment(x0, y0, x1, y1);
}

/** v rounded to the nearest multiple of `step` (no rounding for a step of 0). */
export const snapTo = (v: number, step: number) => (step > 0 ? Math.round(v / step) * step : v);

/**
 * Lets the reader drag the named points of `points` (plot coordinates, changed in place), each snapping to multiples of
 * `snap` and kept a little inside the plot. `plot()` gives the plot as last drawn. Calls `moved` after each change, and
 * `released` with the point's name when the reader lets go of a point. `fit`, if given, turns each place the point would
 * move to into the place it moves to instead (null: it stays where it is).
 */
export function dragPoints(env: FigureEnv, plot: () => Plot2D, points: Record<string, [number, number]>, snap: number, moved: () => void = () => {}, released: (name: string) => void = () => {}, fit?: (name: string, p: [number, number]) => [number, number] | null): void {
  enableDrag(env.canvas, {
    pick: (px, py) => {
      let best: string | null = null, bestD = 18;
      for (const [name, [x, y]] of Object.entries(points)) {
        const [hx, hy] = plot().px(x, y);
        const d = Math.hypot(px - hx, py - hy);
        if (d <= bestD) { best = name; bestD = d; }
      }
      return best;
    },
    move: (name, px, py) => {
      const p = plot();
      const [a, b] = p.fromPx(px, py);
      const lim = (r: [number, number], v: number) => Math.max(r[0] + 0.05 * (r[1] - r[0]), Math.min(r[1] - 0.05 * (r[1] - r[0]), v));
      const snapped: [number, number] = [snapTo(lim(p.xRange, a), snap), snapTo(lim(p.yRange, b), snap)];
      const next = fit ? fit(name, snapped) : snapped;
      const point = points[name];
      if (!next || next[0] === point[0] && next[1] === point[1]) return;
      points[name] = next;
      moved();
      env.redraw();
    },
    end: released,
  });
}
