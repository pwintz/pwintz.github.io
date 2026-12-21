import { test } from "node:test";
import assert from "node:assert/strict";
import { convexVerdict, inPolygon, isConvexPolygon, isSimplePolygon, segmentPieces, segmentsMeet } from "../src/figures/convex_set";

type Pt = [number, number];
const square: Pt[] = [[0, 0], [4, 0], [4, 4], [0, 4]];
// A square with a notch cut into its top side: not convex.
const notched: Pt[] = [[0, 0], [4, 0], [4, 4], [2.5, 4], [2, 1], [1.5, 4], [0, 4]];

test("inPolygon counts the inside and the boundary, but not the outside", () => {
  assert.equal(inPolygon([2, 2], square), true);
  assert.equal(inPolygon([4, 2], square), true);
  assert.equal(inPolygon([0, 0], square), true);
  assert.equal(inPolygon([5, 2], square), false);
  assert.equal(inPolygon([2, 3], notched), false);
  assert.equal(inPolygon([0.5, 3], notched), true);
});

test("segmentsMeet finds crossing and touching segments", () => {
  assert.equal(segmentsMeet([0, 0], [2, 2], [0, 2], [2, 0]), true);
  assert.equal(segmentsMeet([0, 0], [1, 0], [2, 0], [3, 0]), false);
  assert.equal(segmentsMeet([0, 0], [2, 0], [2, 0], [2, 3]), true);
  assert.equal(segmentsMeet([0, 0], [1, 1], [0, 1], [1, 2]), false);
});

test("isSimplePolygon rejects polygons whose sides cross or fold back", () => {
  assert.equal(isSimplePolygon(square), true);
  assert.equal(isSimplePolygon(notched), true);
  // A bow tie: the sides from (0, 0) to (4, 4) and from (4, 0) to (0, 4) cross.
  assert.equal(isSimplePolygon([[0, 0], [4, 4], [4, 0], [0, 4]]), false);
  // A corner dragged back along its side.
  assert.equal(isSimplePolygon([[0, 0], [4, 0], [2, 0], [0, 4]]), false);
  assert.equal(isSimplePolygon([[0, 0], [1, 1]]), false);
});

test("isConvexPolygon tells a convex polygon from a notched one, in either direction around", () => {
  assert.equal(isConvexPolygon(square), true);
  assert.equal(isConvexPolygon([...square].reverse()), true);
  assert.equal(isConvexPolygon(notched), false);
  // A straight corner doesn't count against convexity.
  assert.equal(isConvexPolygon([[0, 0], [2, 0], [4, 0], [4, 4], [0, 4]]), true);
});

test("segmentPieces splits a segment where it leaves the polygon", () => {
  assert.deepEqual(segmentPieces([1, 1], [3, 3], square), [{ t0: 0, t1: 1, inside: true }]);
  // Across the notch at height 3: in, out (between x = 1.5 + 1/6 and 2.5 − 1/6), in.
  const pieces = segmentPieces([0.5, 3], [3.5, 3], notched);
  assert.deepEqual(pieces.map(p => p.inside), [true, false, true]);
  assert.ok(Math.abs(pieces[0].t1 - (1.5 + 1 / 6 - 0.5) / 3) < 1e-9);
  assert.ok(Math.abs(pieces[1].t1 - (2.5 - 1 / 6 - 0.5) / 3) < 1e-9);
  // A segment along a side stays in the closed polygon.
  assert.deepEqual(segmentPieces([0, 0], [4, 0], square).map(p => p.inside), [true]);
});

test("convexVerdict: convex, a segment that leaves, or a segment that stays in a set that isn't convex", () => {
  assert.equal(convexVerdict(true, true).yes, true);
  assert.equal(convexVerdict(false, false).yes, false);
  assert.match(convexVerdict(false, false).html, /so <i>C<\/i> is not convex/);
  assert.equal(convexVerdict(false, true).yes, false);
  assert.match(convexVerdict(false, true).html, /Drag <i>x<\/i> and <i>y<\/i>/);
});

test("convexVerdict with λ states the definition's condition", () => {
  assert.match(convexVerdict(true, true, true).html, /λ<\/i> ∈ \[0, 1\]/);
});
