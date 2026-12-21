// ╭───────────────────────────────────────────────────────────────╮
// │   A line segment: the points (1 − t) a + t b for 0 ≤ t ≤ 1       │
// ╰───────────────────────────────────────────────────────────────╯
// Two points a and b of the plane, which the reader drags, the segment between them, the rest of the line through them
// (dashed), and a point p = (1 − t) a + t b of that line, which the reader drags along it. A box works out p from t, and
// the verdict says whether 0 ≤ t ≤ 1, so that p is on the segment, or not, so that p is on the line but not on the
// segment. The ticks at t = 0 and t = 1 are a and b.
//
// With `words: true` (for a level without vectors), the points are A, B, and P, there is no box of calculations, and
// the verdict says whether P is between A and B.
//
// Params (all optional):
//   a, b:   the points at the start (default [0, 0.5] and [4, 2]).
//   t:      t at the start (default 0.4).
//   words:  true for the points A, B, and P, and a verdict in words (default false).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { GUIDE, avoidDot, avoidPath, begin2D, clamp, nearestKey, readoutBand, showVerdict, verdictHTML } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, pointGap, pointAnchors, showCalc, texColor } from "./widget";

/** The point (1 − t) a + t b. */
export const along = (a: Pt, b: Pt, t: number): Pt => [(1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]];

/** The t of the point of the line through a and b nearest q (0 when a = b). */
export function tNearest(a: Pt, b: Pt, q: Pt): number {
  const d: Pt = [b[0] - a[0], b[1] - a[1]], dd = d[0] * d[0] + d[1] * d[1];
  return dd < 1e-12 ? 0 : ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / dd;
}

/** The verdict for t (HTML), and whether p is on the segment; with `words`, about the points A, B, and P. */
export function segmentVerdict(t: number, words = false): { yes: boolean; html: string } {
  const yes = t >= -1e-9 && t <= 1 + 1e-9;
  if (words) {
    if (!yes) return { yes, html: `<i>P</i> is on the line through <i>A</i> and <i>B</i>, but beyond ${t < 0 ? "<i>A</i>" : "<i>B</i>"}, so <i>P</i> isn't on the segment.` };
    const where = Math.abs(t) < 1e-9 ? "<i>P</i> = <i>A</i>" : Math.abs(t - 1) < 1e-9 ? "<i>P</i> = <i>B</i>" : "<i>P</i> is between <i>A</i> and <i>B</i>";
    return { yes, html: `${where}, so <i>P</i> is on the segment.` };
  }
  const tt = `<i>t</i> = ${fixed(t)}`;
  if (yes) return { yes, html: `0 ≤ ${tt} ≤ 1, so <b>p</b> is on the segment.` };
  return { yes, html: `${tt} ${t < 0 ? "&lt; 0" : "&gt; 1"}, so <b>p</b> is on the line through <b>a</b> and <b>b</b>, but not on the segment.` };
}

const XR: [number, number] = [-1.5, 5.5], YR: [number, number] = [-1.2, 3.4], T_RANGE: [number, number] = [-0.75, 1.75];
const BLUE = PLOT_COLORS[0], INK = "#2f3542", POINT = PLOT_COLORS[1];


