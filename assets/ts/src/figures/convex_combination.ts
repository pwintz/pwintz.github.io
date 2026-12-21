// ╭───────────────────────────────────────────────────────────────╮
// │   A convex combination of three points of the plane             │
// ╰───────────────────────────────────────────────────────────────╯
// Three points of the plane, the vectors x₁, x₂, x₃ (written with the reader's \vect notation), and their convex
// combination y = θ₁x₁ + θ₂x₂ + θ₃x₃, where the reader sets the weights θ₁, θ₂, θ₃ with three sliders. Each weight, its
// slider, and its vector share a color. The weights stay nonnegative and add up to 1: moving one slider changes the
// slider moved longest ago, and the third one only once that one reaches 0 or 1, so the two sliders that the reader set
// last stay put. The reader can also drag the combination itself, anywhere in the triangle, which sets the weights, and
// drag the three points (they snap to whole numbers). The triangle of all convex combinations is shaded and named in a
// key. A box works out the combination, with the vectors as columns, and the sum of the weights is under the sliders.
//
// Params (all optional):
//   points:  the three points at the start (default [[0, 0], [2, 4], [5, 1]]).
//   theta:   the weights at the start (default [0.25, 0.25, 0.5]); they are scaled to add up to 1.

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO, SPAN_COLOR, SPAN_EDGE } from "../common/scene3d";
import { Pt } from "./geometry";
import { INK, addMathSlider, verdictHTML, avoidAxes, avoidDot, avoidPath, begin2D, clamp, nearestKey } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, pointAnchors, pointGap, showCalc, showKey, showReadout, steadyTex, texColor, texHTML } from "./widget";

/** Weights are kept in whole hundredths, so that they add up to exactly 1. */
const STEPS = 100;

/**
 * The weights (in hundredths, adding up to 100) after weight i is set to v (in hundredths). The change comes out of (or
 * goes into) weight `first` until it reaches 0 (or all that is left), and then the third weight. The widget passes the
 * weight moved longest ago as `first`, so that the two weights the reader set last stay as they are: setting θ₁ and then
 * θ₂ reaches every triple of weights.
 */
export function setWeight(weights: number[], i: number, v: number, first: number): number[] {
  const value = clamp(Math.round(v), 0, STEPS);
  const third = 3 - i - first;
  const next = [...weights];
  next[i] = value;
  // What the other two weights must add up to now, taken first from `first`.
  const rest = STEPS - value;
  next[third] = Math.min(weights[third], rest);
  next[first] = rest - next[third];
  return next;
}

/** Weights (in hundredths, adding up to 100) from numbers that are nonnegative and not all 0 (else equal weights). */
export function normalizeWeights(ws: number[]): number[] {
  const pos = ws.map(w => Math.max(0, Number.isFinite(w) ? w : 0));
  const total = pos[0] + pos[1] + pos[2];
  if (total <= 0) return [34, 33, 33];
  const a = Math.round((STEPS * pos[0]) / total), b = Math.round((STEPS * pos[1]) / total);
  const c = STEPS - a - b;
  // Rounding can leave c at −1; take it from the larger of the others.
  if (c < 0) return a >= b ? [a + c, b, 0] : [a, b + c, 0];
  return [a, b, c];
}

/**
 * The weights (in hundredths, adding up to 100) of the point of the triangle nearest q, as a convex combination of the
 * triangle's corners; null when the corners are on one line.
 */
export function weightsOf(q: Pt, tri: [Pt, Pt, Pt]): number[] | null {
  const [a, b, c] = tri;
  const det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
  if (Math.abs(det) < 1e-9) return null;
  const l2 = ((q[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (q[1] - a[1])) / det;
  const l3 = ((b[0] - a[0]) * (q[1] - a[1]) - (q[0] - a[0]) * (b[1] - a[1])) / det;
  return normalizeWeights([1 - l2 - l3, l2, l3]);
}

/** The convex combination of the points with the weights (in hundredths). */
export function combination(points: Pt[], weights: number[]): Pt {
  const x = points.reduce((t, p, i) => t + (weights[i] / STEPS) * p[0], 0);
  const y = points.reduce((t, p, i) => t + (weights[i] / STEPS) * p[1], 0);
  return [x, y];
}

// Room below the points for the key.
const XR: [number, number] = [-1, 7], YR: [number, number] = [-2.8, 5];
const POINT_R = 6.5, COMBO_R = 6;
// Each weight θᵢ and its vector xᵢ share a color, in the order of the color guide; the combination is black, and the
// triangle of all convex combinations a neutral gray-blue, so that it doesn't compete with them.
const COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen];
const COMBO = INK, HULL_EDGE = SPAN_EDGE, HULL_FILL = SPAN_COLOR;

/** A whole number or a number with 2 decimals, in TeX. */
const num = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : fixed(v)).replace("−", "-");
const colTex = (a: string, b: string) => `\\begin{bmatrix} ${a} \\\\ ${b} \\end{bmatrix}`;
const vecTex = (i: number) => `\\vect{x}_{${i + 1}}`;

