// The runge-kutta figure: explicit Runge–Kutta steps for x′ = x cos t, their values, and their errors.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import {
  METHOD_IDS, ORDER, TABLEAUS, errorAt, errorTex, exact, f, rkStep, rkValues, sciTex, stepLines,
} from "../src/figures/runge_kutta";

test("each tableau is consistent: the weights sum to 1, and each c_i is the sum of row i of a", () => {
  for (const id of METHOD_IDS) {
    const { a, b, c } = TABLEAUS[id];
    assertClose(b.reduce((s, v) => s + v, 0), 1, 1e-15, id);
    c.forEach((ci, i) => assertClose(a[i].reduce((s, v) => s + v, 0), ci, 1e-15, `${id} row ${i}`));
  }
});

test("one step for x′ = −x from x₀ = 1 matches the Taylor polynomial of e^(−h) of the method's order", () => {
  // For x′ = λx, a method of order p with p stages (p ≤ 4) gives x₁ = 1 + z + z²/2 + … + z^p/p!, z = hλ.
  const h = 0.1, z = -h;
  for (const id of METHOD_IDS) {
    let expected = 0, term = 1;
    for (let j = 0; j <= ORDER[id]; j++) { expected += term; term *= z / (j + 1); }
    assertClose(rkStep(TABLEAUS[id], (_, x) => -x, 0, 1, h).next, expected, 1e-15, id);
  }
  // The classical method's slopes from x₀ = 1 with h = 0.1.
  const r = rkStep(TABLEAUS.rk4, (_, x) => -x, 0, 1, 0.1);
  [-1, -0.95, -0.9525, -0.90475].forEach((k, i) => assertClose(r.k[i], k, 1e-12));
  assertClose(r.next, 0.9048375, 1e-12);
});

test("the trial points and slopes of one step for x′ = x cos t", () => {
  const h = 0.5;
  const r = rkStep(TABLEAUS.midpoint, f, 0, 1, h);
  assert.deepEqual(r.y.map(v => Number(v.toFixed(12))), [1, 1.25]);
  assertClose(r.k[1], 1.25 * Math.cos(0.25), 1e-15);
  assertClose(r.next, 1 + h * r.k[1], 1e-15);
  assertClose(rkStep(TABLEAUS.euler, f, 0, 1, h).next, 1.5, 1e-15);
});

test("the values approach the solution e^(sin t)", () => {
  const values = rkValues("rk4", 0.01, 200);
  assert.equal(values.length, 201);
  assertClose(values[200], exact(2), 1e-9);
});

test("halving h divides the error at t = 2 by about 2^p", () => {
  for (const id of METHOD_IDS) {
    const ratio = errorAt(id, 2, 20) / errorAt(id, 2, 40);
    assertClose(Math.log2(ratio), ORDER[id], 0.25, id);
  }
});

test("errors in TeX", () => {
  assert.equal(sciTex(0.000123), "1.2 \\times 10^{-4}");
  assert.equal(sciTex(0.0000999), "1.0 \\times 10^{-4}");
  assert.equal(sciTex(3), "3.0");
  assert.equal(errorTex(0.1234), "{0.123}");
  assert.equal(errorTex(0.0005), "5.0 \\times 10^{-4}");
});

test("the box's lines for one step", () => {
  const lines = stepLines("rk4", 0.5);
  assert.equal(lines.length, 7);
  assert.match(lines[3], /f\(t_0 \+ h,\\, x_0 \+ h .*k_3/);
  assert.match(lines[5], /e\^\{\\sin h\}/);
  assert.equal(stepLines("euler", 0.5).length, 4);
  // x' = x cos t gives k₁ = f(0, 1) = 1.
  assert.match(lines[0], /\{1\.000\}/);
  assert.ok(Math.abs(f(0, 1) - 1) < 1e-15);
});
