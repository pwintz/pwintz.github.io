import { test } from "node:test";
import assert from "node:assert/strict";
import { along, segmentVerdict, tNearest } from "../src/figures/line_segment";

test("along gives a at t = 0, b at t = 1, and the midpoint at t = 1/2", () => {
  assert.deepEqual(along([0, 0.5], [4, 2], 0), [0, 0.5]);
  assert.deepEqual(along([0, 0.5], [4, 2], 1), [4, 2]);
  assert.deepEqual(along([0, 0.5], [4, 2], 0.5), [2, 1.25]);
  assert.deepEqual(along([0, 0], [2, 0], -0.5), [-1, 0]);
});

test("tNearest projects onto the line through a and b", () => {
  assert.equal(tNearest([0, 0], [2, 0], [1, 5]), 0.5);
  assert.equal(tNearest([0, 0], [2, 0], [3, -1]), 1.5);
  assert.equal(tNearest([0, 0], [2, 0], [-1, 0]), -0.5);
  // The t of a point of the line gives that point back.
  const a: [number, number] = [1, -1], b: [number, number] = [3, 2], q = along(a, b, 0.3);
  assert.ok(Math.abs(tNearest(a, b, q) - 0.3) < 1e-12);
  assert.equal(tNearest([1, 1], [1, 1], [4, 4]), 0);
});

test("segmentVerdict says whether 0 ≤ t ≤ 1", () => {
  assert.equal(segmentVerdict(0).yes, true);
  assert.equal(segmentVerdict(1).yes, true);
  assert.equal(segmentVerdict(0.4).yes, true);
  assert.equal(segmentVerdict(-0.01).yes, false);
  assert.equal(segmentVerdict(1.01).yes, false);
  assert.match(segmentVerdict(-0.5).html, /&lt; 0/);
  assert.match(segmentVerdict(1.5).html, /&gt; 1/);
});

test("segmentVerdict in words names the end that P is beyond, or that P equals", () => {
  assert.match(segmentVerdict(0, true).html, /<i>P<\/i> = <i>A<\/i>/);
  assert.match(segmentVerdict(1, true).html, /<i>P<\/i> = <i>B<\/i>/);
  assert.match(segmentVerdict(0.5, true).html, /between/);
  assert.match(segmentVerdict(-0.5, true).html, /beyond <i>A<\/i>/);
  assert.match(segmentVerdict(1.5, true).html, /beyond <i>B<\/i>/);
  assert.equal(segmentVerdict(1.5, true).yes, false);
});
