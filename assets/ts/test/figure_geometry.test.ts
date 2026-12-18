import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import {
  Pt, affineHull, blobBoundary, circlePoints, conicHull, convexHull, distanceToBoundary, dualCone, distanceToPolyline, firstBasisBall,
  intoDisk, intoPolygon, linearSpan, nearestOnBoundary, nearestOnSegment, normalCone, pointInPolygon, scaleAbout, snapToPolygon,
  translate,
} from "../src/figures/geometry";

const square: Pt[] = [[0, 0], [2, 0], [2, 2], [0, 2]];

test("pointInPolygon tells inside from outside", () => {
  assert.equal(pointInPolygon([1, 1], square), true);
  assert.equal(pointInPolygon([0.1, 1.9], square), true);
  assert.equal(pointInPolygon([3, 1], square), false);
  assert.equal(pointInPolygon([1, -0.1], square), false);
  // A nonconvex polygon: an L shape, whose notch is outside.
  const ell: Pt[] = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]];
  assert.equal(pointInPolygon([0.5, 1.5], ell), true);
  assert.equal(pointInPolygon([1.5, 1.5], ell), false);
});

test("nearestOnSegment clamps to the endpoints", () => {
  assert.deepEqual(nearestOnSegment([1, 5], [0, 0], [2, 0]), [1, 0]);
  assert.deepEqual(nearestOnSegment([-3, 1], [0, 0], [2, 0]), [0, 0]);
  assert.deepEqual(nearestOnSegment([9, 9], [0, 0], [2, 0]), [2, 0]);
  // A segment that is a single point.
  assert.deepEqual(nearestOnSegment([1, 1], [0, 0], [0, 0]), [0, 0]);
});

test("distanceToBoundary measures to the nearest edge, from inside or outside", () => {
  assertClose(distanceToBoundary([1, 1], square), 1);
  assertClose(distanceToBoundary([0.25, 1], square), 0.25);
  assertClose(distanceToBoundary([3, 1], square), 1);
  assertClose(distanceToBoundary([3, 3], square), Math.SQRT2);
  assert.deepEqual(nearestOnBoundary([1, 1.75], square), [1, 2]);
});

test("a circle polygon is close to the circle", () => {
  const c = circlePoints([1, -1], 0.5, 360);
  assert.equal(c.length, 360);
  for (const [x, y] of c) assertClose(Math.hypot(x - 1, y + 1), 0.5);
  // The inscribed polygon's edges are within r(1 − cos(π/n)) of the circle.
  assertClose(distanceToBoundary([1, -1], c), 0.5, 0.5 * (1 - Math.cos(Math.PI / 360)) + 1e-12);
});

test("a blob without wobble is a circle, and its boundary stays at the given radius", () => {
  for (const [x, y] of blobBoundary({ center: [0, 0], radius: 2, wobble: [] }, 60)) assertClose(Math.hypot(x, y), 2);
  const b = blobBoundary({ center: [1, 1], radius: 1, wobble: [[2, 0.3, 0]] }, 4);
  // At θ = 0, π/2, π, 3π/2, cos(2θ) is 1, −1, 1, −1.
  assertClose(b[0][0], 2.3);
  assertClose(b[1][1], 1.7);
  assert.equal(pointInPolygon([1, 1], blobBoundary({ center: [1, 1], radius: 1, wobble: [[3, 0.2, 1]] })), true);
});

test("translate and scaleAbout move and resize polygons", () => {
  assert.deepEqual(translate(square, 1, -1)[2], [3, 1]);
  const half = scaleAbout(square, [1, 1], 0.5);
  assert.deepEqual(half[0], [0.5, 0.5]);
  assert.deepEqual(half[2], [1.5, 1.5]);
});

test("firstBasisBall finds the first ball of radius 1/k that fits", () => {
  assert.equal(firstBasisBall(2), 1);
  assert.equal(firstBasisBall(1), 1);       // The open ball of radius 1 fits when the boundary is at distance 1.
  assert.equal(firstBasisBall(0.99), 2);
  assert.equal(firstBasisBall(0.5), 2);
  assert.equal(firstBasisBall(1 / 3), 3);
  assert.equal(firstBasisBall(0.3), 4);
  assert.equal(firstBasisBall(0), Infinity);
  assert.equal(firstBasisBall(-1), Infinity);
});

