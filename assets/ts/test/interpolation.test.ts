import assert from "node:assert/strict";
import { test } from "node:test";
import { DATA_X, endText, kindAt, lagrange, placeDataPoint } from "../src/figures/interpolation";

test("placeDataPoint keeps a dragged data point between its neighbors and in view, on a 0.05 grid", () => {
  const xr: [number, number] = [-1, 8], yr: [number, number] = [-1, 6];
  assert.deepEqual(placeDataPoint(DATA_X, 2, 3.33, 2.01, xr, yr), [3.35, 2]);
  // Past a neighbor: stops 0.25 short of it.
  assert.deepEqual(placeDataPoint(DATA_X, 2, 4.9, 2, xr, yr), [3.75, 2]);
  assert.deepEqual(placeDataPoint(DATA_X, 2, 1, 2, xr, yr), [2.25, 2]);
  // The first and last points stay inside the plot.
  assert.deepEqual(placeDataPoint(DATA_X, 0, -5, 9, xr, yr), [-0.8, 5.9]);
  assert.deepEqual(placeDataPoint(DATA_X, 4, 20, -9, xr, yr), [7.8, -0.9]);
});

test("endText writes an end of the range with at most two decimals and no trailing zeros", () => {
  assert.equal(endText(1), "1");
  assert.equal(endText(5.5), "5.5");
  assert.equal(endText(0.85), "0.85");
  assert.equal(endText(10), "10");
  assert.equal(endText(-0.8), "−0.8");
});

test("kindAt and lagrange follow the data where they are", () => {
  const xs = [0.5, 2, 3, 4, 6.5];
  assert.equal(kindAt(xs, 6), "interpolation");
  assert.equal(kindAt(xs, 7), "extrapolation");
  assert.ok(Math.abs(lagrange(xs, xs.map(x => 2 * x + 1), 7) - 15) < 1e-9);
});
