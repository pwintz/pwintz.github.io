// The geometric-scaling figure: scaling by several factors, and by their geometric mean each time.
import { test } from "node:test";
import assert from "node:assert/strict";
import { chartLayout, dragFactor, geometricMean, partialProducts, scalingCalc } from "../src/figures/geometric_scaling";

test("the products so far start at 1 and end at the product of the factors", () => {
  assert.deepEqual(partialProducts([2, 9, 1.5]), [1, 2, 18, 27]);
  assert.ok(Math.abs(geometricMean([2, 9, 1.5]) - 3) < 1e-12);
  assert.ok(Math.abs(geometricMean([2, 8]) - 4) < 1e-12);
});

test("dragging a dot snaps its factor and keeps every product in range", () => {
  // Dragging the first dot to 3.2: x₁ snaps to 3.
  assert.equal(dragFactor([2, 9, 1.5], 0, 3.2, 0.25, 64, 0.5), 3);
  // Dragging the first dot to 10 would put the last product at 135 > 64: x₁ stops at 4.5 (27 · 4.5/2 = 60.75).
  assert.equal(dragFactor([2, 9, 1.5], 0, 10, 0.25, 64, 0.5), 4.5);
  // The second dot, after x₁ = 2: target 6 gives x₂ = 3.
  assert.equal(dragFactor([2, 9, 1.5], 1, 6, 0.25, 64, 0.5), 3);
  // A factor is at least the snap step.
  assert.equal(dragFactor([2, 9, 1.5], 2, 0.01, 0.25, 64, 0.5), 0.5);
  // No multiple of the step fits: the factor stays.
  assert.equal(dragFactor([1, 50], 0, 2, 0.25, 64, 2), 1);
  // A factor below 1 that fits: 60 · 0.5 = 30.
  assert.equal(dragFactor([60, 1], 1, 2, 0.25, 64, 0.5), 0.5);
});

test("the box works out the product, g, and g to the n", () => {
  assert.deepEqual(scalingCalc([2, 9, 1.5]), [
    "x_{1} x_{2} x_{3} = 2(9)(1.5) = 27",
    "g = \\sqrt[3]{x_{1} x_{2} x_{3}} = \\sqrt[3]{27} = 3",
    "g^{3} = 3^{3} = 27",
  ]);
  assert.deepEqual(scalingCalc([2, 3]), [
    "x_{1} x_{2} = 2(3) = 6",
    "g = \\sqrt{x_{1} x_{2}} = \\sqrt{6} \\approx 2.45",
    "g^{2} = (\\sqrt{6})^{2} = 6",
  ]);
  assert.equal(scalingCalc([0.5, 4.5])[2], "g^{2} = \\left(1.5\\right)^{2} = 2.25");
});

test("the factors and g are written by their own functions", () => {
  const lines = scalingCalc([2, 8], t => `F{${t}}`, t => `M{${t}}`);
  assert.equal(lines[0], "F{x_{1}} F{x_{2}} = F{2}(F{8}) = 16");
  assert.equal(lines[1], "M{g} = \\sqrt{F{x_{1}} F{x_{2}}} = \\sqrt{16} = M{4}");
});

test("the two charts don't overlap, and both fit in the plot's range", () => {
  for (const n of [2, 3, 4]) {
    const { xRange, left, right } = chartLayout(n);
    // The left chart's cumulative arrow (at left(n) + 0.65) comes before the right chart's first bar.
    assert.ok(left(n) + 0.65 + 0.5 < right(0) - 0.3);
    assert.ok(xRange[0] < left(0) - 0.3 && right(n) + 0.65 + 0.5 < xRange[1]);
  }
});

test("a factor can't be larger than the largest factor", () => {
  assert.equal(dragFactor([2, 1], 0, 40, 0.25, 64, 0.5, 16), 16);
});
