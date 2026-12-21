import assert from "node:assert/strict";
import { test } from "node:test";
import { conclusion, poincare, radiusAt, slopeAtFixedPoint } from "../src/figures/poincare_map";

const close = (a: number, b: number, tol = 1e-3) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);

test("radiusAt solves ṙ = s r (1 − r²)/10", () => {
  for (const s of [1, -1]) {
    for (const t of [0.5, 2, 5]) {
      const h = 1e-5, r = radiusAt(s, 0.4, t), dr = (radiusAt(s, 0.4, t + h) - radiusAt(s, 0.4, t - h)) / (2 * h);
      close(dr, (s * r * (1 - r * r)) / 10, 1e-6);
    }
  }
  assert.equal(radiusAt(0, 0.7, 10), 0.7);
  assert.equal(radiusAt(1, 1, 10), 1);
  // Outside γ, the solutions that spiral away from it escape in finite time.
  assert.equal(radiusAt(-1, 1.5, 20), Infinity);
});

test("the Poincaré map's iterates from 0.2 match the figure's crossings, and approach 1", () => {
  close(poincare(1, 0.2), 0.357);
  close(poincare(1, poincare(1, 0.2)), 0.583);
  let r = 0.2;
  for (let k = 0; k < 30; k++) r = poincare(1, r);
  close(r, 1, 1e-6);
  assert.ok(poincare(-1, 0.9) < 0.9);
});

test("the slope at the fixed point decides the conclusion", () => {
  close(slopeAtFixedPoint(1), 0.2846);
  close(slopeAtFixedPoint(-1), 3.5136);
  assert.equal(slopeAtFixedPoint(0), 1);
  // P′(x*) matches a difference quotient of P at 1.
  const h = 1e-6;
  close((poincare(1, 1 + h) - poincare(1, 1 - h)) / (2 * h), slopeAtFixedPoint(1), 1e-5);
  assert.equal(conclusion(1).yes, true);
  assert.equal(conclusion(-1).yes, false);
  assert.equal(conclusion(0).yes, false);
  assert.match(conclusion(1).html, /0\.28&nbsp;&lt;&nbsp;1/);
  assert.match(conclusion(0).html, /not asymptotically stable/);
});
