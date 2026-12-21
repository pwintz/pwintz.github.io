// ╭───────────────────────────────────────────────────────────────╮
// │   A set C in the plane, two points of C, and the segment        │
// │   between them: does the segment stay in C?                     │
// ╰───────────────────────────────────────────────────────────────╯
// A polygon C, whose corners the reader drags to reshape it (it stays a simple polygon: its sides never cross), and two
// points x and y, which the reader drags inside C (they stay in C). The segment between x and y is blue where it is in C
// and orange where it leaves C. The verdict says whether C is convex: if it isn't, it says whether this segment
// shows it, and otherwise asks the reader to find a segment that does.
//
// With `lambda`, a slider (and a point that the reader drags along the segment) sets λ, and the figure marks the point
// λx + (1 − λ)y, which a box works out, with whether it is in C. Then λ = 1 gives x and λ = 0 gives y.
//
// Params (all optional):
//   corners:  the corners of C at the start (default a convex hexagon).
//   x, y:     the points at the start (default [1.5, 1.2] and [4.2, 3]); a point outside C is moved into it.
//   lambda:   true for the slider for λ and the point λx + (1 − λ)y (default false).
//   value:    λ at the start (default 0.4).

import { enableDrag } from "../common/drag_points";
import { Pt, intoPolygon, nearestOnBoundary, pointInPolygon } from "./geometry";
import { INK, NO, YES, addMathSlider, avoidDot, avoidPath, begin2D, clamp, nearestKey, readoutBand, showVerdict, verdictHTML } from "./kit";
import { along, tNearest } from "./line_segment";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, pointAnchors, pointGap, showCalc, steadyTex, texColor } from "./widget";

/** (a − o) × (b − o): positive when o, a, b turn counterclockwise. */
const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

/** Whether p is in the polygon with its inside, counting the points on its sides (within `tol`) as in it. */
export function inPolygon(p: Pt, poly: Pt[], tol = 1e-9): boolean {
  if (pointInPolygon(p, poly)) return true;
  const q = nearestOnBoundary(p, poly);
  return Math.hypot(q[0] - p[0], q[1] - p[1]) <= tol;
}

/** Whether the segments ab and cd cross or touch. */
export function segmentsMeet(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  const d1 = cross(c, d, a), d2 = cross(c, d, b), d3 = cross(a, b, c), d4 = cross(a, b, d);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  // Touching: an end of one segment on the other.
  const on = (p: Pt, q: Pt, r: Pt) =>
    Math.abs(cross(p, q, r)) < 1e-12 && Math.min(p[0], q[0]) - 1e-12 <= r[0] && r[0] <= Math.max(p[0], q[0]) + 1e-12 &&
    Math.min(p[1], q[1]) - 1e-12 <= r[1] && r[1] <= Math.max(p[1], q[1]) + 1e-12;
  return on(c, d, a) || on(c, d, b) || on(a, b, c) || on(a, b, d);
}

/** Whether the polygon is simple: no two of its sides meet, except neighbors at their shared corner. */
export function isSimplePolygon(poly: Pt[]): boolean {
  const n = poly.length;
  if (n < 3) return false;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const neighbors = j === i + 1 || (i === 0 && j === n - 1);
      if (neighbors) continue;
      if (segmentsMeet(poly[i], poly[(i + 1) % n], poly[j], poly[(j + 1) % n])) return false;
    }
  }
  // Neighboring sides that fold back onto each other overlap along a piece.
  for (let i = 0; i < n; i++) {
    const a = poly[(i + n - 1) % n], b = poly[i], c = poly[(i + 1) % n];
    const u: Pt = [a[0] - b[0], a[1] - b[1]], v: Pt = [c[0] - b[0], c[1] - b[1]];
    if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-12 && u[0] * v[0] + u[1] * v[1] > 0) return false;
  }
  return true;
}

/** Whether a simple polygon is convex: it turns the same way at every corner (a straight corner counts as either way). */
export function isConvexPolygon(poly: Pt[]): boolean {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const c = cross(poly[i], poly[(i + 1) % poly.length], poly[(i + 2) % poly.length]);
    if (Math.abs(c) < 1e-12) continue;
    if (sign === 0) sign = Math.sign(c);
    else if (Math.sign(c) !== sign) return false;
  }
  return true;
}

/** A piece of the segment from a to b, from t0 to t1 (the point (1 − t) a + t b), and whether it is in the polygon. */
export interface Piece { t0: number; t1: number; inside: boolean }

/**
 * The segment from a to b, cut where it crosses the polygon's sides, as pieces in order, each in the polygon or out of it
 * (neighboring pieces that are both in or both out are joined).
 */
