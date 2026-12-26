// ╭───────────────────────────────────────────────────────────────╮
// │   Rational numbers as classes of pairs of integers              │
// ╰───────────────────────────────────────────────────────────────╯
// The pairs (p, q) of integers with q ≠ 0 as dots on a grid, with the first entry across and the second up (the row of
// the second entry 0, which holds no pairs, has no dots). The reader drags two pairs, (p, q) (blue) and (r, s) (orange),
// which snap to the dots and skip the empty row. The pairs equivalent to (p, q), the pairs (x, y) with p y = q x, are
// the dots on the line through 0 and (p, q): they are blue, on a faint blue line, and a key names them. A box below the
// grid works out p s and q r and says whether (p, q) ∼ (r, s).
//
// Params (all optional):
//   p, r:   the pairs at the start (default [1, 2] and [3, 6]), as [first entry, second entry].
//   range:  the grid goes from −range to range in each entry (default 6), and farther in the longer direction of the view,
//           as far as the view reaches.

import { OKABE_ITO } from "../common/scene3d";
import { begin2D } from "./kit";
import { dragPoints } from "./plane_arrows";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, showCalc, showInstruction, showKey, texColor, texHTML } from "./widget";

type Pair = [number, number];

/** Whether (p, q) ∼ (r, s): p s = q r. */
export const equivalentPairs = ([p, q]: Pair, [r, s]: Pair) => p * s === q * r;

/**
 * The pairs (x, y) of integers with |x| ≤ xMax, |y| ≤ yMax, and y ≠ 0 that are equivalent to (p, q), from the bottom
 * left.
 */
export function pairsEquivalentTo(pair: Pair, xMax: number, yMax = xMax): Pair[] {
  const out: Pair[] = [];
  for (let y = -yMax; y <= yMax; y++) {
    if (y === 0) continue;
    for (let x = -xMax; x <= xMax; x++) if (equivalentPairs(pair, [x, y])) out.push([x, y]);
  }
  return out;
}

/** An integer as a factor of a product written without a dot: in parentheses unless it is the first factor and not negative. */
const factor = (v: number, first: boolean) => (first && v >= 0 ? String(v) : `(${v})`);

/** The lines of TeX for the box: p s and q r worked out, and whether (p, q) ∼ (r, s). */
export function rationalPairLines(a: Pair, b: Pair, colors: { a: string; b: string } = { a: "#000000", b: "#000000" }): string[] {
  const [p, q] = a, [r, s] = b;
  const A = texColor(colors.a, `(${p}, ${q})`), B = texColor(colors.b, `(${r}, ${s})`);
  const same = equivalentPairs(a, b);
  return [
    `p s = ${factor(p, true)}${factor(s, false)} = ${p * s}`,
    `q r = ${factor(q, true)}${factor(r, false)} = ${q * r}`,
    same ? `p s = q r, \\text{ so } ${A} \\sim ${B}` : `p s \\neq q r, \\text{ so } ${A} \\not\\sim ${B}`,
  ];
}

const FIRST = OKABE_ITO.blue, SECOND = OKABE_ITO.vermillion;
const LATTICE = "rgba(95, 99, 104, 0.45)", CLASS_LINE = "rgba(0, 114, 178, 0.35)";
const DOT = 6;

export const rationalPairs: Widget = env => {
  const p = env.params;
  const range = Math.max(2, Math.round(Number(p.range ?? 6)));
  const start = (v: unknown, fallback: Pair): Pair => {
    const pair = Array.isArray(v) && v.length === 2 ? (v.map(Number) as Pair) : fallback;
    return pair[1] === 0 || pair.some(c => !Number.isInteger(c) || Math.abs(c) > range) ? fallback : pair;
  };
  const points: Record<string, Pair> = { a: start(p.p, [1, 2]), b: start(p.r, [3, 6]) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let plot: Plot2D | null = null;
  // The largest entries of the dots in view (the grid is widened to fill the view).
  let view = { x: range, y: range };
  // The pairs snap to the dots and skip the row y = 0, which holds no pairs: a pair dragged onto it stays where it was.
  dragPoints(env, () => plot!, points, 1, () => {}, () => {}, (_, [x, y]) => (y === 0 || Math.abs(x) > view.x || Math.abs(y) > view.y ? null : [x, y]));
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = begin2D(env);
    const [a, b] = [points.a, points.b];
    showInstruction(env, `Drag ${T(texColor(FIRST, "(p, q)"))} and ${T(texColor(SECOND, "(r, s)"))}`);
    showKey(env, [{ symbol: "●", color: FIRST, label: `pairs equivalent to ${T(texColor(FIRST, "(p, q)"))}` }], "top-right");
    showCalc(env, rationalPairLines(a, b, { a: FIRST, b: SECOND }), "bottom-left");
    // The grid keeps clear of the boxes above and below it, which keep their heights.
    const rect = canvasRect(s, 4, env.calc, env.readout, env.key);
    const lim = range + 0.6;
    const [xr, yr] = equalRanges([-lim, lim], [-lim, lim], rect.w, rect.h);
    const pl = new Plot2D(s, rect, xr, yr);
    plot = pl;
    // The dots fill the view: the grid widened to the view's width (or height), as far as whole dots fit.
    const xMax = Math.floor(xr[1] - 0.3), yMax = Math.floor(yr[1] - 0.3);
    view = { x: xMax, y: yMax };
    pl.axes({ xStep: 1, yStep: 1, avoidTickLabels: true });
    // The line through 0 and (p, q), across the view, and the pairs on it. Labels keep clear of the line (in pieces about
    // 12 pixels long).
    const far = (4 * Math.max(xr[1], yr[1])) / Math.hypot(a[0], a[1]);
    const ends: [number, number][] = [[-far * a[0], -far * a[1]], [far * a[0], far * a[1]]];
    pl.clipped(() => pl.segment(ends[0], ends[1], CLASS_LINE, 3));
    const [e0, e1] = ends.map(e => pl.px(...e));
    const pieces = Math.ceil(Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) / 12);
    for (let i = 0; i < pieces; i++) {
      const t0 = i / pieces, t1 = (i + 1) / pieces;
      s.avoidSegment(e0[0] + t0 * (e1[0] - e0[0]), e0[1] + t0 * (e1[1] - e0[1]), e0[0] + t1 * (e1[0] - e0[0]), e0[1] + t1 * (e1[1] - e0[1]));
    }
    const members = pairsEquivalentTo(a, xMax, yMax);
    for (let y = -yMax; y <= yMax; y++) {
      if (y === 0) continue;
      for (let x = -xMax; x <= xMax; x++) {
        if (!members.some(([mx, my]) => mx === x && my === y)) pl.dot(x, y, 2.5, LATTICE);
      }
    }
    for (const [x, y] of members) pl.dot(x, y, 4.5, FIRST);
    // The two pairs that the reader drags: (r, s) as a ring, so that (p, q) shows through it when they are the same pair.
    pl.dot(a[0], a[1], DOT, FIRST);
    pl.dot(b[0], b[1], DOT + 2, SECOND, true);
    pl.pointLabel({ text: `(p, q) = (${a[0]}, ${a[1]})`, tex: `(p, q) = (${a[0]}, ${a[1]})` }, a[0], a[1], FIRST, DOT);
    pl.pointLabel({ text: `(r, s) = (${b[0]}, ${b[1]})`, tex: `(r, s) = (${b[0]}, ${b[1]})` }, b[0], b[1], SECOND, DOT + 2);
    s.finish();
  };
};