test("distanceToPolyline measures to the nearest piece, without closing the polyline", () => {
  const ell: Pt[] = [[0, 0], [2, 0], [2, 2]];
  assertClose(distanceToPolyline([1, 1], ell), 1);
  assertClose(distanceToPolyline([3, 1], ell), 1);
  // Nearer the missing closing side, from (2, 2) back to (0, 0), than to the polyline.
  assertClose(distanceToPolyline([0.5, 1.5], ell), 1.5);
  assertClose(distanceToPolyline([1, 1], [[0, 0]]), Math.SQRT2);
  assert.equal(distanceToPolyline([1, 1], []), Infinity);
});

test("convexHull gives the corners counterclockwise, leaving out the points inside and on the sides", () => {
  assert.deepEqual(convexHull([[1, 1], [2, 2], [0, 2], [2, 0], [0, 0], [1, 0]]), [[0, 0], [2, 0], [2, 2], [0, 2]]);
  // Points on one line: the two ends; equal points: one point; no points: none.
  assert.deepEqual(convexHull([[2, 2], [0, 0], [1, 1]]), [[0, 0], [2, 2]]);
  assert.deepEqual(convexHull([[1, 3], [1, 3]]), [[1, 3]]);
  assert.deepEqual(convexHull([]), []);
});

test("affineHull and linearSpan give a point, a line, or the plane", () => {
  assert.deepEqual(affineHull([]), { kind: "empty" });
  assert.deepEqual(affineHull([[1, 2], [1, 2]]), { kind: "point", at: [1, 2] });
  const line = affineHull([[0, 1], [1, 0], [3, -2]]);
  assert.equal(line.kind, "line");
  if (line.kind === "line") {
    assert.deepEqual(line.at, [0, 1]);
    assertClose(line.dir[0], 3 / Math.hypot(3, 3));
    assertClose(line.dir[1], -3 / Math.hypot(3, 3));
  }
  assert.deepEqual(affineHull([[0, 0], [1, 0], [0, 1]]), { kind: "plane" });
  // The span of one point away from the origin is the line through the origin and the point.
  const span = linearSpan([[1, 1]]);
  assert.equal(span.kind, "line");
  if (span.kind === "line") assert.deepEqual(span.at, [0, 0]);
  assert.deepEqual(linearSpan([]), { kind: "point", at: [0, 0] });
  assert.deepEqual(linearSpan([[1, 0], [0, 1]]), { kind: "plane" });
});

test("conicHull gives the origin, a ray, a wedge, a line, a half-plane, or the plane", () => {
  const close = (a: Pt, b: Pt) => { assertClose(a[0], b[0]); assertClose(a[1], b[1]); };
  assert.deepEqual(conicHull([]), { kind: "origin" });
  assert.deepEqual(conicHull([[0, 0]]), { kind: "origin" });
  const ray = conicHull([[1, 1], [2, 2], [0, 0]]);
  assert.equal(ray.kind, "ray");
  if (ray.kind === "ray") close(ray.dir, [Math.SQRT1_2, Math.SQRT1_2]);
  // The points (1, 0) and (0, 1): the quadrant, swept counterclockwise from the first to the second.
  const quadrant = conicHull([[0, 1], [1, 0]]);
  assert.equal(quadrant.kind, "wedge");
  if (quadrant.kind === "wedge") { close(quadrant.from, [1, 0]); close(quadrant.to, [0, 1]); }
  // A wedge across the negative x-axis, swept counterclockwise from the direction of (−1, 1) to that of (−1, −1).
  const back = conicHull([[-1, 1], [-1, -1]]);
  assert.equal(back.kind, "wedge");
  if (back.kind === "wedge") { close(back.from, [-Math.SQRT1_2, Math.SQRT1_2]); close(back.to, [-Math.SQRT1_2, -Math.SQRT1_2]); }
  const line = conicHull([[2, 0], [-1, 0]]);
  assert.equal(line.kind, "line");
  // The x-axis and the point (0, 1): the upper half-plane, the points x such that (0, 1) · x ≥ 0.
  const half = conicHull([[-1, 0], [1, 0], [0, 1]]);
  assert.equal(half.kind, "halfplane");
  if (half.kind === "halfplane") close(half.normal, [0, 1]);
  assert.deepEqual(conicHull([[1, 0], [-1, 1], [-1, -1]]), { kind: "plane" });
});