export function segmentPieces(a: Pt, b: Pt, poly: Pt[]): Piece[] {
  const ts = [0, 1];
  const d: Pt = [b[0] - a[0], b[1] - a[1]];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], e: Pt = [q[0] - p[0], q[1] - p[1]];
    const den = d[0] * e[1] - d[1] * e[0];
    if (Math.abs(den) < 1e-12) continue;
    const w: Pt = [p[0] - a[0], p[1] - a[1]];
    const t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * d[1] - w[1] * d[0]) / den;
    if (t > 0 && t < 1 && s >= -1e-12 && s <= 1 + 1e-12) ts.push(t);
  }
  ts.sort((m, n) => m - n);
  const pieces: Piece[] = [];
  for (let i = 1; i < ts.length; i++) {
    const [t0, t1] = [ts[i - 1], ts[i]];
    if (t1 - t0 < 1e-12) continue;
    const inside = inPolygon(along(a, b, (t0 + t1) / 2), poly);
    const last = pieces[pieces.length - 1];
    if (last && last.inside === inside) last.t1 = t1;
    else pieces.push({ t0, t1, inside });
  }
  return pieces;
}

/** The verdict: whether C is convex, and (if it isn't) whether the segment between x and y shows it. */
export function convexVerdict(convex: boolean, segmentInside: boolean, lambda = false): { yes: boolean; html: string } {
  if (convex && lambda) return { yes: true, html: "<i>C</i> is convex: <i>λx</i> + (1 − <i>λ</i>)<i>y</i> ∈ <i>C</i> for all <i>x</i>, <i>y</i> ∈ <i>C</i> and every <i>λ</i> ∈ [0, 1]." };
  if (convex) return { yes: true, html: "<i>C</i> is convex: the segment between every two points of <i>C</i> lies in <i>C</i>." };
  if (!segmentInside) return { yes: false, html: "Part of the segment between <i>x</i> and <i>y</i> is outside <i>C</i>, so <i>C</i> is not convex." };
  return { yes: false, html: "<i>C</i> is not convex, but this segment lies in <i>C</i>. Drag <i>x</i> and <i>y</i> to find a segment that leaves <i>C</i>." };
}

const DEFAULT_CORNERS: Pt[] = [[0.5, 0.5], [3, 0], [5.2, 1], [5.4, 3], [3.2, 4.2], [0.6, 3.3]];
const XR: [number, number] = [-0.6, 6.4], YR: [number, number] = [-0.8, 5];
const FILL = "rgba(86, 180, 233, 0.22)", EDGE = "#2878AA";
const POINT_R = 6, CORNER_R = 5;

