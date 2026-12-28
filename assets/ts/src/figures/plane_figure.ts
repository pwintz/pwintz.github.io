// ╭───────────────────────────────────────────────────────────────╮
// │        Sets, curves, and vectors in the plane, or on a line     │
// ╰───────────────────────────────────────────────────────────────╯
// A drawing of shapes in ℝ² (with one scale for both axes), given entirely by the params:
//
//   x, y:        the ranges to show (both are shown in full; the canvas's shape decides the rest).
//   grid:        whether to draw the grid and axes (default true).
//   number_line: draw only the x-axis, as a number line, with ticks at `ticks` (default: evenly spaced).
//   field:       ["f(x, y)", "g(x, y)"], a vector field (such as the right side of ẋ = f, ẏ = g), drawn as
//                short gray arrows of one length; `vars` renames x and y (such as ["q", "p"]).
//   reflect:     whether clicking a line reflects the other shapes across it (animated; clicking it again
//                reflects them back), as for the lines of symmetry of a shape.
//   rotate:      an angle in degrees, such as 90: a button turns the shapes (but not the lines) by it,
//                counterclockwise about `rotate_center` (default the origin), as for rotational symmetry.
//                With `reflect` or `rotate`, a button puts the shapes back.
//   spin:        an angle in degrees, such as 90: the shapes marked `spin: true` turn by it, over and over,
//                counterclockwise about `spin_center` (default the origin): they rest where they start, turn,
//                rest where they end, and start again. A button pauses the turning.
//   drag_hint:   (optional) words for the instruction shown until the reader drags a point, such as "Drag the start of
//                a solution". Without it, the instruction names the labels of the points to drag ("Drag x"), or
//                says "Drag the point" or "Drag the points" when they have no labels.
//   drag_within: (optional) the region that every dragged point stays in unless it has a `within` of its own (as for
//                `within` on a point), such as a box that keeps the points clear of the key.
//   shapes:      a list, drawn in order. Each has one of these keys:
//     disk: [cx, cy, r]        a filled disk; `hole: r0` makes it an annulus. `center: A` puts its center at the point
//                              named A (then cx and cy are ignored).
//     circle: [cx, cy, r]      a circle (`center` as for a disk).
//     polygon: [[x, y], ...]   a filled polygon (each corner a point or the `name` of a point); `fill: false` draws
//                              only its sides. `edges: [c, ...]` draws
//                              each side (from the first corner to the next, and so on) thick, in its own
//                              color (numbers as for `color`), on a neutral fill, so that a symmetry that
//                              moves the sides shows.
//     hull: [A, B, ...]        a hull of the points (each the `name` of a point or a point [x, y]), redrawn as the
//                              reader drags them: with `kind: convex` (the default), the convex hull (a polygon, a
//                              segment, or a point); `kind: conic`, the conical hull (the origin, a ray, a wedge, a
//                              line, a half-plane, or the plane); `kind: dual`, the dual cone of that conical hull, the
//                              vectors that make an angle of at most 90° with each point; `kind: affine`, the affine
//                              hull (a point, a line, or the plane); `kind: span`, the span (the origin, a line through
//                              it, or the plane); `kind: polar`, the polar set, the points y such that x · y ≤ 1 for
//                              each point x (cut off far beyond the view when it is unbounded).
//     normal_cone: C           the normal cone of the convex polygon named C at its point `at` (a point or the `name` of
//                              one), moved to that point: the point itself when it is inside C, the ray along the
//                              outward normal of the side it is on, or, at a corner, the wedge between the outward
//                              normals of the two sides that meet there.
//     curve: ["x(t)", "y(t)"]  a parametric curve, for t in `t: [a, b]` (numbers or formulas such as "2 pi");
//                              `closed: true` joins its ends; `arrow: true` puts an arrowhead at its end,
//                              such as on an arc that shows the direction of a rotation.
//     segment: [[x, y], [x, y]]   (an end can be the `name` of a point instead, such as "A")
//     ray: [[x, y], [x, y]]    the ray from the first point through the second, past the edge of the view (each end
//                              a point or the `name` of a point).
//     line: [[x, y], [dx, dy]] the whole line through a point, in a direction.
//     halfplane: [[x, y], [nx, ny]]  the points p such that (p − (x, y)) · (nx, ny) ≤ 0.
//     vector: [x, y] (from the origin) or [[x0, y0], [x1, y1]] (each end a point or the `name` of a point)
//     point: [x, y]            a dot; `open: true` for a hollow one. `name: B` lets other shapes use it in place of
//                              coordinates, and `drag: true` lets the reader drag it (within the view; with
//                              `within: D`, only within the disk, annulus, or polygon named D, or within the polygon
//                              `within: [[x, y], ...]`; and, with `away_from: A`, never onto the point named A), with
//                              an instruction until they do. With `snap_to: C`, a dragged point that comes near a
//                              corner or a side of the polygon named C lands exactly on it. `point: A` (a name) is a dot at the point named A, after
//                              the shape's `map` and `shift`, such as the image of a dragged point under a map; with
//                              its own `name`, later shapes can use it too.
//     interval: [a, b]         a thick segment on the x-axis (or at `height` above it), with `ends`
//                              such as "[)" (filled or hollow dots; a space for none).
//     trajectory: [x0, y0]     the solution of the `field` from (x0, y0) (or from the point named A, for
//                              `trajectory: A`, which follows it as it is dragged), for the time `t: T` (negative
//                              for backward in time), with an arrowhead showing its direction.
//   and, optionally:
//     open:     for a disk, polygon, or half-plane, a dashed boundary (the set doesn't contain it).
//     color:    a number, choosing from the colors of ./function_plot.ts (default 0, blue; 6 is gray, 9 is black).
//     dash:     dash the curve, segment, line, or circle.
//     label:    TeX, placed beside the shape, or at `label_at: [x, y]`. With `words: true`, the label is
//               words instead, in the page's font, like the text around the figure.
//     label_side: where the label goes from its point (the shape's, or `label_at`): "center" (on it), or a
//               side: "n", "s", "e", "w", "ne", "nw", "se", or "sw" (above, below, right, left, …). Without
//               it, the label takes the first side that is clear, trying up-right first.
//     key:      TeX (or words in \text{}), naming the shape in a key in a corner of the figure, with its color: for a
//               shape that moves as the reader drags points, where a label beside it could land on other shapes.
//     key_order: a number placing the shape's entry in the key (default 0; lower first, ties in listed order), such
//               as 1 to list a hull after the set S that it is made from while still drawing it under the points.
//     map:      [[a, b], [c, d]], to draw the image of the shape under the linear map with this matrix.
//     shift:    [dx, dy], or the name of a point, to move the shape by it (after its `map`), such as for the image
//               of a shape under a rotation followed by a translation by a dragged point.
//     spin:     true, to turn the shape (after its `map`) with the figure's `spin`.

