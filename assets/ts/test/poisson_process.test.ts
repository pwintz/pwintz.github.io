import { test } from "node:test";
import assert from "node:assert/strict";
import { countUpTo, eventTimes, unitGaps } from "../src/figures/poisson_process";

test("unitGaps: positive gaps whose sum passes the total", () => {
  const gaps = unitGaps(20);
  assert.ok(gaps.every(g => g > 0));
  assert.ok(gaps.reduce((a, b) => a + b, 0) > 20);
});

test("eventTimes: running sums of the gaps divided by λ, up to the end", () => {
  const gaps = [1, 2, 3, 4];
  assert.deepEqual(eventTimes(gaps, 1, 10), [1, 3, 6, 10]);
  assert.deepEqual(eventTimes(gaps, 2, 4), [0.5, 1.5, 3]);
  assert.deepEqual(eventTimes(gaps, 0.5, 5), [2]);
});

test("countUpTo counts the events at or before t", () => {
  assert.equal(countUpTo([1, 3, 6], 0.5), 0);
  assert.equal(countUpTo([1, 3, 6], 3), 2);
  assert.equal(countUpTo([1, 3, 6], 10), 3);
});
