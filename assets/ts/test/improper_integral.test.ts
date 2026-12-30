// The improper-integral figure: its integrals, their limits, the endpoint t, and the calculation.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { IMPROPER, Improper, PUSH, T_MIN, improperLines, integralTop, placeOf, pushedEnd, tAt, tText, tickStep } from "../src/figures/improper_integral_math";
import { integrate } from "../src/figures/functions";

const all: [string, Improper][] = Object.entries(IMPROPER);

test("each integral is the integral of its function between a and t", () => {
  for (const [name, g] of all)
    for (const q of [0.1, 0.35, 0.5, 0.6]) {
      const t = tAt(g, q), [lo, hi] = [Math.min(g.a, t), Math.max(g.a, t)];
      assertClose(g.integral(t), integrate(g.f, lo, hi, 20000), 1e-5, `${name} at ${t}`);
    }
});

test("the integrals tend to their limits, or have none", () => {
  for (const [name, g] of all) {
    const near = g.toward === "infinity" ? (k: number) => 1000 * k : (k: number) => 1e-8 / k;
    if (g.limit === null) {
      const values = [1, 2, 3, 4, 5].map(k => g.integral(k * Math.PI));
      assert.ok(Math.max(...values) - Math.min(...values) > 1.9, name);
    } else if (g.limit === Infinity) assert.ok(g.integral(near(1e6)) > g.integral(near(1)) + 10, name);
    else if (name === "sinc") {
      // |∫₀ᵗ sin(x)/x dx − π/2| ≤ 1/t.
      for (const t of [5, 12, 30]) assert.ok(Math.abs(g.integral(t) - g.limit) <= 1 / t, `${name} at ${t}`);
    } else assertClose(g.integral(near(1)), g.limit, 2e-3, name);
  }
});

test("the plots have room for what they show, all the way through the sweep", () => {
  for (const [name, g] of all) {
    let end = g.x[1];
    for (let q = 0; q <= 1; q += 0.01) {
      end = pushedEnd(g, q, end);
      const t = tAt(g, q), I = g.integral(t);
      assert.ok(t <= end + 1e-9 && I >= g.out[0] && I <= integralTop(g, end), `${name}: ${I} at ${t}`);
    }
  }
});

test("t goes from a far past its axis, or nearly to 0, smoothly, and placeOf undoes tAt", () => {
  for (const [name, g] of all) {
    const sign = g.toward === "infinity" ? 1 : -1;
    assertClose(tAt(g, 0), g.a, 1e-12, name);
    assertClose(tAt(g, 1), g.far ?? T_MIN, 1e-9, name);
    let last = tAt(g, 0);
    for (let q = 0.01; q < 0.96; q += 0.01) {
      const t = tAt(g, q);
      assert.ok(sign * (t - last) > 0, `${name} at ${q}`);
      assertClose(placeOf(g, t), q, 1e-9, name);
      last = t;
    }
    // No jump in speed where the axis starts to grow.
    if (g.far) assertClose((tAt(g, 0.5001) - tAt(g, 0.5)) / (tAt(g, 0.5) - tAt(g, 0.4999)), 1, 0.01, name);
    assert.equal(placeOf(g, -100), g.toward === "infinity" ? 0 : 1, name);
    assert.equal(placeOf(g, 1e6), g.toward === "infinity" ? 1 : 0, name);
  }
});

test("the axis stands still until t nears its end, and then keeps t near the end", () => {
  const g: Improper = IMPROPER["one-over-x"];
  assert.equal(pushedEnd(g, 0.4, 20), 20);
  assertClose(tAt(g, 0.7) / pushedEnd(g, 0.7, 20), PUSH, 1e-9);
  assertClose(pushedEnd(g, 1, 20), 1000, 1e-9);
  // An axis that has already grown doesn't shrink.
  assert.equal(pushedEnd(g, 0.4, 300), 300);
  assert.equal(pushedEnd(IMPROPER["one-over-sqrt-x"], 1, 1.06), 1.06);
});

test("the ticks keep apart as the axis grows, and t keeps its width", () => {
  assert.equal(tickStep(20), 5);
  assert.equal(tickStep(30), 5);
  assert.equal(tickStep(31), 10);
  for (let end = 20; end < 1200; end *= 1.03) assert.ok(end / tickStep(end) <= 6.001 && end / tickStep(end) >= 2.3, `${end}`);
  assert.deepEqual([9.5, 99.4, 250, 1000].map(t => tText(IMPROPER["one-over-x"], t)), ["9.50", "99.40", "250.0", "1000"]);
});

test("the calculation gives the limit, and says when the improper integral does not exist", () => {
  const lines = (name: keyof typeof IMPROPER, t: number) => improperLines(IMPROPER[name], t);
  const converges = lines("one-over-x-squared", 5);
  assert.match(converges[0], /approx 0\.80$/);
  assert.match(converges[1], /= 1$/);
  assert.match(converges[2], /\\int_\{1\}\^\{\\infty\}.*= 1$/);
  const infinite = lines("one-over-x", 5);
  assert.match(infinite[1], /= \\infty$/);
  assert.match(infinite[2], /does not exist/);
  const none = lines("sine", 5);
  assert.match(none[1], /does not exist/);
  assert.match(none[2], /does not exist/);
  // Toward 0, t is the lower limit.
  const zero = lines("one-over-sqrt-x", 0.25);
  assert.match(zero[0], /0\.250.*\^\{1\}.*approx 1\.00$/);
  assert.match(zero[1], /0\^\{\+\}.*= 2$/);
  assert.match(zero[2], /\\int_\{0\}\^\{1\}.*= 2$/);
});

test("at the end of the axis, the calculation has t itself, and its limit", () => {
  const first = (name: keyof typeof IMPROPER) => improperLines(IMPROPER[name], 20, true)[0];
  assert.match(first("one-over-x-squared"), /\{t\}.*\\to 1$/);
  assert.match(first("one-over-x"), /\\to \\infty$/);
  assert.match(first("sine"), /has no limit/);
  assert.ok(!first("sinc").includes("20.00"));
});