export const convexCombination: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const pt = (v: unknown): Pt | null => (Array.isArray(v) && v.length === 2 ? [Number(v[0]), Number(v[1])] : null);
  const given = Array.isArray(env.params.points) ? (env.params.points as unknown[]).map(pt).filter((p): p is Pt => p !== null) : [];
  const points: [Pt, Pt, Pt] = given.length === 3 ? [given[0], given[1], given[2]] : [[0, 0], [2, 4], [5, 1]];
  const start = Array.isArray(env.params.theta) ? (env.params.theta as unknown[]).map(Number) : [0.25, 0.25, 0.5];
  let weights = normalizeWeights(start.length === 3 ? start : [0.25, 0.25, 0.5]);
  let plot: Plot2D | null = null, dragged = false;

  // Moving one slider moves the others; `syncing` keeps those moves from counting as the reader's.
  let syncing = false;
  const sliders: HTMLInputElement[] = [];
  // The sliders, moved longest ago first.
  let moved = [2, 1, 0];
  const sync = () => {
    syncing = true;
    sliders.forEach((s, i) => {
      s.value = String(weights[i] / STEPS);
      s.dispatchEvent(new Event("input"));
    });
    syncing = false;
  };
  for (let i = 0; i < 3; i++) {
    sliders.push(addMathSlider(env, v => texColor(COLORS[i], `\\theta_{${i + 1}} = ${fixed(v)}`), { min: 0, max: 1, step: 0.01, value: weights[i] / STEPS }, v => {
      if (syncing) return;
      moved = [...moved.filter(n => n !== i), i];
      weights = setWeight(weights, i, v * STEPS, moved[0]);
      dragged = true;
      sync();
      env.redraw();
    }));
  }

  type Key = "combo" | 0 | 1 | 2;
  enableDrag<Key>(env.canvas, {
    pick: (px, py) => {
      const p = plot;
      if (!p) return null;
      return nearestKey<Key>([
        { key: "combo", at: p.px(...combination(points, weights)) },
        ...points.map((q, i) => ({ key: i as Key, at: p.px(...q) })),
      ], px, py, 16);
    },
    move: (k, px, py) => {
      if (!plot) return;
      const q = plot.fromPx(px, py);
      if (k === "combo") {
        const w = weightsOf(q, points);
        if (!w) return;
        weights = w;
        sync();
      } else {
        // A point snaps to whole numbers, within the view, and never onto another point.
        const next: Pt = [clamp(Math.round(q[0]), Math.ceil(XR[0]), Math.floor(XR[1])), clamp(Math.round(q[1]), Math.ceil(YR[0]), Math.floor(YR[1]))];
        if (points.some((p, i) => i !== k && p[0] === next[0] && p[1] === next[1])) return;
        points[k] = next;
      }
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const th = weights.map(w => w / STEPS), z = combination(points, weights);
    const w = (v: number) => steadyTex(fixed(v), "0.00");
    const zTex = colTex(steadyTex(fixed(z[0]).replace("−", "-"), "-8.88"), steadyTex(fixed(z[1]).replace("−", "-"), "-8.88"));
    showCalc(env, [
      `\\vect{y} = ${th.map((_, i) => texColor(COLORS[i], `\\theta_{${i + 1}} ${vecTex(i)}`)).join(" + ")}`,
      `= ${th.map((t, i) => texColor(COLORS[i], `${w(t)} ${colTex(num(points[i][0]), num(points[i][1]))}`)).join(" + ")} = ${zTex}`,
    ]);
    // The sum of the weights, under the sliders, with the hint above it until the reader moves something.
    // On three lines, since the panel is narrow.
    const sum = `\\begin{aligned} & ${th.map((_, i) => texColor(COLORS[i], `\\theta_{${i + 1}}`)).join(" + ")} \\\\ & \\quad = ${th.map((t, i) => texColor(COLORS[i], w(t))).join(" + ")} \\\\ & \\quad = 1 \\end{aligned}`;
    showReadout(env, verdictHTML(texHTML(env, sum), dragged ? "" : "Move the sliders, or drag the points."));
    showKey(env, [
      { symbol: "●", color: COMBO, label: `${texHTML(env, "\\vect{y}")}, the convex combination` },
      { symbol: "■", color: HULL_EDGE, label: "all convex combinations" },
    ], "bottom-right");

    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    const [xr, yr] = equalRanges(XR, YR, rect.w, rect.h);
    const pl = (plot = new Plot2D(s, rect, xr, yr));
    pl.axes();
    avoidAxes(s, pl);
    // The points' labels also keep off the axes' tick labels, below the x-axis and left of the y-axis.
    const [ox, oy] = pl.px(0, 0), [lx, ty] = pl.px(xr[0], yr[1]), [rx, by] = pl.px(xr[1], yr[0]);
    s.avoidSegment(lx, oy + s.px(10), rx, oy + s.px(10));
    s.avoidSegment(ox - s.px(10), ty, ox - s.px(10), by);
    pl.polygon(points, HULL_FILL, HULL_EDGE, 1.5);
    avoidPath(s, [...points, points[0]].map(c => pl.px(...c)));
    points.forEach((q, i) => {
      pl.dot(q[0], q[1], POINT_R, COLORS[i]);
      avoidDot(s, ...pl.px(...q), POINT_R);
    });
    pl.dot(z[0], z[1], COMBO_R, COMBO);
    avoidDot(s, ...pl.px(...z), COMBO_R);
    const [zx, zy] = pl.px(...z);
    pl.label({ text: "y", tex: "\\vect{y}" }, z[0], z[1], COMBO, pointAnchors(zx, zy), pointGap(s, COMBO_R));
    // Each point's label on the side away from the middle of the triangle.
    const mid: Pt = [(points[0][0] + points[1][0] + points[2][0]) / 3, (points[0][1] + points[1][1] + points[2][1]) / 3];
    points.forEach((q, i) => {
      const [qx, qy] = pl.px(...q), d: Pt = [q[0] - mid[0], q[1] - mid[1]], len = Math.hypot(...d) || 1;
      pl.label({ text: `x${"₁₂₃"[i]}`, tex: vecTex(i) }, q[0], q[1], COLORS[i],
        [[qx, qy, d[0] / len, -d[1] / len], ...pointAnchors(qx, qy)], pointGap(s, POINT_R));
    });
    s.finish();
  };
};
