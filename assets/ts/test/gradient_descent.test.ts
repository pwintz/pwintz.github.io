import assert from "node:assert/strict";
import { test } from "node:test";
import { behavior, behaviorText, descent, f, grad } from "../src/figures/gradient_descent";

test("descent takes the steps x_{k+1} = x_k − α ∇f(x_k)", () => {
  const pts = descent([2, 1], 0.2, 3);
  assert.equal(pts.length, 4);
  const close = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) < 1e-12);
  // x is multiplied by 1 − 2α = 0.6 and y by 1 − 8α = −0.6 at each step.
  assert.ok(close(pts[1], [1.2, -0.6]));
  assert.ok(close(pts[2], [0.72, 0.36]));
  assert.deepEqual(grad([1, 1]), [2, 8]);
  assert.equal(f([2, 1]), 8);
});

test("behavior: the points converge exactly when α < 1/4 (for a start off the x-axis)", () => {
  assert.equal(behavior([2, 1], 0.2), "converges");
  assert.equal(behavior([2, 1], 0.25), "bounces");
  assert.equal(behavior([2, 1], 0.3), "diverges");
  // On the x-axis, only the factor 1 − 2α matters.
  assert.equal(behavior([2, 0], 0.3), "converges");
  assert.equal(behavior([0, 0], 0.3), "converges");
});

test("f(x_k) decreases at each step when the points converge, and grows when they diverge", () => {
  const values = (alpha: number) => descent([2, 1], alpha, 8).map(f);
  const conv = values(0.2), div = values(0.3);
  for (let k = 1; k < conv.length; k++) assert.ok(conv[k] < conv[k - 1]);
  assert.ok(div[8] > div[0]);
  assert.match(behaviorText("converges", 0.2), /^With α = 0\.20, .*converge/);
  assert.match(behaviorText("diverges", 0.3), /diverge/);
});
