import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { Pt } from "../src/figures/geometry";
import { ballRadius, placeOnSegment } from "../src/figures/relative_interior";

const a: Pt = [0, 0], b: Pt = [4, 0];

test("a dragged point stays on the segment, however far the pointer is from it", () => {
  assert.deepEqual(placeOnSegment([1, 0.1], a, b, 0.1), { x: [1, 0], atEnd: false });
  assert.deepEqual(placeOnSegment([1, -7], a, b, 0.1), { x: [1, 0], atEnd: false });
});

test("a point dragged near an end of the segment, or past it, lands on the end", () => {
  assert.deepEqual(placeOnSegment([0.05, 0], a, b, 0.1), { x: [0, 0], atEnd: true });
  assert.deepEqual(placeOnSegment([9, 3], a, b, 0.1), { x: [4, 0], atEnd: true });
});

test("the ball around a point between the ends doesn't reach an end", () => {
  for (const t of [0.01, 0.2, 1, 2, 3.9]) {
    const r = ballRadius([t, 0], a, b);
    assert.ok(r > 0 && r < Math.min(t, 4 - t), `t = ${t}`);
  }
  assertClose(ballRadius([0.2, 0], a, b), 0.17);
});

test("the ball around an end still has a positive radius, and reaches past the end", () => {
  assert.ok(ballRadius(a, a, b) > 0);
  assert.ok(ballRadius(b, a, b) > 0);
});