import { PlotLabel, SPAN_COLOR, SPAN_GRID, Vec3, gridStep, tickLabel, ticks } from "../common/scene3d";
import { FnN, parseFormula, parseFormulaIn } from "./expression";
import { PLOT_COLORS } from "./function_plot";
import { ConicHull, Pt, affineHull, circlePoints, conicHull, convexHull, dualCone, intoDisk, intoPolygon, linearSpan, normalCone, snapToPolygon } from "./geometry";
import { addAnimation } from "./animation";
import { AXIS_COLOR } from "./plot2d";
import { KeySymbol, pointGap, Widget, addButton, anchorsAround, labelFont, pointAnchors, showInstruction, showKey, showReadout, sideDirection, texHTML } from "./widget";
import { enableDrag } from "../common/drag_points";

type Matrix = [[number, number], [number, number]];
// The radius of a point's dot, in pixels.
const DOT = 5;

export interface ShapeSpec {
  disk?: [number, number, number]; hole?: number; center?: string;
  circle?: [number, number, number];
  polygon?: (Pt | string)[]; fill?: boolean; edges?: number[];
  hull?: (Pt | string)[]; kind?: HullKind;
  normal_cone?: string; at?: Pt | string;
  curve?: [string, string]; t?: [number | string, number | string] | number; closed?: boolean; samples?: number; arrow?: boolean;
  segment?: [Pt | string, Pt | string];
  ray?: [Pt | string, Pt | string];
  line?: [Pt, Pt];
  halfplane?: [Pt, Pt];
  vector?: Pt | string | [Pt | string, Pt | string];
  point?: Pt | string; name?: string; drag?: boolean; away_from?: string; within?: string | Pt[]; snap_to?: string;
  interval?: [number, number]; ends?: string; height?: number;
  trajectory?: Pt | string;
  open?: boolean; color?: number; dash?: boolean; label?: string; label_at?: Pt; label_side?: string; map?: Matrix; words?: boolean;
  key?: string; key_order?: number; shift?: Pt | string;
  spin?: boolean;
}

/** The shapes named in the key, by `key_order` (0 by default), and otherwise in the order they are listed. */
export function keyedShapes<S extends { key?: string; key_order?: number }>(shapes: S[]): S[] {
  return shapes.filter(sh => sh.key).sort((s1, s2) => (s1.key_order ?? 0) - (s2.key_order ?? 0));
}

/** Which hull of its points a `hull` shape draws. */
export type HullKind = "convex" | "conic" | "dual" | "affine" | "span" | "polar";

/** The seconds that a spinning shape rests where it starts, turns, and rests where it ends, in one cycle. */
export const SPIN_TIMES = { start: 0.6, turn: 1.6, end: 1.8 };

/**
 * The angle by which a spinning shape is turned at `time` seconds into the animation, for a turn by `total`: 0 while it
 * rests at the start, easing to `total` while it turns, and `total` while it rests at the end, repeating.
 */
export function spinAngle(time: number, total: number): number {
  const { start, turn, end } = SPIN_TIMES;
  const t = ((time % (start + turn + end)) + start + turn + end) % (start + turn + end);
  if (t <= start) return 0;
  if (t >= start + turn) return total;
  const u = (t - start) / turn;
  return total * u * u * (3 - 2 * u);
}

/** An affine map p ↦ m p + b. */
export interface Affine { m: Matrix; b: Pt }
export const IDENTITY: Affine = { m: [[1, 0], [0, 1]], b: [0, 0] };

export const applyAffine = (a: Affine, p: Pt): Pt => {
  const [x, y] = applyMap(a.m, p);
  return [x + a.b[0], y + a.b[1]];
};

/** The reflection across the line through q in the direction d. */
export function reflectionAcross(q: Pt, d: Pt): Affine {
  const n = d[0] * d[0] + d[1] * d[1];
  const m: Matrix = [[(2 * d[0] * d[0]) / n - 1, (2 * d[0] * d[1]) / n], [(2 * d[0] * d[1]) / n, (2 * d[1] * d[1]) / n - 1]];
  const mq = applyMap(m, q);
  return { m, b: [q[0] - mq[0], q[1] - mq[1]] };
}

/** The rotation by the angle t (in radians, counterclockwise) about the point c. */
export function rotationAbout(c: Pt, t: number): Affine {
  const m: Matrix = [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]];
  const mc = applyMap(m, c);
  return { m, b: [c[0] - mc[0], c[1] - mc[1]] };
}

/** The map `outer` after `inner`: p ↦ outer(inner(p)). */
export function composeAffine(outer: Affine, inner: Affine): Affine {
  const [[a, b], [c, d]] = outer.m, [[e, f], [g, h]] = inner.m;
  return { m: [[a * e + b * g, a * f + b * h], [c * e + d * g, c * f + d * h]], b: applyAffine(outer, inner.b) };
}

/**
 * The map a fraction t of the way from `from` to `to`, entry by entry. Between a shape and its mirror image, the shape
 * squeezes onto the mirror and opens out on the other side, as if it turned over.
 */
export function lerpAffine(from: Affine, to: Affine, t: number): Affine {
  const l = (x: number, y: number) => x + (y - x) * t;
  return {
    m: [[l(from.m[0][0], to.m[0][0]), l(from.m[0][1], to.m[0][1])], [l(from.m[1][0], to.m[1][0]), l(from.m[1][1], to.m[1][1])]],
    b: [l(from.b[0], to.b[0]), l(from.b[1], to.b[1])],
  };
}

