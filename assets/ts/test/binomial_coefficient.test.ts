import { test } from "node:test";
import assert from "node:assert/strict";
import { binomialCalc, binomialCoefficient, binomialUndefinedReason } from "../src/figures/binomial_coefficient";
import { factorialBig } from "../src/figures/permutation_count";

test("binomial coefficients are exact", () => {
  assert.equal(binomialCoefficient(7, 3), 35n);
  assert.equal(binomialCoefficient(5, 0), 1n);
  assert.equal(binomialCoefficient(5, 5), 1n);
  assert.equal(binomialCoefficient(30, 15), 155117520n);
  for (let n = 0; n <= 12; n++) {
    for (let k = 0; k <= n; k++) {
      assert.equal(binomialCoefficient(n, k), factorialBig(n) / (factorialBig(k) * factorialBig(n - k)));
      assert.equal(binomialCoefficient(n, k), binomialCoefficient(n, n - k));
    }
  }
});

test("the calculation of the binomial coefficient", () => {
  assert.deepEqual(binomialCalc(7, 3), [
    "= \\frac{7!}{3! \\, (7 - 3)!} = \\frac{7!}{3! \\, 4!}",
    "= \\frac{5040}{6 \\cdot 24} = 35",
    "= \\frac{P(7, 3)}{3!} = \\frac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1}",
    "= \\frac{210}{6} = 35",
  ]);
  assert.equal(binomialCalc(5, 0)[2], "= \\frac{P(5, 0)}{0!} = \\frac{1}{1} = 1");
  assert.equal(binomialCalc(5, 1)[2], "= \\frac{P(5, 1)}{1!} = \\frac{5}{1} = 5");
  // Factorials past MAX_WRITTEN_FACTORIAL stay as n!.
  assert.equal(binomialCalc(20, 2)[0], "= \\frac{20!}{2! \\, (20 - 2)!} = \\frac{20!}{2! \\, 18!} = 190");
  const colored = binomialCalc(7, 2, { n: t => `[${t}]`, k: t => `<${t}>` });
  assert.match(colored[0], /^= \\frac\{\[7\]!\}\{<2>! \\, \(\[7\] - <2>\)!\}/);
});

test("the binomial coefficient is undefined for k > n, with a reason", () => {
  assert.deepEqual(binomialCalc(7, 9), ["= \\text{undefined}"]);
  assert.equal(binomialUndefinedReason(7, 7), null);
  const reason = binomialUndefinedReason(7, 9)!;
  assert.equal(reason.text.length, reason.tex.length + 1);
  assert.deepEqual(reason.tex, ["\\binom{7}{9}", "k \\leq n", "9", "7"]);
});
