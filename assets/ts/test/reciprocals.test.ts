// Tests for the figure of the set {1/n : n ≥ 1}.
import { test } from "node:test";
import assert from "node:assert/strict";
import { drawnIndices, labeledIndices, zoomText } from "../src/figures/reciprocals";

test("drawnIndices keeps every point that is apart from its neighbors, and leaves no gap wider than needed near 0", () => {
  const gap = 0.001, ns = drawnIndices(1.1, gap);
  assert.deepEqual(ns.slice(0, 20), Array.from({ length: 20 }, (_, i) => i + 1));
  for (let i = 1; i < ns.length; i++) {
    assert.ok(ns[i] === ns[i - 1] + 1 || 1 / ns[i - 1] - 1 / ns[i] < 2 * gap + 1e-12);
  }
  assert.ok(1 / ns[ns.length - 1] < 3 * gap);
  assert.ok(ns.length < 2000);
});

test("drawnIndices starts at the largest point in view", () => {
  assert.equal(drawnIndices(0.11, 0.0001)[0], 10);
  assert.equal(drawnIndices(0.5, 0.01)[0], 2);
});

test("labeledIndices keeps labels apart and in view, with round indices first", () => {
  for (const max of [1.1, 0.3, 0.011]) {
    const gap = max / 15, ns = labeledIndices(max, gap);
    assert.ok(ns.length >= 3);
    for (const n of ns) assert.ok(1 / n <= max && 1 / n >= gap - 1e-12);
    for (let i = 1; i < ns.length; i++) assert.ok(1 / ns[i - 1] - 1 / ns[i] >= gap - 1e-12);
  }
  assert.ok(labeledIndices(0.011, 0.0007).includes(100));
});

test("zoomText rounds to two significant digits", () => {
  assert.deepEqual([0, 0.5, 2.65, 3].map(zoomText), ["1", "3.2", "450", "1000"]);
});
