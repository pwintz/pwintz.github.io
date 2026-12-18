// ╭───────────────────────────────────────────────────────────────╮
// │         Plane geometry for the dictionary's figures            │
// ╰───────────────────────────────────────────────────────────────╯
// Sets in ℝ² are drawn as polygons with many sides: smooth "blobs" for general sets and
// circles for balls. These functions build them and answer the questions the figures ask:
// is a point inside, and how far is it from the boundary (the radius of the largest open ball
// around the point that fits inside)?

export type Pt = [number, number];

/**
 * A smooth, star-shaped set: in the direction at angle θ from `center`, its boundary is at distance
 * radius + Σ amp · cos(k θ + phase). Keep Σ |amp| below `radius` so that the distance stays positive.
 */
export interface Blob {
  center: Pt;
  radius: number;
  wobble: [k: number, amp: number, phase: number][];
}

/** The boundary of the blob as a polygon with `n` vertices, counterclockwise. */
export function blobBoundary(b: Blob, n = 240): Pt[] {
  return Array.from({ length: n }, (_, i): Pt => {
    const t = (2 * Math.PI * i) / n;
    const r = b.radius + b.wobble.reduce((s, [k, amp, phase]) => s + amp * Math.cos(k * t + phase), 0);
    return [b.center[0] + r * Math.cos(t), b.center[1] + r * Math.sin(t)];
  });
}

/** The circle of radius r around c as a polygon with `n` vertices. */
export function circlePoints(c: Pt, r: number, n = 120): Pt[] {
  return Array.from({ length: n }, (_, i): Pt => {
    const t = (2 * Math.PI * i) / n;
    return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
  });
}

/** The polygon moved by (dx, dy). */
export const translate = (poly: Pt[], dx: number, dy: number): Pt[] => poly.map(([x, y]): Pt => [x + dx, y + dy]);

/** The polygon scaled by s about the point c. */
export const scaleAbout = (poly: Pt[], c: Pt, s: number): Pt[] =>
  poly.map(([x, y]): Pt => [c[0] + s * (x - c[0]), c[1] + s * (y - c[1])]);

/** Whether p is strictly inside the polygon (ray casting; points on an edge may go either way). */
export function pointInPolygon(p: Pt, poly: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < xi + ((p[1] - yi) * (xj - xi)) / (yj - yi)) inside = !inside;
  }
  return inside;
}

/** The point of the segment from a to b nearest to p. */
export function nearestOnSegment(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
  return [a[0] + t * dx, a[1] + t * dy];
}

/** The distance from p to the polyline through the points (not closed), or Infinity for an empty one. */
export function distanceToPolyline(p: Pt, points: Pt[]): number {
  if (points.length === 1) return Math.hypot(points[0][0] - p[0], points[0][1] - p[1]);
  let best = Infinity;
  for (let i = 1; i < points.length; i++) {
    const q = nearestOnSegment(p, points[i - 1], points[i]);
    best = Math.min(best, Math.hypot(q[0] - p[0], q[1] - p[1]));
  }
  return best;
}

/** The point of the polygon's boundary nearest to p. */
export function nearestOnBoundary(p: Pt, poly: Pt[]): Pt {
  let best: Pt = poly[0], bestD = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const q = nearestOnSegment(p, poly[i], poly[(i + 1) % poly.length]);
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (d < bestD) { bestD = d; best = q; }
  }
  return best;
}

/** The distance from p to the polygon's boundary. */
export function distanceToBoundary(p: Pt, poly: Pt[]): number {
  const q = nearestOnBoundary(p, poly);
  return Math.hypot(q[0] - p[0], q[1] - p[1]);
}

/** The point of the disk of radius r around c nearest to q (q itself if it is in the disk), leaving out the points closer to c than `hole`. */
export function intoDisk(q: Pt, c: Pt, r: number, hole = 0): Pt {
  const d = Math.hypot(q[0] - c[0], q[1] - c[1]);
  if (d === 0) return hole > 0 ? [c[0] + hole, c[1]] : q;
  const to = Math.min(r, Math.max(hole, d));
  return to === d ? q : [c[0] + ((q[0] - c[0]) * to) / d, c[1] + ((q[1] - c[1]) * to) / d];
}

