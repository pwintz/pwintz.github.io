import { test } from "node:test";
import assert from "node:assert/strict";
import { combination, normalizeWeights, setWeight, weightsOf } from "../src/figures/convex_combination";

type Pt = [number, number];
const tri: [Pt, Pt, Pt] = [[0, 0], [2, 4], [5, 1]];
const sum = (ws: number[]) => ws[0] + ws[1] + ws[2];

test("setWeight takes the change from the first weight named, then the third", () => {
  assert.deepEqual(setWeight([25, 25, 50], 0, 50, 2), [50, 25, 25]);
  assert.deepEqual(setWeight([25, 25, 50], 0, 90, 2), [90, 10, 0]);
  assert.deepEqual(setWeight([20, 30, 50], 2, 0, 0), [70, 30, 0]);
  assert.deepEqual(setWeight([20, 30, 50], 1, 100, 0), [0, 100, 0]);
  for (let v = 0; v <= 100; v += 7) assert.equal(sum(setWeight([10, 60, 30], 1, v, 2)), 100);
});

test("setting θ₁ and then θ₂ reaches every triple of weights", () => {
  for (const target of [[20, 35, 45], [0, 0, 100], [100, 0, 0], [0, 100, 0], [33, 33, 34], [5, 90, 5]]) {
    for (const start of [[100, 0, 0], [0, 0, 100], [25, 25, 50]]) {
      let ws = setWeight(start, 0, target[0], 2);
      ws = setWeight(ws, 1, target[1], 2);
      assert.deepEqual(ws, target);
    }
  }
});

test("normalizeWeights scales to 100 and clamps negative weights", () => {
  assert.deepEqual(normalizeWeights([0.25, 0.25, 0.5]), [25, 25, 50]);
  assert.deepEqual(normalizeWeights([1, 1, 2]), [25, 25, 50]);
  assert.deepEqual(normalizeWeights([-1, 1, 1]), [0, 50, 50]);
  assert.equal(sum(normalizeWeights([1, 1, 1])), 100);
  assert.equal(sum(normalizeWeights([0, 0, 0])), 100);
});

test("weightsOf recovers the weights of a point of the triangle", () => {
  assert.deepEqual(weightsOf(combination(tri, [20, 30, 50]), tri), [20, 30, 50]);
  assert.deepEqual(weightsOf([2, 4], tri), [0, 100, 0]);
  // A point outside the triangle gets weights of a nearby point of it.
  const ws = weightsOf([10, 10], tri)!;
  assert.equal(sum(ws), 100);
  assert.ok(ws.every(w => w >= 0));
  // Corners on one line: no weights.
  assert.equal(weightsOf([1, 1], [[0, 0], [1, 1], [2, 2]]), null);
});

test("combination is the weighted sum of the points", () => {
  assert.deepEqual(combination(tri, [25, 25, 50]), [3, 1.5]);
});