export const convexSet: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const pt = (v: unknown): Pt | null => (Array.isArray(v) && v.length === 2 ? [Number(v[0]), Number(v[1])] : null);
  const given = Array.isArray(env.params.corners) ? (env.params.corners as unknown[]).map(pt).filter((p): p is Pt => p !== null) : [];
  const corners: Pt[] = given.length >= 3 && isSimplePolygon(given) ? given : DEFAULT_CORNERS.map(p => [...p] as Pt);
  const pts = { x: intoPolygon(pt(env.params.x) ?? [1.5, 1.2], corners), y: intoPolygon(pt(env.params.y) ?? [4.2, 3], corners) };
  const withLambda = env.params.lambda === true;
  let lambda = clamp(Number(env.params.value ?? 0.4), 0, 1), plot: Plot2D | null = null, dragged = false;
  const hint = "Drag <i>x</i> and <i>y</i>, or drag the corners of <i>C</i> to reshape it.";

  /** A point dragged to q, kept in C, on the grid of step 0.1 where that stays in C. */
  const inC = (q: Pt): Pt => {
    const snapped: Pt = [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10];
    return inPolygon(snapped, corners) ? snapped : intoPolygon(q, corners);
  };

  const slider = withLambda
    ? addMathSlider(env, v => `\\lambda = ${fixed(v)}`, { min: 0, max: 1, step: 0.01, value: lambda }, v => { lambda = v; dragged = true; })
    : null;

  type Key = "x" | "y" | "z" | number;
  enableDrag<Key>(env.canvas, {
    pick: (px, py) => {
      const p = plot;
      if (!p) return null;
      const z = along(pts.y, pts.x, lambda);
      return nearestKey<Key>([
        ...(withLambda ? [{ key: "z" as Key, at: p.px(...z) }] : []),
        { key: "x", at: p.px(...pts.x) }, { key: "y", at: p.px(...pts.y) },
        ...corners.map((c, i) => ({ key: i as Key, at: p.px(...c) })),
      ], px, py, 16);
    },
    move: (k, px, py) => {
      if (!plot) return;
      const q = plot.fromPx(px, py);
      dragged = true;
      if (k === "z") {
        lambda = clamp(Math.round(tNearest(pts.y, pts.x, q) * 100) / 100, 0, 1);
        if (slider) { slider.value = String(lambda); slider.dispatchEvent(new Event("input")); }
      } else if (k === "x" || k === "y") pts[k] = inC(q);
      else {
        // A corner moves on the grid, within the view, and only where C stays a simple polygon (its sides don't cross).
        const next: Pt = [clamp(Math.round(q[0] * 10) / 10, XR[0] + 0.2, XR[1] - 0.2), clamp(Math.round(q[1] * 10) / 10, YR[0] + 0.2, YR[1] - 0.2)];
        const trial = corners.map((c, i) => (i === k ? next : c));
        if (!isSimplePolygon(trial)) return;
        corners[k] = next;
        // x and y stay in C.
        pts.x = intoPolygon(pts.x, corners);
        pts.y = intoPolygon(pts.y, corners);
      }
      env.redraw();
    },
  });

  return () => {
    const { x, y } = pts;
    const pieces = segmentPieces(x, y, corners);
    const segmentInside = pieces.every(p => p.inside);
    const convex = isConvexPolygon(corners);
    const verdict = convexVerdict(convex, segmentInside, withLambda);
    const z = along(y, x, lambda), zIn = inPolygon(z, corners, 1e-6);
    if (withLambda) {
      const col = (v: Pt) => `\\begin{bmatrix} ${steadyTex(fixed(v[0]).replace("−", "-"), "8.88")} \\\\ ${steadyTex(fixed(v[1]).replace("−", "-"), "8.88")} \\end{bmatrix}`;
      const zc = zIn ? YES : NO;
      showCalc(env, [
        `\\lambda x + (1 - \\lambda) y = ${fixed(lambda)} ${col(x)} + ${fixed(1 - lambda)} ${col(y)} = ${texColor(zc, col(z))} ${zIn ? "\\in" : "\\notin"} C`,
      ]);
    } else showCalc(env, []);
    showVerdict(env, verdict.yes, verdict.html, dragged ? "" : hint);

    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    const samples = [convexVerdict(true, true, withLambda), convexVerdict(false, false), convexVerdict(false, true)].map(v => v.html);
    rect.h -= readoutBand(env, samples.flatMap(h => [verdictHTML(h, hint), verdictHTML(h)]));
    const [xr, yr] = equalRanges(XR, YR, rect.w, rect.h);
    const pl = (plot = new Plot2D(s, rect, xr, yr));
    pl.axes();
    pl.polygon(corners, FILL, EDGE, 2);
    avoidPath(s, [...corners, corners[0]].map(c => pl.px(...c)));
    // The segment: blue where it is in C and orange (dashed) where it leaves C.
    for (const p of pieces) {
      const a = along(x, y, p.t0), b = along(x, y, p.t1);
      pl.segment(a, b, p.inside ? YES : NO, 4, p.inside ? [] : [8, 5]);
    }
    avoidPath(s, [pl.px(...x), pl.px(...y)]);
    for (const c of corners) {
      pl.dot(c[0], c[1], CORNER_R, EDGE, true);
      avoidDot(s, ...pl.px(...c), CORNER_R);
    }
    for (const q of [x, y]) {
      pl.dot(q[0], q[1], POINT_R, INK);
      avoidDot(s, ...pl.px(...q), POINT_R);
    }
    if (withLambda) {
      pl.dot(z[0], z[1], POINT_R, zIn ? YES : NO, !zIn);
      avoidDot(s, ...pl.px(...z), POINT_R);
    }
    // The labels: x and y on the sides away from each other, and C inside it, near the middle of its corners.
    const d: Pt = [x[0] - y[0], x[1] - y[1]], len = Math.hypot(...d) || 1, u: Pt = [d[0] / len, -d[1] / len];
    const [xx, xy] = pl.px(...x), [yx, yy] = pl.px(...y);
    pl.label({ text: "x", tex: "x" }, x[0], x[1], INK, [[xx, xy, u[0], u[1]], ...pointAnchors(xx, xy)], pointGap(s, POINT_R));
    pl.label({ text: "y", tex: "y" }, y[0], y[1], INK, [[yx, yy, -u[0], -u[1]], ...pointAnchors(yx, yy)], pointGap(s, POINT_R));
    if (withLambda) {
      const [zx, zy] = pl.px(...z);
      pl.label({ text: "λx + (1 − λ)y", tex: "\\lambda x + (1 - \\lambda) y" }, z[0], z[1], zIn ? YES : NO,
        [[zx, zy, -u[1], u[0]], [zx, zy, u[1], -u[0]]], pointGap(s, POINT_R));
    }
    const mid: Pt = [corners.reduce((t, c) => t + c[0], 0) / corners.length, corners.reduce((t, c) => t + c[1], 0) / corners.length];
    const [cx, cy] = pl.px(...mid);
    s.labelAway({ text: "C", tex: "C" }, [[cx, cy, 0, 0], ...pointAnchors(cx, cy)], EDGE, `italic ${s.px(18)}px serif`, 4);
    s.finish();
  };
};

