// The secant-and-tangent figure for the derivative.
import { test } from "node:test";
import assert from "node:assert/strict";
import { numericDerivative, secantLines, secantSlope } from "../src/figures/secant_tangent";

test("secant slopes approach the derivative as h shrinks", () => {
  const f = (x: number) => x * x;
  assert.equal(secantSlope(f, 1, 1), 3);
  assert.ok(Number.isNaN(secantSlope(f, 1, 0)));
  assert.ok(Math.abs(numericDerivative(f, 1) - 2) < 1e-6);
  assert.ok(Math.abs(secantSlope(f, 1, 0.01) - 2) < 0.02);
});

test("the box says the quotient is undefined at h = 0", () => {
  assert.match(secantLines(1, 1, 0, NaN, 2)[0], /undefined/);
  assert.match(secantLines(1, 4, 1, 3, 2)[0], /= .*3\.00/);
});

test("standardSample has mean near 0 and standard deviation near 1", async () => {
  const { standardSample } = await import("../src/figures/normal_sample");
  let seed = 1;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const zs = standardSample(5000, random).map(p => p.z);
  const m = zs.reduce((a, b) => a + b, 0) / zs.length;
  const sd = Math.sqrt(zs.reduce((a, b) => a + (b - m) ** 2, 0) / zs.length);
  assert.ok(Math.abs(m) < 0.05, `mean ${m}`);
  assert.ok(Math.abs(sd - 1) < 0.05, `sd ${sd}`);
});
