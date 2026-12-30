// The lebesgue-integral figure: the simple functions below f, their sets A_k, and their integrals.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { CHOSEN, LEBESGUE, LebesgueFn, integralOf, lebesgueLines, lebesgueNames, measures, moveValue, pieces } from "../src/figures/lebesgue_integral_math";
import { texColor } from "../src/figures/widget";

const all: [string, LebesgueFn][] = Object.entries(LEBESGUE);
const integralWith = (g: LebesgueFn, c: number[]) => integralOf(c, measures(c, pieces(g, c)));

test("a figure can offer only some of the functions", () => {
  assert.deepEqual(lebesgueNames(undefined), Object.keys(LEBESGUE));
  assert.deepEqual(lebesgueNames(["square", "no-such-function"]), ["square"]);
  assert.deepEqual(lebesgueNames([]), Object.keys(LEBESGUE));
});

test("each A_k is an interval for a monotonic function", () => {
  for (const name of ["square", "one-over-sqrt-x"] as const)
    for (const n of [1, 4, 12, 40]) {
      const ks = pieces(LEBESGUE[name], LEBESGUE[name].values(n)).map(p => p.k);
      assert.equal(new Set(ks).size, ks.length, `${name}, n = ${n}`);
    }
});

test("the pieces cover the domain, and s is the largest value at most f", () => {
  for (const [name, g] of all)
    for (const n of [1, 2, 4, 7, 40]) {
      const c = g.values(n), parts = pieces(g, c);
      assert.equal(parts[0].x0, g.from);
      assert.equal(parts[parts.length - 1].x1, g.to);
      parts.forEach((p, i) => {
        if (i) assert.equal(p.x0, parts[i - 1].x1);
        for (const q of [0.01, 0.5, 0.99]) {
          const y = g.f(p.x0 + (p.x1 - p.x0) * q);
          assert.ok((p.k < 0 ? 0 : c[p.k]) <= y + 1e-9 && (p.k + 1 >= n || y < c[p.k + 1] + 1e-9), `${name}, n = ${n}`);
        }
      });
    }
});

test("the measures of the sets A_k are exact", () => {
  // x² is between 1/4 and 1/2 for x from 1/2 to √(1/2).
  const c = [0, 0.25, 0.5, 0.75], mu = measures(c, pieces(LEBESGUE.square, c));
  [0.5, Math.SQRT1_2 - 0.5, Math.sqrt(0.75) - Math.SQRT1_2, 1 - Math.sqrt(0.75)].forEach((m, k) => assertClose(mu[k], m, 1e-9));
  // sin²(x) ≥ 3/4 on two intervals of length π/3.
  const parts = pieces(LEBESGUE["sine-squared"], c);
  assert.equal(parts.filter(p => p.k === 3).length, 2);
  assertClose(measures(c, parts)[3], (2 * Math.PI) / 3, 1e-9);
});

test("the integrals of the simple functions stay below the integral of f, and approach it", () => {
  for (const [name, g] of all) {
    for (let n = 1; n <= 40; n++) assert.ok(integralWith(g, g.values(n)) <= g.total + 1e-9, `${name}, n = ${n}`);
    assert.ok(integralWith(g, g.values(40)) > 0.93 * g.total, name);
    assert.ok(integralWith(g, g.values(400)) > 0.985 * g.total, name);
  }
});

test("where f is less than every value, s is 0", () => {
  const c = [0.5], parts = pieces(LEBESGUE.square, c);
  assert.deepEqual(parts.map(p => p.k), [-1, 0]);
  assertClose(integralWith(LEBESGUE.square, c), 0.5 * (1 - Math.SQRT1_2), 1e-9);
});

test("a value stays between its neighbors", () => {
  const c = [0, 0.25, 0.5];
  assert.deepEqual(moveValue(c, 1, 0.3, 1), [0, 0.3, 0.5]);
  assert.deepEqual(moveValue(c, 1, 0.9, 1), [0, 0.49, 0.5]);
  assert.deepEqual(moveValue(c, 0, -1, 1), [0, 0.25, 0.5]);
  assert.deepEqual(moveValue(c, 2, 3, 1), [0, 0.25, 1]);
});

test("the calculation writes out up to four terms, or the first, the chosen, and the last", () => {
  const g = LEBESGUE.square, c = g.values(4), lines = lebesgueLines(g, c, measures(c, pieces(g, c)), 2);
  assert.ok(lines[1].includes(`0.25(0.21) + ${texColor(CHOSEN, "0.50(0.16)")} + 0.75(0.13)`) && !lines[1].includes("cdots"));
  assert.ok(lines[2].endsWith("\\frac{1}{3} \\approx 0.33"));
  const many = g.values(10), mu = measures(many, pieces(g, many));
  assert.equal(lebesgueLines(g, many, mu, 5)[1].split("\\cdots").length, 3);
  assert.equal(lebesgueLines(g, many, mu, 9)[1].split("\\cdots").length, 2);
  assert.ok(lebesgueLines(LEBESGUE["one-over-sqrt-x"], [1], [1], 0)[2].endsWith("= 2"));
});