/** The distance from p to the line through q in the direction d. */
export function distanceToLine(p: Pt, q: Pt, d: Pt): number {
  return Math.abs((p[0] - q[0]) * d[1] - (p[1] - q[1]) * d[0]) / Math.hypot(d[0], d[1]);
}

/** The image of a point under the linear map with matrix m (or the point itself, without one). */
export const applyMap = (m: Matrix | undefined, [x, y]: Pt): Pt =>
  m ? [m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y] : [x, y];

/** A number given as a number or as a formula without variables, such as "2 pi". */
export function constantValue(v: number | string): number {
  return typeof v === "number" ? v : parseFormula(v)(0);
}

/**
 * The polar set {y : x · y ≤ 1 for each of the points x} as a polygon: the square of half-width `far` about the origin,
 * cut down to the half-plane x · y ≤ 1 of each point x (a point at the origin cuts nothing off).
 */
export function polarRegion(points: Pt[], far: number): Pt[] {
  let region: Pt[] = [[-far, -far], [far, -far], [far, far], [-far, far]];
  for (const q of points) {
    const n2 = q[0] * q[0] + q[1] * q[1];
    if (n2 < 1e-12) continue;
    region = clipHalfPlane(region, [q[0] / n2, q[1] / n2], q);
  }
  return region;
}

/**
 * Where to put a label in the direction `d` from the point `q`, inside the view from `lo` to `hi`: 0.3 of the view's
 * smaller side from q, or, nearer the view's edge, a little over halfway to it. Null when there is no direction, or
 * when q is too near the edge (or outside the view) in that direction.
 */
export function labelSpotAlong(q: Pt, d: Pt | null, lo: Pt, hi: Pt): Pt | null {
  const len = d ? Math.hypot(d[0], d[1]) : 0;
  if (!d || len < 1e-12) return null;
  const u: Pt = [d[0] / len, d[1] / len];
  const size = Math.min(hi[0] - lo[0], hi[1] - lo[1]);
  // How far q is from the view's edge in the direction u.
  const edge = Math.min(...[0, 1].map(k => (u[k] > 1e-12 ? (hi[k] - q[k]) / u[k] : u[k] < -1e-12 ? (lo[k] - q[k]) / u[k] : Infinity)));
  const reach = Math.min(0.3 * size, 0.55 * edge);
  return reach > 0.08 * size ? [q[0] + u[0] * reach, q[1] + u[1] * reach] : null;
}

/**
 * The part of the polygon `poly` where (p − a) · n ≤ 0 (Sutherland–Hodgman clipping by one edge).
 */