export const lineSegment: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const pt = (v: unknown, fallback: Pt): Pt => (Array.isArray(v) ? [Number(v[0]), Number(v[1])] : fallback);
  const ends: [Pt, Pt] = [pt(env.params.a, [0, 0.5]), pt(env.params.b, [4, 2])];
  let t = Number(env.params.t ?? 0.4), plot: Plot2D | null = null, dragged = false;
  const words = env.params.words === true;
  const names = words ? { a: ["A", "A"], b: ["B", "B"], p: ["P", "P"] } : { a: ["a", "\\vect{a}"], b: ["b", "\\vect{b}"], p: ["p", "\\vect{p}"] };
  const hint = words ? "Drag <i>P</i>, <i>A</i>, or <i>B</i>." : "Drag <b>p</b>, <b>a</b>, or <b>b</b>.";
  enableDrag<"a" | "b" | "p">(env.canvas, {
    pick: (px, py) => {
      const p = plot;
      if (!p) return null;
      return nearestKey<"a" | "b" | "p">([
        { key: "p", at: p.px(...along(ends[0], ends[1], t)) }, { key: "a", at: p.px(...ends[0]) }, { key: "b", at: p.px(...ends[1]) },
      ], px, py, 16);
    },
    move: (k, px, py) => {
      if (!plot) return;
      const q = plot.fromPx(px, py);
      if (k === "p") t = clamp(Math.round(tNearest(ends[0], ends[1], q) * 100) / 100, ...T_RANGE);
      else {
        const i = k === "a" ? 0 : 1, other = ends[1 - i];
        const next: Pt = [clamp(Math.round(q[0] * 10) / 10, XR[0] + 0.3, XR[1] - 0.3), clamp(Math.round(q[1] * 10) / 10, YR[0] + 0.3, YR[1] - 0.3)];
        // a and b stay apart, so that they make a line.
        if (Math.hypot(next[0] - other[0], next[1] - other[1]) >= 0.5) ends[i] = next;
      }
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const [a, b] = ends, p = along(a, b, t), verdict = segmentVerdict(t, words);
    const col = (v: Pt) => `\\begin{bmatrix} ${fixed(v[0])} \\\\ ${fixed(v[1])} \\end{bmatrix}`.replace(/−/g, "-");
    showCalc(env, words ? [] : [
      `t = ${fixed(t).replace("−", "-")}`,
      `${texColor(POINT, "\\vect{p}")} = (1 - t) \\vect{a} + t \\vect{b} = ${fixed(1 - t).replace("−", "-")} ${col(a)} + ${fixed(t).replace("−", "-")} ${col(b)} = ${texColor(POINT, col(p))}`,
    ]);
    showVerdict(env, verdict.yes, verdict.html, dragged ? "" : hint);

    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    rect.h -= readoutBand(env, [0, 0.5, -0.5, 1.5].flatMap(v => [verdictHTML(segmentVerdict(v, words).html, hint), verdictHTML(segmentVerdict(v, words).html)]));
    const [xr, yr] = equalRanges(XR, YR, rect.w, rect.h);
    const pl = (plot = new Plot2D(s, rect, xr, yr));
    pl.axes();
    // The line through a and b, dashed, past the edges of the view, and the segment between them.
    const far = 40;
    pl.clipped(() => {
      pl.segment(along(a, b, -far), along(a, b, far), GUIDE, 1.5, [7, 6]);
      pl.segment(a, b, BLUE, 4);
    });
    avoidPath(s, [pl.px(...along(a, b, -3)), pl.px(...along(a, b, 4))]);
    for (const q of [a, b]) {
      pl.dot(q[0], q[1], 6.5, INK);
      avoidDot(s, ...pl.px(...q), 6.5);
    }
    pl.dot(p[0], p[1], 6, POINT, !verdict.yes);
    avoidDot(s, ...pl.px(...p), 6);
    // Labels: a and b on the sides away from each other, and p on the side of the line away from them.
    const d: Pt = [b[0] - a[0], b[1] - a[1]], len = Math.hypot(...d) || 1, u: Pt = [d[0] / len, -d[1] / len];
    const [ax, ay] = pl.px(...a), [bx, by] = pl.px(...b), [qx, qy] = pl.px(...p);
    const name = (k: "a" | "b" | "p") => ({ text: names[k][0], tex: names[k][1] });
    pl.label(name("a"), a[0], a[1], INK, [[ax, ay, -u[0], -u[1]], ...pointAnchors(ax, ay)], pointGap(s, 6.5));
    pl.label(name("b"), b[0], b[1], INK, [[bx, by, u[0], u[1]], ...pointAnchors(bx, by)], pointGap(s, 6.5));
    pl.label(name("p"), p[0], p[1], POINT, [[qx, qy, -u[1], u[0]], [qx, qy, u[1], -u[0]]], pointGap(s, 6));
    s.finish();
  };
};