/** The point of the polygon (with its inside) nearest to q: q itself if it is inside. */
export function intoPolygon(q: Pt, poly: Pt[]): Pt {
  return pointInPolygon(q, poly) ? q : nearestOnBoundary(q, poly);
}

// ── The hulls of finitely many points ──

/** How far from a line (or a ray) a point can be and still count as on it, for figures with coordinates near 1. */
const FLAT = 1e-9;

/** (a − o) × (b − o): positive when o, a, b turn counterclockwise. */
const cross = (o: Pt, a: Pt, b: Pt): number => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

/**
 * The corners of the convex hull of the points, counterclockwise (Andrew's monotone chain), leaving out points on its
 * sides: the two ends when the points are all on one line, and one point when they are all equal.
 */
export function convexHull(points: Pt[]): Pt[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const pts = sorted.filter((p, i) => i === 0 || p[0] !== sorted[i - 1][0] || p[1] !== sorted[i - 1][1]);
  if (pts.length < 3) return pts;
  const chain = (list: Pt[]): Pt[] => {
    const out: Pt[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= FLAT) out.pop();
      out.push(p);
    }
    return out;
  };
  const lower = chain(pts), upper = chain([...pts].reverse());
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

/** A point, a line (through `at`, with the unit direction `dir`), or the whole plane; or nothing. */
export type Flat = { kind: "empty" } | { kind: "point"; at: Pt } | { kind: "line"; at: Pt; dir: Pt } | { kind: "plane" };

/** The affine hull of the points: the smallest point, line, or plane that contains them (nothing for no points). */
export function affineHull(points: Pt[]): Flat {
  if (!points.length) return { kind: "empty" };
  const p0 = points[0];
  let far = p0, farD = 0;
  for (const p of points) {
    const d = Math.hypot(p[0] - p0[0], p[1] - p0[1]);
    if (d > farD) { far = p; farD = d; }
  }
  if (farD <= FLAT) return { kind: "point", at: p0 };
  const dir: Pt = [(far[0] - p0[0]) / farD, (far[1] - p0[1]) / farD];
  const off = points.some(p => Math.abs((p[0] - p0[0]) * dir[1] - (p[1] - p0[1]) * dir[0]) > FLAT);
  return off ? { kind: "plane" } : { kind: "line", at: p0, dir };
}

/** The span of the points: the smallest line or plane through the origin that contains them (the origin, for none). */
export const linearSpan = (points: Pt[]): Flat => affineHull([[0, 0], ...points]);

/**
 * The conical hull of finitely many points in the plane: the origin alone (when no point is away from it), a ray, a
 * wedge (the region swept counterclockwise from the ray along `from` to the ray along `to`, at an angle less than a
 * half-turn), a line, a half-plane (the points x such that n · x ≥ 0, for the unit vector n = `normal`), or the whole
 * plane. Directions are unit vectors.
 */
export type ConicHull =
  | { kind: "origin" } | { kind: "ray"; dir: Pt } | { kind: "wedge"; from: Pt; to: Pt }
  | { kind: "line"; dir: Pt } | { kind: "halfplane"; normal: Pt } | { kind: "plane" };

/** The conical hull of the points: the set of their combinations with nonnegative coefficients (see ConicHull). */
export function conicHull(points: Pt[]): ConicHull {
  const ANGLE = 1e-9, TURN = 2 * Math.PI;
  const angles = points.filter(p => Math.hypot(p[0], p[1]) > FLAT).map(p => Math.atan2(p[1], p[0])).sort((a, b) => a - b);
  if (!angles.length) return { kind: "origin" };
  const unit = (t: number): Pt => [Math.cos(t), Math.sin(t)];
  // The widest gap between neighboring directions, counterclockwise from `angles[after - 1]` to `angles[after]`
  // (the first gap goes around past a whole turn, from the last direction to the first).
  let gap = angles[0] + TURN - angles[angles.length - 1], after = 0;
  for (let i = 1; i < angles.length; i++) {
    if (angles[i] - angles[i - 1] > gap) { gap = angles[i] - angles[i - 1]; after = i; }
  }
  // The directions fill the arc counterclockwise from `end` to `start`, the rest of the turn.
  const end = angles[after], start = angles[(after + angles.length - 1) % angles.length];
  if (gap >= TURN - ANGLE) return { kind: "ray", dir: unit(end) };
  if (gap > Math.PI + ANGLE) return { kind: "wedge", from: unit(end), to: unit(start) };
  if (gap >= Math.PI - ANGLE) {
    // A half-turn from `end` to the opposite direction: the line, and with a direction strictly between, a half-plane.
    const between = angles.some(t => {
      const u = (((t - end) % TURN) + TURN) % TURN;
      return u > ANGLE && u < Math.PI - ANGLE;
    });
    return between ? { kind: "halfplane", normal: unit(end + Math.PI / 2) } : { kind: "line", dir: unit(end) };
  }
  return { kind: "plane" };
}