export function clipHalfPlane(poly: Pt[], a: Pt, n: Pt): Pt[] {
  const side = (p: Pt) => (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1];
  const out: Pt[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const sp = side(p), sq = side(q);
    if (sp <= 0) out.push(p);
    if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) {
      const t = sp / (sp - sq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return out;
}

/** The view's half-width in world units such that the ranges x and y both fit on a w × h canvas. */
export function fitExtent(x: [number, number], y: [number, number], w: number, h: number): number {
  const m = Math.min(w, h);
  return Math.max(((x[1] - x[0]) / 2) * (m / w), ((y[1] - y[0]) / 2) * (m / h));
}

/** A color with the given opacity, from "#rrggbb". */
export function translucent(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/**
 * The solution of ẋ = f(x) in ℝ² from x0 for the time T (backward if T < 0), by the Runge–Kutta
 * method with steps of h, stopping early if it leaves the disk of radius `bound`.
 */
export function integrate(f: (p: Pt) => Pt, x0: Pt, T: number, h = 0.01, bound = 1e3): Pt[] {
  const n = Math.ceil(Math.abs(T) / h), dt = T / Math.max(1, n);
  const pts: Pt[] = [x0];
  let [x, y] = x0;
  for (let i = 0; i < n; i++) {
    const k1 = f([x, y]);
    const k2 = f([x + (dt / 2) * k1[0], y + (dt / 2) * k1[1]]);
    const k3 = f([x + (dt / 2) * k2[0], y + (dt / 2) * k2[1]]);
    const k4 = f([x + dt * k3[0], y + dt * k3[1]]);
    x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y) || Math.hypot(x, y) > bound) break;
    pts.push([x, y]);
  }
  return pts;
}

const v3 = ([x, y]: Pt): Vec3 => [x, y, 0];
const DASH = [7, 5];

/**
 * Where a dragged point goes: the pointer's place, kept inside the view, in the region that `within` gives the nearest
 * point of (if given), and at least 0.3 from `away` (if given).
 */
export function dragTo(q: Pt, xRange: [number, number], yRange: [number, number], away: Pt | null, within?: (q: Pt) => Pt): Pt {
  const margin = 0.02 * Math.min(xRange[1] - xRange[0], yRange[1] - yRange[0]);
  let r: Pt = [Math.min(xRange[1] - margin, Math.max(xRange[0] + margin, q[0])), Math.min(yRange[1] - margin, Math.max(yRange[0] + margin, q[1]))];
  if (within) r = within(r);
  if (away) {
    const d: Pt = [r[0] - away[0], r[1] - away[1]], len = Math.hypot(d[0], d[1]), min = 0.3;
    if (len < min) r = len === 0 ? [away[0] + min, away[1]] : [away[0] + (d[0] * min) / len, away[1] + (d[1] * min) / len];
    // Pushed off the region (such as off a cone, from its apex), back to the region's nearest point.
    if (within) r = within(r);
  }
  return r;
}

/**
 * The map to the nearest point of the region that a dragged point stays in: the disk, annulus, or polygon `within`
 * names among the shapes, or the polygon with the corners `within`. Null when there is no such region.
 */
export function regionOf(within: string | Pt[] | undefined, shapes: ShapeSpec[]): ((q: Pt) => Pt) | null {
  if (Array.isArray(within)) return within.length >= 3 ? q => intoPolygon(q, within) : null;
  const sh = within === undefined ? undefined : shapes.find(s => s.name === within && !s.point);
  if (sh?.disk) {
    const [cx, cy, r] = sh.disk;
    return q => intoDisk(q, [cx, cy], r, sh.hole ?? 0);
  }
  if (sh?.polygon && sh.polygon.every(c => Array.isArray(c))) {
    const poly = sh.polygon as Pt[];
    return q => intoPolygon(q, poly);
  }
  return null;
}

/**
 * The first stretch of the path that is in the box from `lo` to `hi`: the indices [i, j) of its points (with i = j = the
 * path's length when no point is in the box), such as for putting an arrowhead where the reader can see it.
 */
export function firstStretchIn(pts: Pt[], lo: ArrayLike<number>, hi: ArrayLike<number>): [number, number] {
  const inBox = (q: Pt) => q[0] >= lo[0] && q[0] <= hi[0] && q[1] >= lo[1] && q[1] <= hi[1];
  let i = pts.findIndex(inBox);
  if (i < 0) i = pts.length;
  let j = i;
  while (j < pts.length && inBox(pts[j])) j++;
  return [i, j];
}

/** The symbol of a shape in the key: a dot for a point, a square for a region, and a line (dashed or not) for the rest. */
export function keySymbol(sh: ShapeSpec): KeySymbol {
  if (sh.point !== undefined) return { symbol: sh.open ? "○" : "●" };
  if (sh.disk || sh.halfplane || sh.hull || sh.normal_cone || (sh.polygon && sh.fill !== false)) return { symbol: "■" };
  return { line: sh.dash ? "dashed" : "solid" };
}

/**
 * The instruction shown until the reader drags a point: the figure's own words (`hint`), or "Drag" and the points'
 * labels (as HTML, from `tex`), or, for points without labels, "Drag the point" or "Drag the points".
 */
export function dragInstruction(labels: (string | undefined)[], hint: string | undefined, tex: (s: string) => string): string {
  if (hint) return hint.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  if (labels.length && labels.every(l => l)) return `Drag ${labels.map(l => tex(l!)).join(" or ")}`;
  return labels.length === 1 ? "Drag the point" : "Drag the points";
}

export const planeFigure: Widget = env => {
  const p = env.params;
  const numberLine = p.number_line === true;
  const xRange = (p.x as [number, number] | undefined) ?? [-2, 2];
  const yRange = (p.y as [number, number] | undefined) ?? (numberLine ? [-0.5, 0.5] : [-2, 2]);
  const shapes = (p.shapes as ShapeSpec[] | undefined) ?? [];
  // Reflecting the shapes across a clicked line, or rotating them with a button: the map applied to every shape but
  // the lines once they arrive (`to`), the way there from where they were while it is animated (`path`), and the line
  // under the pointer. A click during an animation acts on where the shapes are headed, not where they are now.
  const mirrors = p.reflect === true ? shapes.filter(sh => sh.line) : [];
  const turn = typeof p.rotate === "number" ? (p.rotate * Math.PI) / 180 : 0;
  let to = IDENTITY, path: ((t: number) => Affine) | null = null, started = 0, hovered: ShapeSpec | null = null;
  const DURATION = 700;
  const moving = () => {
    if (!path) return to;
    const t = Math.min(1, (performance.now() - started) / DURATION);
    if (t >= 1) { path = null; return to; }
    return path(t * t * (3 - 2 * t));
  };
  const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /** Moves the shapes to `next`, along `way` (from the current map, at t = 0, to `next`, at t = 1). */
  const animateTo = (next: Affine, way: (from: Affine) => (t: number) => Affine) => {
    const from = moving();
    spin = null;
    to = next;
    if (reduce) { path = null; env.redraw(); return; }
    path = way(from);
    started = performance.now();
    const step = () => { env.redraw(); if (path) requestAnimationFrame(step); };
    step();
  };
  // A rotation under way: the shapes are the map `base` turned by `angle(t)`, which reaches `total` at t = 1.
  let spin: { base: Affine; total: number; angle: (t: number) => number } | null = null;
  if (turn) {
    const c = (p.rotate_center as Pt | undefined) ?? [0, 0];
    const degrees = Math.abs(p.rotate as number);
    addButton(env, `Rotate ${degrees}° ${turn > 0 ? "counterclockwise" : "clockwise"}`, () => {
      // During a rotation, the turn is added to it: the shapes keep turning from where they are now to the end of
      // both turns. Otherwise, they turn from where they are headed.
      const t = path && spin ? Math.min(1, (performance.now() - started) / DURATION) : 1;
      const now = spin && path ? spin.angle(t * t * (3 - 2 * t)) : 0;
      const base = spin && path ? spin.base : to;
      const total = (spin && path ? spin.total : 0) + turn;
      const next = composeAffine(rotationAbout(c, total), base);
      animateTo(next, () => u => composeAffine(rotationAbout(c, now + (total - now) * u), base));
      spin = { base, total, angle: u => now + (total - now) * u };
    });
  }
  if (turn || mirrors.length) {
    addButton(env, "Reset", () => animateTo(IDENTITY, from => t => lerpAffine(from, IDENTITY, t)));
  }
  if (mirrors.length) {
    // The line within a few pixels of the pointer, if any.
    const near = (e: PointerEvent): ShapeSpec | null => {
      const r = env.canvas.getBoundingClientRect();
      const q = env.scene.unproject2D(e.clientX - r.left, e.clientY - r.top);
      const best = mirrors.map(sh => ({ sh, d: distanceToLine(q, sh.line![0], sh.line![1]) * env.scene.pxPerUnit }))
        .reduce((a, b) => (b.d < a.d ? b : a));
      return best.d <= 10 ? best.sh : null;
    };
    env.canvas.addEventListener("pointermove", e => {
      const h = near(e);
      env.canvas.style.cursor = h ? "pointer" : "";
      if (h !== hovered) { hovered = h; env.redraw(); }
    });
    env.canvas.addEventListener("pointerleave", () => { if (hovered) { hovered = null; env.redraw(); } });
    env.canvas.addEventListener("pointerdown", e => {
      const mirror = near(e);
      if (!mirror) return;
      const next = composeAffine(reflectionAcross(mirror.line![0], mirror.line![1]), to);
      animateTo(next, from => t => lerpAffine(from, next, t));
    });
  }
  // Turning the shapes marked `spin`, over and over.
  const spinTotal = typeof p.spin === "number" ? (p.spin * Math.PI) / 180 : 0;
  const spinCenter = (p.spin_center as Pt | undefined) ?? [0, 0];
  let spinTime = 0;
  if (spinTotal) addAnimation(env, dt => { spinTime += dt; });
  // The vector field, if any.
  let field: ((q: Pt) => Pt) | null = null;
  if (Array.isArray(p.field)) {
    try {
      const vars = (p.vars as string[] | undefined) ?? ["x", "y"];
      const [f, g] = (p.field as string[]).map(src => parseFormulaIn(src, vars)) as [FnN, FnN];
      field = q => [f(q), g(q)];
    } catch (e) {
      console.warn(`Plane figure: ${(e as Error).message}`);
    }
  }
  // Named points, where they are now (dragged or not), for the shapes that use them in place of coordinates.
  // (A point given by a name, such as the image of a dragged point under a map, is placed in each frame; see `follow`.)
  const named = new Map<string, Pt>();
  for (const sh of shapes) if (Array.isArray(sh.point) && sh.name) named.set(sh.name, [...sh.point] as Pt);
  const pointAt = (ref: Pt | string): Pt => (typeof ref === "string" ? named.get(ref) ?? [0, 0] : ref);
  /** The corners of the polygon named `name` (as they are now, for corners that are named points), or null. */
  const polygonNamed = (name: string): Pt[] | null => {
    const sh = shapes.find(c => c.name === name && c.polygon);
    return sh ? sh.polygon!.map(pointAt) : null;
  };
  const draggable = shapes.filter(sh => Array.isArray(sh.point) && sh.name && sh.drag);
  let dragged = false;
  if (draggable.length) {
    const regions = new Map(draggable.map(sh => [sh, regionOf(sh.within ?? (p.drag_within as string | Pt[] | undefined), shapes) ?? undefined]));
    enableDrag<ShapeSpec>(env.canvas, {
      pick: (x, y) => {
        let best: ShapeSpec | null = null, bestD = 18;
        for (const sh of draggable) {
          const [px, py] = env.scene.project(v3(named.get(sh.name!)!));
          const d = Math.hypot(px - x, py - y);
          if (d < bestD) { best = sh; bestD = d; }
        }
        return best;
      },
      move: (sh, x, y) => {
        const away = sh.away_from ? named.get(sh.away_from) ?? null : null;
        let q = dragTo(env.scene.unproject2D(x, y), xRange, yRange, away, regions.get(sh));
        // Onto a corner or a side of a polygon, within a few pixels of it.
        const onto = sh.snap_to ? polygonNamed(sh.snap_to) : null;
        if (onto) q = snapToPolygon(q, onto, 12 / env.scene.pxPerUnit);
        named.set(sh.name!, q);
        dragged = true;
        env.redraw();
      },
    });
  }
  // Trajectories, computed again only when their start moves.
  const trajectories = new Map<ShapeSpec, { from: Pt; pts: Pt[] }>();
  const trajectoryOf = (sh: ShapeSpec): Pt[] => {
    if (!field || sh.trajectory === undefined) return [];
    const from = pointAt(sh.trajectory), had = trajectories.get(sh);
    if (had && had.from[0] === from[0] && had.from[1] === from[1]) return had.pts;
    const bound = 20 * Math.max(...xRange.map(Math.abs), ...yRange.map(Math.abs));
    const pts = integrate(field, from, typeof sh.t === "number" ? sh.t : 10, 0.01, bound);
    trajectories.set(sh, { from: [...from] as Pt, pts });
    return pts;
  };
  const keyed = keyedShapes(shapes);
  // Curves, computed once.
  const curvePoints = new Map<ShapeSpec, Pt[]>();
  for (const sh of shapes) {
    if (!sh.curve) continue;
    try {
      const fx = parseFormula(sh.curve[0], "t"), fy = parseFormula(sh.curve[1], "t");
      const [a, b] = (Array.isArray(sh.t) ? sh.t : [0, 1]).map(constantValue);
      const n = sh.samples ?? 600;
      curvePoints.set(sh, Array.from({ length: n + 1 }, (_, i): Pt => { const t = a + ((b - a) * i) / n; return [fx(t), fy(t)]; })
        .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
    } catch (e) {
      console.warn(`Plane figure: ${(e as Error).message}`);
    }
  }

  return () => {
    const s = env.scene, ctx = () => s.ctx;
    const rect = env.canvas.getBoundingClientRect();
    const extent = fitExtent(xRange, yRange, rect.width || 1, rect.height || 1);
    const center: Pt = [(xRange[0] + xRange[1]) / 2, (yRange[0] + yRange[1]) / 2];
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [center[0], center[1], 0], extent });
    // With every tick labeled, so that coordinates can be read off.
    if (p.grid !== false && !numberLine) s.gridAndAxes(SPAN_GRID, true);
    if (numberLine) drawNumberLine();
    const box: Pt[] = [[s.lo[0], s.lo[1]], [s.hi[0], s.lo[1]], [s.hi[0], s.hi[1]], [s.lo[0], s.hi[1]]];
    const far = 4 * (s.hi[0] - s.lo[0] + s.hi[1] - s.lo[1]);

    if (field) drawField(field);

    const placed = moving();
    // The shape's own map and shift, then the reflections so far (the lines themselves stay put).
    const shapeMap = (sh: ShapeSpec) => {
      const spun = sh.spin && spinTotal ? rotationAbout(spinCenter, spinAngle(spinTime, spinTotal)) : IDENTITY;
      const by = sh.shift === undefined ? null : pointAt(sh.shift);
      const moved = (q: Pt): Pt => {
        const r = applyMap(sh.map, q);
        return by ? [r[0] + by[0], r[1] + by[1]] : r;
      };
      return (q: Pt) => (sh.line ? moved(q) : applyAffine(placed, applyAffine(spun, moved(q))));
    };
    // The points given by names (such as the image of a dragged point), in order, before the shapes that use them.
    for (const sh of shapes) if (typeof sh.point === "string" && sh.name) named.set(sh.name, shapeMap(sh)(pointAt(sh.point)));
    // In a figure whose points the reader drags, the labels go on after all the shapes, so that each keeps clear of
    // every line and dot wherever the points are (a label placed first can't keep clear of what is drawn after it).
    const labelsLater: (() => void)[] = [];
    for (const sh of shapes) {
      const color = PLOT_COLORS[(sh.color ?? 0) % PLOT_COLORS.length];
      const fill = translucent(color, 0.2);
      const map = shapeMap(sh);
      const dash = sh.dash ? DASH : [];
      let at: Pt | null = sh.label_at ?? null;
      let anchors: [number, number, number, number][] | null = null;
      // The label's distance from its point, where the shape sets it.
      let gap: number | null = null;
      const label: PlotLabel | null = !sh.label ? null : sh.words ? sh.label : { text: sh.label, tex: sh.label };

      if (sh.disk || sh.circle) {
        const spec = (sh.disk ?? sh.circle)!, r = spec[2];
        const [cx, cy] = sh.center ? pointAt(sh.center) : [spec[0], spec[1]];
        const outer = circlePoints([cx, cy], r, 180).map(map);
        if (sh.disk) {
          const c = ctx();
          c.beginPath();
          trace(outer);
          const inner = sh.hole ? circlePoints([cx, cy], sh.hole, 180).map(map).reverse() : null;
          if (inner) trace(inner);
          c.fillStyle = fill;
          c.fill("evenodd");
          s.path(outer.map(v3), color, 2, sh.open ? DASH : [], true);
          if (inner) s.path(inner.map(v3), color, 2, sh.open ? DASH : [], true);
        } else s.path(outer.map(v3), color, 2.25, dash, true);
        if (!at) at = map([cx + r * Math.SQRT1_2, cy + r * Math.SQRT1_2]);
      } else if (sh.polygon) {
        const pts = sh.polygon.map(pointAt).map(map);
        if (sh.edges) {
          s.polygon(pts.map(v3), SPAN_COLOR);
          pts.forEach((a, i) => {
            const c = PLOT_COLORS[(sh.edges![i % sh.edges!.length] ?? 0) % PLOT_COLORS.length];
            s.line(v3(a), v3(pts[(i + 1) % pts.length]), c, 5);
          });
        } else if (sh.fill === false) s.path(pts.map(v3), color, 2.25, dash, true);
        else s.region(pts.map(v3), fill, color, sh.open === true, 2);
        if (!at) at = pts.reduce((a, b) => (b[0] + b[1] > a[0] + a[1] ? b : a));
      } else if (sh.hull) {
        const pts = sh.hull.map(pointAt).map(map);
        drawHull(pts, sh.kind ?? "convex", color, fill, sh.open === true);
        if (!at && pts.length) {
          // Above its highest point, which is clear of the hull of a bounded set.
          at = pts.reduce((a, b) => (b[1] > a[1] ? b : a));
          const [px, py] = s.project(v3(at));
          anchors = [[px, py, 0, -1], ...anchorsAround(px, py)];
        }
      } else if (sh.normal_cone) {
        const poly = polygonNamed(sh.normal_cone);
        if (poly && sh.at !== undefined) {
          const x = pointAt(sh.at);
          const c = normalCone(poly, x, 1e-7);
          drawCone(c, map(x), color, fill);
          if (!at) {
            // Inside a wedge, along its middle; beside a ray, partway along it; beside the point itself.
            const d: Pt | null = c.kind === "wedge" ? [c.from[0] + c.to[0], c.from[1] + c.to[1]] : c.kind === "ray" ? c.dir : null;
            const q = map(x);
            const there = labelSpotAlong(q, d, [s.lo[0], s.lo[1]], [s.hi[0], s.hi[1]]);
            at = there ?? q;
            // Centered in a wedge; beside a ray; beside the point, clear of its dot (and of the ring around it).
            if (!there) {
              gap = pointGap(s, c.kind === "origin" ? DOT + 4 : DOT);
              const [px, py] = s.project(v3(q));
              anchors = pointAnchors(px, py);
            } else if (c.kind === "wedge" && !sh.label_side) {
              const [px, py] = s.project(v3(there));
              anchors = [[px, py, 0, 0], ...anchorsAround(px, py)];
            }
          }
        }
      } else if (sh.curve) {
        const pts = (curvePoints.get(sh) ?? []).map(map);
        if (pts.length > 1) s.path(pts.map(v3), color, 2.25, dash, sh.closed === true);
        if (sh.arrow && pts.length > 1) arrowhead(pts[pts.length - 2], pts[pts.length - 1], color, 11, true);
        if (!at && pts.length) at = pts[Math.floor(pts.length * 0.8)];
      } else if (sh.trajectory) {
        const pts = trajectoryOf(sh).map(map);
        if (pts.length > 1) {
          s.path(pts.map(v3), color, 2.5, dash);
          drawDot(pts[0], color, false);
          // An arrowhead partway along the first stretch in view, in the direction of motion.
          const [i, j] = firstStretchIn(pts, s.lo, s.hi);
          if (j - i >= 2) {
            const k = Math.min(j - 2, i + Math.floor((j - i) * 0.3));
            arrowhead(pts[k], pts[k + 1], color, 11);
          }
        }
        if (!at && pts.length) at = pts[0];
      } else if (sh.ray) {
        const [a0, b0] = sh.ray.map(pointAt);
        const d: Pt = [b0[0] - a0[0], b0[1] - a0[1]], len = Math.hypot(d[0], d[1]) || 1;
        const a = map(a0), b = map([a0[0] + (far * d[0]) / len, a0[1] + (far * d[1]) / len]);
        s.line(v3(a), v3(b), color, 2.5, dash);
        const [ax, ay] = s.project(v3(a)), [bx, by] = s.project(v3(b));
        s.avoidSegment(ax, ay, bx, by);
      } else if (sh.segment) {
        const [a, b] = sh.segment.map(pointAt).map(map);
        s.line(v3(a), v3(b), color, 2.5, dash);
        if (label && !sh.label_at) { s.segmentLabel(v3(a), v3(b), label, color, false); continue; }
      } else if (sh.line) {
        const [q, d] = sh.line;
        const a = map([q[0] - far * d[0], q[1] - far * d[1]]), b = map([q[0] + far * d[0], q[1] + far * d[1]]);
        // A line that can be clicked is drawn thicker under the pointer.
        s.line(v3(a), v3(b), color, sh === hovered ? 4 : 2.25, dash);
        // Labels (such as of a corner that the line passes through) keep off the line.
        const [ax, ay] = s.project(v3(a)), [bx, by] = s.project(v3(b));
        s.avoidSegment(ax, ay, bx, by);
        if (!at) at = map([q[0] + d[0], q[1] + d[1]]);
      } else if (sh.halfplane) {
        const [a, n] = sh.halfplane;
        const region = clipHalfPlane(box, a, n);
        if (region.length > 2) {
          s.polygon(region.map(v3), fill);
          const d: Pt = [-n[1], n[0]];
          s.line(v3([a[0] - far * d[0], a[1] - far * d[1]]), v3([a[0] + far * d[0], a[1] + far * d[1]]), color, 2, sh.open ? DASH : []);
        }
      } else if (sh.vector) {
        const v = sh.vector;
        // One end (from the origin), [x, y] or a name, or two ends.
        const ends: [Pt | string, Pt | string] = typeof v === "string" || typeof v[0] === "number" ? [[0, 0], v as Pt | string] : (v as [Pt | string, Pt | string]);
        const [from, to] = ends.map(pointAt).map(map);
        s.arrow(v3(from), v3(to), color, 2.5, sh.label_at ? undefined : label ?? undefined);
        if (!sh.label_at) continue;
      } else if (sh.point) {
        // A point given by a name with a name of its own was placed above; one without is placed here.
        const q = typeof sh.point === "string"
          ? (sh.name ? named.get(sh.name)! : map(pointAt(sh.point)))
          : map(sh.name ? named.get(sh.name)! : sh.point);
        drawDot(q, color, sh.open === true);
        if (!at) {
          at = q;
          // Its label outside, away from the middle of the view (such as outside the corner of a polygon).
          const [px, py] = s.project(v3(q)), [mx, my] = s.project(v3(center));
          const out = [px - mx, py - my], len = Math.hypot(out[0], out[1]) || 1;
          // Centered on one side first (the most outward of the four), then on a diagonal.
          const outward = (u: [number, number, number, number][]) => u.sort((p, q) => (q[2] * out[0] + q[3] * out[1] - p[2] * out[0] - p[3] * out[1]) / len);
          const around = pointAnchors(px, py);
          anchors = [...outward(around.slice(0, 4)), ...outward(around.slice(4))];
        }
      } else if (sh.interval) {
        const [a, b] = sh.interval, h = sh.height ?? 0;
        s.line(v3([a, h]), v3([b, h]), color, 5);
        const ends = sh.ends ?? "[]";
        if (ends[0] && ends[0] !== " ") drawDot([a, h], color, ends[0] === "(");
        const last = ends[ends.length - 1];
        if (last && last !== " ") drawDot([b, h], color, last === ")");
        if (!at) {
          at = [(a + b) / 2, h];
          const [px, py] = s.project(v3(at));
          anchors = [[px, py, 0, -1], [px, py, 0.6, -0.8], [px, py, -0.6, -0.8]];
        }
      }
      if (label && at) {
        const [px, py] = s.project(v3(at));
        const dir = sh.label_side ? sideDirection(sh.label_side) : null;
        // On its side; or centered on its spot, and beside the spot while a dragged point is there.
        if (dir) anchors = dir[0] === 0 && dir[1] === 0 && draggable.length ? [[px, py, 0, 0], ...anchorsAround(px, py)] : [[px, py, dir[0], dir[1]]];
        // Clear of a point's dot (of radius DOT), not just of its center.
        const font = sh.words ? `${s.px(15)}px system-ui, sans-serif` : labelFont(s);
        const where = anchors ?? anchorsAround(px, py), away = gap ?? ((sh.point || sh.hull) && !sh.label_at ? pointGap(s, DOT) : 6);
        const place = () => s.labelAway(label, where, color, font, away);
        if (draggable.length) labelsLater.push(place);
        else place();
      }
    }
    for (const place of labelsLater) place();
    s.finish();
    if (draggable.length && !dragged) {
      showInstruction(env, dragInstruction(draggable.map(sh => sh.label), p.drag_hint as string | undefined, t => texHTML(env, t)), "bottom-left");
    } else showReadout(env, "");
    if (keyed.length) {
      showKey(env, keyed.map(sh => ({ ...keySymbol(sh), color: PLOT_COLORS[(sh.color ?? 0) % PLOT_COLORS.length], label: texHTML(env, sh.key!) })));
    }

    /**
     * The hull of the points (see `hull` in the header): a region, a line, a ray, or a point (as a ring around it,
     * so that it shows around a dot drawn there), or, for the whole plane, the view filled.
     */
    function drawHull(pts: Pt[], kind: HullKind, color: string, fill: string, open: boolean): void {
      const O: Pt = [0, 0];
      const line = (a: Pt, b: Pt) => {
        s.line(v3(a), v3(b), color, 2.5);
        const [ax, ay] = s.project(v3(a)), [bx, by] = s.project(v3(b));
        s.avoidSegment(ax, ay, bx, by);
      };
      const plane = () => s.polygon(box.map(v3), fill);
      if (kind === "convex") {
        const h = convexHull(pts);
        if (h.length >= 3) s.region(h.map(v3), fill, color, open, 2);
        else if (h.length === 2) line(h[0], h[1]);
        else if (h.length === 1) ring(h[0], color, fill);
        return;
      }
      if (kind === "conic" || kind === "dual") {
        drawCone(kind === "dual" ? dualCone(conicHull(pts)) : conicHull(pts), O, color, fill);
        return;
      }
      if (kind === "polar") {
        const region = polarRegion(pts, far);
        if (region.length > 2) s.region(region.map(v3), fill, color, open, 2);
        return;
      }
      const flat = kind === "span" ? linearSpan(pts) : affineHull(pts);
      if (flat.kind === "point") ring(flat.at, color, fill);
      else if (flat.kind === "line") line([flat.at[0] - far * flat.dir[0], flat.at[1] - far * flat.dir[1]], [flat.at[0] + far * flat.dir[0], flat.at[1] + far * flat.dir[1]]);
      else if (flat.kind === "plane") plane();
    }

    /**
     * The cone `c` (see ConicHull) with its apex moved to `apex`: a ring around the apex for the cone of the origin
     * alone, a ray, a line, a half-plane, a wedge, or the whole view.
     */
    function drawCone(c: ConicHull, apex: Pt, color: string, fill: string): void {
      const at = (d: Pt, t: number): Pt => [apex[0] + d[0] * t, apex[1] + d[1] * t];
      const line = (a: Pt, b: Pt) => {
        s.line(v3(a), v3(b), color, 2.5);
        const [ax, ay] = s.project(v3(a)), [bx, by] = s.project(v3(b));
        s.avoidSegment(ax, ay, bx, by);
      };
      if (c.kind === "origin") ring(apex, color, fill);
      else if (c.kind === "ray") line(apex, at(c.dir, far));
      else if (c.kind === "line") line(at(c.dir, -far), at(c.dir, far));
      else if (c.kind === "plane") s.polygon(box.map(v3), fill);
      else if (c.kind === "halfplane") {
        const region = clipHalfPlane(box, apex, [-c.normal[0], -c.normal[1]]);
        if (region.length > 2) s.polygon(region.map(v3), fill);
        const d: Pt = [-c.normal[1], c.normal[0]];
        line(at(d, -far), at(d, far));
      } else {
        // The wedge, out to a distance far beyond the view, along an arc of many short sides.
        const a0 = Math.atan2(c.from[1], c.from[0]);
        let a1 = Math.atan2(c.to[1], c.to[0]);
        if (a1 < a0) a1 += 2 * Math.PI;
        const arc = Array.from({ length: 33 }, (_, i): Pt => at([Math.cos(a0 + ((a1 - a0) * i) / 32), Math.sin(a0 + ((a1 - a0) * i) / 32)], far));
        s.polygon([apex, ...arc].map(v3), fill);
        line(apex, arc[0]);
        line(apex, arc[arc.length - 1]);
      }
    }

    /** A ring around the point q, for a hull that is only that point. */
    function ring(q: Pt, color: string, fill: string): void {
      const c = ctx();
      const [x, y] = s.project(v3(q));
      c.beginPath();
      c.arc(x, y, DOT + 4, 0, 2 * Math.PI);
      c.fillStyle = fill;
      c.fill();
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.stroke();
    }

    function trace(pts: Pt[]): void {
      const c = ctx();
      pts.forEach((q, i) => {
        const [x, y] = s.project(v3(q));
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      });
      c.closePath();
    }

    function drawDot(q: Pt, color: string, hollow: boolean): void {
      const c = ctx();
      const [x, y] = s.project(v3(q));
      // Where points move, the labels keep off every dot (see labelsLater).
      if (draggable.length) {
        s.avoidSegment(x - DOT, y, x + DOT, y);
        s.avoidSegment(x, y - DOT, x, y + DOT);
      }
      c.beginPath();
      c.arc(x, y, DOT, 0, 2 * Math.PI);
      c.fillStyle = hollow ? "#fff" : color;
      c.fill();
      if (hollow) {
        c.strokeStyle = color;
        c.lineWidth = 2;
        c.stroke();
      }
    }

    /** An arrowhead pointing from `from` to `to`, centered on `to`, or with its tip at `to` if `tip`. */
    function arrowhead(from: Pt, to: Pt, color: string, size: number, tip = false): void {
      const c = ctx();
      const [ax, ay] = s.project(v3(from));
      let [bx, by] = s.project(v3(to));
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 1e-6) return;
      const ux = (bx - ax) / len, uy = (by - ay) / len;
      if (tip) { bx -= ux * size * 0.5; by -= uy * size * 0.5; }
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(bx + ux * size * 0.5, by + uy * size * 0.5);
      c.lineTo(bx - ux * size * 0.5 - uy * size * 0.45, by - uy * size * 0.5 + ux * size * 0.45);
      c.lineTo(bx - ux * size * 0.5 + uy * size * 0.45, by - uy * size * 0.5 - ux * size * 0.45);
      c.closePath();
      c.fill();
    }

    /** Short arrows of one length on a grid, pointing along the field. */
    function drawField(f: (q: Pt) => Pt): void {
      const c = ctx();
      const spacing = Math.max(26, Math.min(s.width, s.height) / 14);
      const len = spacing * 0.42;
      c.strokeStyle = "rgba(95, 99, 104, 0.55)";
      c.fillStyle = "rgba(95, 99, 104, 0.55)";
      c.lineWidth = 1.2;
      for (let px = spacing / 2; px < s.width; px += spacing) {
        for (let py = spacing / 2; py < s.height; py += spacing) {
          const [u, w] = f(s.unproject2D(px, py));
          const norm = Math.hypot(u, w);
          if (!Number.isFinite(norm)) continue;
          if (norm < 1e-9) { c.beginPath(); c.arc(px, py, 1.5, 0, 2 * Math.PI); c.fill(); continue; }
          // Screen y points down.
          const ux = u / norm, uy = -w / norm;
          const x0 = px - ux * len / 2, y0 = py - uy * len / 2, x1 = px + ux * len / 2, y1 = py + uy * len / 2;
          c.beginPath();
          c.moveTo(x0, y0);
          c.lineTo(x1, y1);
          c.stroke();
          c.beginPath();
          c.moveTo(x1, y1);
          c.lineTo(x1 - ux * 5 - uy * 3, y1 - uy * 5 + ux * 3);
          c.lineTo(x1 - ux * 5 + uy * 3, y1 - uy * 5 - ux * 3);
          c.closePath();
          c.fill();
        }
      }
    }

    function drawNumberLine(): void {
      const c = ctx();
      s.line([s.lo[0], 0, 0], [s.hi[0], 0, 0], AXIS_COLOR, 1.5);
      const values = (p.ticks as number[] | undefined) ?? ticks(xRange[0], xRange[1], gridStep((xRange[1] - xRange[0]) / 2));
      const font = `${s.px(13)}px system-ui, sans-serif`;
      for (const t of values) {
        const [x, y] = s.project([t, 0, 0]);
        c.strokeStyle = AXIS_COLOR;
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(x, y - 6);
        c.lineTo(x, y + 6);
        c.stroke();
        c.textBaseline = "middle";
        s.haloText(tickLabel(t), x, y + s.px(13) * 1.4, AXIS_COLOR, font);
        c.textBaseline = "alphabetic";
      }
    }
  };
};
