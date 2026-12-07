// The discrete-distribution figure: probabilities, means, the values drawn, and the calculations in TeX.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { DistParams, fixedYTop, meanLine, meanOf, paramText, pmf, pmfLines, probTex, shownValues } from "../src/figures/discrete_distribution";

const o: DistParams = { n: 10, p: 0.3, lambda: 2 };

test("probabilities add up to 1, and the means", () => {
  for (const dist of ["binomial", "bernoulli", "geometric", "poisson"] as const) {
    let total = 0, mean = 0;
    for (let k = 0; k < 200; k++) { total += pmf(dist, o, k); mean += k * pmf(dist, o, k); }
    assertClose(total, 1, 1e-9, `${dist} sums to 1`);
    assertClose(mean, meanOf(dist, o), 1e-9, `${dist} mean`);
  }
  assertClose(pmf("binomial", o, 3), 120 * 0.3 ** 3 * 0.7 ** 7);
  assertClose(pmf("geometric", o, 3), 0.7 ** 2 * 0.3);
  assertClose(pmf("poisson", o, 3), (8 * Math.exp(-2)) / 6);
  assert.equal(pmf("binomial", o, 11), 0);
  assert.equal(pmf("geometric", o, 0), 0);
});

test("the values drawn", () => {
  assert.deepEqual(shownValues("binomial", o), [0, 10]);
  assert.deepEqual(shownValues("bernoulli", o), [0, 1]);
  const [lo, hi] = shownValues("geometric", o);
  assert.equal(lo, 1);
  assert.ok(hi >= 8 && hi <= 30);
  let left = 1;
  for (let k = lo; k <= hi; k++) left -= pmf("geometric", o, k);
  assert.ok(left < 0.005);
});

test("the calculations in TeX", () => {
  assert.equal(paramText(0.3), "0.3");
  assert.equal(paramText(1 - 0.3), "0.7");
  assert.equal(probTex(0.26682793), "0.267");
  assert.match(probTex(0.00001), /times 10\^\{-5\}/);
  assert.deepEqual(pmfLines("binomial", o, 3), [
    "P(X = 3) = \\binom{n}{{\\rlap{3}\\phantom{88}}} p^{{\\rlap{3}\\phantom{88}}} (1 - p)^{n - 3}",
    // Whole numbers keep room for 2 digits, and p and 1 − p have 2 decimals.
    "= \\binom{{\\rlap{10}\\phantom{88}}}{{\\rlap{3}\\phantom{88}}} (0.30)^{{\\rlap{3}\\phantom{88}}} (0.70)^{{\\rlap{7}\\phantom{88}}} \\approx 0.267",
  ]);
  // A Bernoulli probability always has 2 decimals, so that it keeps its width as p changes.
  assert.deepEqual(pmfLines("bernoulli", o, 0), ["P(X = 0) = 1 - p = 0.70"]);
  assert.deepEqual(pmfLines("bernoulli", { ...o, p: 0.35 }, 1), ["P(X = 1) = p = 0.35"]);
  assert.deepEqual(pmfLines("bernoulli", { ...o, p: 1 }, 1), ["P(X = 1) = p = 1.00"]);
  assert.deepEqual(pmfLines("geometric", o, 3), ["P(N = 3) = (1 - p)^{3 - 1} p", "= (0.70)^{{\\rlap{2}\\phantom{88}}} (0.30) \\approx 0.147"]);
  assert.equal(pmfLines("poisson", o, 3)[1], "= \\frac{{\\phantom{10.0}\\llap{2.0}}^{{\\rlap{3}\\phantom{88}}} e^{-{\\phantom{10.0}\\llap{2.0}}}}{3!} \\approx 0.180");
  // k's value is in its color wherever it appears.
  const c = (t: string) => `[${t}]`;
  assert.deepEqual(pmfLines("binomial", o, 3, c), [
    "P(X = [3]) = \\binom{n}{{\\rlap{[3]}\\phantom{88}}} p^{{\\rlap{[3]}\\phantom{88}}} (1 - p)^{n - [3]}",
    "= \\binom{{\\rlap{10}\\phantom{88}}}{{\\rlap{[3]}\\phantom{88}}} (0.30)^{{\\rlap{[3]}\\phantom{88}}} (0.70)^{{\\rlap{7}\\phantom{88}}} \\approx 0.267",
  ]);
  assert.equal(meanLine("binomial", o), "\\mathbb{E}[X] = n p = {10}(0.30) = 3");
  assert.equal(meanLine("geometric", o), "\\mathbb{E}[N] = \\frac{1}{p} = \\frac{1}{0.30} \\approx 3.33");
  assert.equal(meanLine("geometric", { ...o, p: 0.25 }), "\\mathbb{E}[N] = \\frac{1}{p} = \\frac{1}{0.25} = 4");
});

test("fixedYTop is the largest probability the sliders give for binomial and Bernoulli distributions", () => {
  assertClose(fixedYTop("binomial")!, 0.95);
  assertClose(fixedYTop("bernoulli")!, 0.95);
  assert.equal(fixedYTop("poisson"), null);
  assert.equal(fixedYTop("geometric"), null);
});