test("intoDisk and intoPolygon keep a point in a disk, an annulus, or a polygon", () => {
  assert.deepEqual(intoDisk([1, 1], [0, 0], 2), [1, 1]);
  const out = intoDisk([3, 4], [0, 0], 2);
  assertClose(out[0], 1.2);
  assertClose(out[1], 1.6);
  // In the hole of an annulus: out to the inner circle.
  const hole = intoDisk([0.1, 0], [0, 0], 2, 0.5);
  assertClose(hole[0], 0.5);
  assertClose(hole[1], 0);
  assert.deepEqual(intoDisk([0, 0], [0, 0], 2, 0.5), [0.5, 0]);
  assert.deepEqual(intoPolygon([1, 1], square), [1, 1]);
  assert.deepEqual(intoPolygon([3, 1], square), [2, 1]);
});

test("dualCone turns a cone in the plane into its dual cone", () => {
  const close = (a: Pt, b: Pt) => { assertClose(a[0], b[0]); assertClose(a[1], b[1]); };
  assert.deepEqual(dualCone({ kind: "origin" }), { kind: "plane" });
  assert.deepEqual(dualCone({ kind: "plane" }), { kind: "origin" });
  assert.deepEqual(dualCone({ kind: "ray", dir: [1, 0] }), { kind: "halfplane", normal: [1, 0] });
  assert.deepEqual(dualCone({ kind: "halfplane", normal: [0, 1] }), { kind: "ray", dir: [0, 1] });
  const line = dualCone({ kind: "line", dir: [1, 0] });
  assert.equal(line.kind, "line");
  if (line.kind === "line") close(line.dir, [0, 1]);
  // The quadrant is its own dual cone.
  const quadrant = dualCone(conicHull([[1, 0], [0, 1]]));
  assert.equal(quadrant.kind, "wedge");
  if (quadrant.kind === "wedge") { close(quadrant.from, [1, 0]); close(quadrant.to, [0, 1]); }
  // The cone through (2, 1) and (1, 2): its dual cone is between the rays through (2, −1) and (−1, 2).
  const wide = dualCone(conicHull([[2, 1], [1, 2]]));
  assert.equal(wide.kind, "wedge");
  if (wide.kind === "wedge") {
    close(wide.from, [2 / Math.sqrt(5), -1 / Math.sqrt(5)]);
    close(wide.to, [-1 / Math.sqrt(5), 2 / Math.sqrt(5)]);
  }
});

test("normalCone is the origin inside, the outward normal ray on a side, and the wedge of the two normals at a corner", () => {
  // The square [0, 2] × [0, 2], counterclockwise and clockwise.
  for (const poly of [square, [...square].reverse()]) {
    assert.deepEqual(normalCone(poly, [1, 1]), { kind: "origin" });
    const side = normalCone(poly, [2, 1]);
    assert.equal(side.kind, "ray");
    if (side.kind === "ray") { assertClose(side.dir[0], 1); assertClose(side.dir[1], 0); }
    const bottom = normalCone(poly, [0.5, 0]);
    if (bottom.kind === "ray") { assertClose(bottom.dir[0], 0); assertClose(bottom.dir[1], -1); } else assert.fail(bottom.kind);
    // At the corner (2, 2), counterclockwise from the normal of the right side to the normal of the top side.
    const corner = normalCone(poly, [2, 2]);
    assert.equal(corner.kind, "wedge");
    if (corner.kind === "wedge") {
      assertClose(corner.from[0], 1); assertClose(corner.from[1], 0);
      assertClose(corner.to[0], 0); assertClose(corner.to[1], 1);
    }
  }
  // The corner (1.5, 0.5) of the four-sided set on the normal cone page: the normals of its two sides there.
  const c: Pt[] = [[-1.5, -1], [1, -1], [1.5, 0.5], [-0.5, 1.2]];
  const w = normalCone(c, [1.5, 0.5]);
  if (w.kind !== "wedge") assert.fail(w.kind);
  assertClose(w.from[0] / w.from[1], 1.5 / -0.5);
  assert.ok(w.from[0] > 0);
  assertClose(w.to[0] / w.to[1], 0.7 / 2);
  assert.ok(w.to[1] > 0);
});

test("snapToPolygon moves a point onto a nearby corner first, then onto a nearby side", () => {
  assert.deepEqual(snapToPolygon([1.95, 1.9], square, 0.15), [2, 2]);
  assert.deepEqual(snapToPolygon([1.9, 1], square, 0.15), [2, 1]);
  assert.deepEqual(snapToPolygon([1, 1], square, 0.15), [1, 1]);
  // Outside, too.
  assert.deepEqual(snapToPolygon([1, -0.1], square, 0.15), [1, 0]);
});
