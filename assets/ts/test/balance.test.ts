// The balance figure and the weighted average of a function.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { Stack, balancePoint, balanceTex, freeValue, tip } from "../src/figures/balance";
import { smoothThrough, weightedMean } from "../src/figures/weighted_average_function";

const stacks: Stack[] = [{ value: 4, weight: 3 }, { value: 2, weight: 1 }];

test("the beam balances at the weighted average, where the turning effects of the stacks cancel", () => {
  assert.equal(balancePoint(stacks), 3.5);
  const three: Stack[] = [{ value: 0, weight: 5 }, { value: 7, weight: 2 }, { value: 8, weight: 4 }], m = balancePoint(three);
  assertClose(three.reduce((sum, s) => sum + s.weight * (s.value - m), 0), 0, 1e-12);
});

test("the beam tips toward the weighted average, and is level there", () => {
  assert.equal(tip(stacks, 3.5), 0);
  assert.ok(tip(stacks, 3) > 0 && tip(stacks, 5) < 0 && tip(stacks, 0) <= 1);
});

test("a stack goes to the nearest whole number that is free", () => {
  assert.equal(freeValue(stacks, 0, 6.4), 6);
  assert.equal(freeValue(stacks, 0, 1.9), 1);
  assert.equal(freeValue(stacks, 1, 99), 8);
  assert.equal(freeValue(stacks, 1, -3), 0);
});

test("the calculation is exact, or says that it is rounded", () => {
  assert.match(balanceTex(stacks), /3 \\times 4.*1 \\times 2.*\\frac\{14\}\{4\} = 3\.5$/);
  assert.match(balanceTex([{ value: 4, weight: 2 }, { value: 2, weight: 2 }]), /= 3$/);
  assert.match(balanceTex([{ value: 4, weight: 2 }, { value: 2, weight: 1 }]), /\\approx 3\.33$/);
  assert.match(balanceTex([{ value: 0, weight: 1 }, { value: 0, weight: 1 }]), /= 0$/);
});

test("the smooth curve goes through its points and stays between them", () => {
  const ys = [0, 3, 0, 0, 2.5], g = smoothThrough(ys);
  ys.forEach((y, i) => assertClose(g(i), y, 1e-12));
  for (let x = 0; x <= 4; x += 0.01) {
    const i = Math.min(3, Math.floor(x));
    assert.ok(g(x) >= Math.min(ys[i], ys[i + 1]) - 1e-12 && g(x) <= Math.max(ys[i], ys[i + 1]) + 1e-12, `${x}`);
  }
});

test("the weighted average of a function", () => {
  // Equal weights give the ordinary average: here f(x) = x on [0, 4].
  assertClose(weightedMean([1, 1, 1, 1, 1], [0, 1, 2, 3, 4]).mean, 2, 1e-9);
  // The weight w(x) = x gives ∫ x² / ∫ x = 8/3.
  assertClose(weightedMean([0, 1, 2, 3, 4], [0, 1, 2, 3, 4]).mean, 8 / 3, 1e-9);
  // Only the ratios of the weights matter.
  assertClose(weightedMean([0.2, 0.4, 1, 0.6, 0], [2, 1, 3, 0, 1]).mean, weightedMean([0.4, 0.8, 2, 1.2, 0], [2, 1, 3, 0, 1]).mean, 1e-9);
  assert.ok(Number.isNaN(weightedMean([0, 0, 0, 0, 0], [1, 1, 1, 1, 1]).mean));
});
