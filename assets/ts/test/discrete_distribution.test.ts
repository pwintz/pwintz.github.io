// The discrete-distribution figure: probabilities, means, the values drawn, and the calculations in TeX.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { DistParams, fixedYTop, meanLine, meanOf, paramText, percent, pmf, pmfLines, probTex, shownValues, summarySentence } from "../src/figures/discrete_distribution";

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

test("percent: whole percents from 10%, one decimal below, and less than 0.1%", () => {
  assert.equal(percent(0.2707), "27%");
  assert.equal(percent(0.0361), "3.6%");
  assert.equal(percent(0.0004), "less than 0.1%");
  assert.equal(percent(0), "0%");
});

test("summarySentence says what the chosen bar means", () => {
  assert.equal(summarySentence("poisson", o, 2), "The probability that the event happens twice in one unit of time is <i>P</i>(<i>X</i> = 2) ≈ 27%.");
  assert.match(summarySentence("poisson", o, 0), /does not happen/);
  assert.match(summarySentence("poisson", o, 1), /happens once/);
  assert.match(summarySentence("poisson", o, 14), /&lt; 0\.1%/);
  assert.match(summarySentence("binomial", o, 1), /exactly 1 success in 10 trials/);
  assert.match(summarySentence("geometric", o, 3), /first success is on trial 3/);
});

test("fixedYTop is the largest probability for any p, for binomial and Bernoulli distributions, and depends only on n", () => {
  assert.ok(fixedYTop("binomial", 10)! >= pmf("binomial", { n: 10, p: 0.5, lambda: 1 }, 5));
  assert.ok(fixedYTop("binomial", 30)! < fixedYTop("binomial", 10)!);
  assertClose(fixedYTop("bernoulli", 1)!, 0.95);
  assert.equal(fixedYTop("poisson", 10), null);
  assert.equal(fixedYTop("geometric", 10), null);
});