/**
 * The dual cone {y : x · y ≥ 0 for every x in K} of a convex cone K in the plane (as conicHull gives it): the plane for
 * the origin and the origin for the plane, the half-plane that a ray points into and the ray along a half-plane's inward
 * normal, the line perpendicular to a line, and for a wedge, the wedge between the rays perpendicular to its sides.
 */
export function dualCone(c: ConicHull): ConicHull {
  // A direction turned a quarter-turn counterclockwise (left) or clockwise (right).
  const left = (d: Pt): Pt => [-d[1], d[0]], right = (d: Pt): Pt => [d[1], -d[0]];
  switch (c.kind) {
    case "origin": return { kind: "plane" };
    case "plane": return { kind: "origin" };
    case "ray": return { kind: "halfplane", normal: c.dir };
    case "halfplane": return { kind: "ray", dir: c.normal };
    case "line": return { kind: "line", dir: left(c.dir) };
    case "wedge": return { kind: "wedge", from: right(c.to), to: left(c.from) };
  }
}

/**
 * The normal cone {v : v · (y − x) ≤ 0 for every y in C} of the convex polygon C (corners in either order) at its point
 * x: the origin when x is inside C, the ray along the outward unit normal of the side that x is on, and at a corner, the
 * wedge between the outward normals of the two sides that meet there. Points within `eps` of a side count as on it.
 */
export function normalCone(poly: Pt[], x: Pt, eps = 1e-9): ConicHull {
  const area = poly.reduce((sum, p, i) => sum + cross([0, 0], p, poly[(i + 1) % poly.length]), 0);
  const ccw = area >= 0 ? poly : [...poly].reverse();
  // Counterclockwise, the outside of the side from a to b is on its right.
  const normal = (a: Pt, b: Pt): Pt => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];
  };
  const sides = ccw.map((a, i) => [a, ccw[(i + 1) % ccw.length]] as [Pt, Pt])
    .filter(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]) > FLAT);
  const on = sides.map(([a, b]) => {
    const q = nearestOnSegment(x, a, b);
    return Math.hypot(q[0] - x[0], q[1] - x[1]) <= eps;
  });
  const n = sides.length;
  // A corner: the side that ends there, then the side that starts there.
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (on[i] && on[j]) return { kind: "wedge", from: normal(...sides[i]), to: normal(...sides[j]) };
  }
  const i = on.indexOf(true);
  return i < 0 ? { kind: "origin" } : { kind: "ray", dir: normal(...sides[i]) };
}

/**
 * The point q, moved onto a corner of the polygon within `tol` of it, or else onto a side within `tol` of it, or else
 * left where it is: so that a dragged point can land exactly on a corner or a side.
 */
export function snapToPolygon(q: Pt, poly: Pt[], tol: number): Pt {
  const dist = (a: Pt) => Math.hypot(a[0] - q[0], a[1] - q[1]);
  const corner = poly.reduce((a, b) => (dist(b) < dist(a) ? b : a));
  if (dist(corner) <= tol) return [corner[0], corner[1]];
  const side = nearestOnBoundary(q, poly);
  return dist(side) <= tol ? side : q;
}

/**
 * The first k such that the open ball of radius 1/k around a point lies inside an open set whose
 * boundary is at distance `dist` from the point. The ball of radius r fits when r ≤ dist, since
 * the open ball doesn't contain the points at distance exactly r.
 */
export function firstBasisBall(dist: number): number {
  if (!(dist > 0)) return Infinity;
  // Rounding: 1/k = dist exactly should give k, not k + 1.
  return Math.max(1, Math.ceil(1 / dist - 1e-9));
}
