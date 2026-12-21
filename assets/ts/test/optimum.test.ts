import assert from "node:assert/strict";
import { test } from "node:test";
import { bestOver, f, optimumText } from "../src/figures/optimum";

test("minimizing: the optimum is at 3 when X holds 3, and otherwise at the nearer end, if X includes it", () => {
  assert.deepEqual(bestOver(0, 2, false, "min"), { value: f(2), at: [2], attained: true });
  assert.deepEqual(bestOver(0, 2, true, "min"), { value: f(2), at: [2], attained: false });
  assert.deepEqual(bestOver(1, 4, true, "min"), { value: 1, at: [3], attained: true });
  assert.deepEqual(bestOver(3.5, 5, false, "min"), { value: f(3.5), at: [3.5], attained: true });
});

test("maximizing: the optimum is at the end farther from 3 (or both), and only if X includes its ends", () => {
  assert.deepEqual(bestOver(0, 2, false, "max"), { value: f(0), at: [0], attained: true });
  assert.deepEqual(bestOver(2, 4, false, "max"), { value: f(2), at: [2, 4], attained: true });
  assert.equal(bestOver(0, 2, true, "max").attained, false);
});

test("optimumText gives the optimum, or says that there is none", () => {
  assert.equal(optimumText(bestOver(0, 2, false, "min")), "The optimum is <i>f</i>(<i>x</i>*) = 1.50.");
  assert.equal(optimumText(bestOver(2, 4, false, "max")), "The optimum is 1.50, at two optimal solutions.");
  assert.match(optimumText(bestOver(0, 2, true, "min")), /^No optimum: .* approach 1.50, but none is 1.50\.$/);
});
