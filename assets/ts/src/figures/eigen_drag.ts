// ╭───────────────────────────────────────────────────────────────╮
// │   Eigenvectors: drag v until Av points along it                 │
// ╰───────────────────────────────────────────────────────────────╯
// In the style of kernel_map.ts: the reader drags a vector v in the plane, and the figure draws Av from the origin too.
// The eigenvector directions of the 2 × 2 matrix A are dashed lines through the origin; v snaps onto one when it comes
// close, and there Av lies along v: Av = λv, and a prominent readout gives the eigenvalue λ. Elsewhere, Av points in another
// direction, and the box works out Av.
//
// Params:
//   matrix:  [[a, b], [c, d]] with real eigenvalues (default [[2, 1], [1, 2]], with the eigenvalues 3 and 1).
//   v:       the vector at the start (default [1.5, 0]).
//   lines:   false to hide the eigenvector lines (so that the reader finds them by dragging) (default true).
//   snap:    how close v must come to an eigenvector line, in pixels, to snap onto it (default 12).

import { OKABE_ITO } from "../common/scene3d";
import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { productTex } from "./kernel_map";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow } from "./plane_arrows";
import { Widget, showCalc, texColor, texHTML, showReadout } from "./widget";

type Mat = [[number, number], [number, number]];
const V_COLOR = PLOT_COLORS[0], AV_COLOR = PLOT_COLORS[1], LINE_COLOR = OKABE_ITO.bluishGreen;

/** The real eigenvalues of a 2 × 2 matrix, each with a unit eigenvector (an empty list when they are complex). */
export function eigenpairs(m: Mat): { value: number; vector: [number, number] }[] {
  const [[a, b], [c, d]] = m;
  const tr = a + d, det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  if (disc < -1e-12) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const values = disc < 1e-12 ? [tr / 2] : [(tr + root) / 2, (tr - root) / 2];
  return values.flatMap(l => {
    // A row of A − λI that isn't zero gives the direction: (a − λ, b) · v = 0 for v = (b, λ − a).
    let v: [number, number] = Math.abs(b) > 1e-12 || Math.abs(a - l) > 1e-12 ? [b, l - a] : [l - d, c];
    if (Math.hypot(...v) < 1e-12) {
      // A = λI: every vector is an eigenvector; use the axes.
      return [{ value: l, vector: [1, 0] as [number, number] }, { value: l, vector: [0, 1] as [number, number] }];
    }
    const n = Math.hypot(...v);
    v = [v[0] / n, v[1] / n];
    return [{ value: l, vector: v }];
  });
}

const num = (v: number) => String(Math.round(v * 100) / 100);

export const eigenDrag: Widget = env => {
  const p = env.params;
  const m = ((p.matrix as number[][] | undefined) ?? [[2, 1], [1, 2]]).map(r => r.map(Number)) as Mat;
  const pairs = eigenpairs(m);
  const snap = Number(p.snap ?? 12);
  const v = ((p.v as number[] | undefined) ?? [1.5, 0]).map(Number) as [number, number];
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-4, 4], [-4, 4]);
  /** The eigenpair whose line v is on, or null. */
  const along = () => pairs.find(e => Math.abs(v[0] * e.vector[1] - v[1] * e.vector[0]) < 1e-9 && Math.hypot(...v) > 1e-9) ?? null;
  enableDrag(env.canvas, {
    pick: (x, y) => {
      const [hx, hy] = plot.px(...v);
      return Math.hypot(x - hx, y - hy) <= 16 ? "v" : null;
    },
    move: (_t, x, y) => {
      const [a, b] = plot.fromPx(x, y);
      const lim = 0.95 * Math.min(plot.xRange[1], plot.yRange[1]);
      let next: [number, number] = [Math.max(-lim, Math.min(lim, a)), Math.max(-lim, Math.min(lim, b))];
      const unit = plot.px(1, 0)[0] - plot.px(0, 0)[0];
      for (const e of pairs) {
        const t = next[0] * e.vector[0] + next[1] * e.vector[1];
        const off = Math.hypot(next[0] - t * e.vector[0], next[1] - t * e.vector[1]);
        if (off * unit <= snap) { next = [t * e.vector[0], t * e.vector[1]]; break; }
      }
      if (next[0] === v[0] && next[1] === v[1]) return;
      [v[0], v[1]] = next;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const av: [number, number] = [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]];
    const e = along();
    // The verdict, with its equation, goes in one prominent readout rather than as a line of the calculation box.
    showCalc(env, [productTex(m, v, V_COLOR, AV_COLOR).replace(/\\vect\{x\}/g, "\\vect{v}")], "top-left");
    showReadout(env, e
      ? `${texHTML(env, `${texColor(AV_COLOR, "A \\vect{v}")} = ${num(e.value)} ${texColor(V_COLOR, "\\vect{v}")}`)}, so ${texHTML(env, "\\vect{v}")} is an <strong>eigenvector</strong> of ${texHTML(env, "A")}, with the eigenvalue ${texHTML(env, `\\lambda = ${num(e.value)}`)}.`
      : "", "bottom-left", { accent: LINE_COLOR });

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The whole canvas, under the box, so that the plot doesn't move when the boxes change.
    const rect = canvasRect(s, 4);
    const [ex, ey] = equalRanges([-4, 4], [-4, 4], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1 });
    const far = 3 * (ex[1] - ex[0]);
    if (p.lines !== false) {
      plot.clipped(() => {
        for (const pair of pairs) plot.segment([-far * pair.vector[0], -far * pair.vector[1]], [far * pair.vector[0], far * pair.vector[1]], LINE_COLOR, e === pair ? 2.5 : 1.5, [8, 5]);
      });
    }
    drawArrow(plot, [0, 0], av, AV_COLOR);
    if (Math.abs(av[0]) < ex[1] && Math.abs(av[1]) < ey[1]) plot.label({ text: "Av", tex: "A \\vect{v}" }, av[0], av[1], AV_COLOR);
    drawArrow(plot, [0, 0], v, V_COLOR);
    plot.dot(v[0], v[1], 6, V_COLOR);
    plot.label({ text: "v", tex: "\\vect{v}" }, v[0], v[1], V_COLOR);
    s.finish();
  };
};
