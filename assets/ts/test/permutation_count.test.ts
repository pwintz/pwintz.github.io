import { test } from "node:test";
import assert from "node:assert/strict";
import { definitionFactorsTex, factorialBig, factorsTex, inputProblem, numberTex, parseWhole, permutationCalc, permutationCount, undefinedReason } from "../src/figures/permutation_count";

test("P(n, k) and n! are exact", () => {
  assert.equal(permutationCount(7, 3), 210n);
  assert.equal(permutationCount(10, 2), 90n);
  assert.equal(permutationCount(5, 0), 1n);
  assert.equal(permutationCount(4, 4), 24n);
  assert.equal(factorialBig(0), 1n);
  assert.equal(factorialBig(20), 2432902008176640000n);
  for (let n = 0; n <= 12; n++) {
    for (let k = 0; k <= n; k++) assert.equal(permutationCount(n, k), factorialBig(n) / factorialBig(n - k));
  }
});

test("numbers and factors in TeX", () => {
  assert.equal(numberTex(5040), "5040");
  assert.equal(numberTex(13983816), "13\\,983\\,816");
  assert.equal(factorsTex(7, 3), "7 \\cdot 6 \\cdot 5");
  assert.equal(factorsTex(7, 4), "7 \\cdot 6 \\cdot 5 \\cdot 4");
  assert.equal(factorsTex(7, 6), "7 \\cdot 6 \\cdots 3 \\cdot 2");
  assert.equal(factorsTex(20, 10), "20 \\cdot 19 \\cdots 12 \\cdot 11");
  assert.equal(factorsTex(7, 2, t => `[${t}]`), "[7] \\cdot 6");
});

test("the calculation of P(n, k)", () => {
  const lines = permutationCalc(7, 3);
  assert.equal(lines.length, 4);
  assert.equal(lines[0], "= \\underbrace{7 \\cdot 6 \\cdot (7 - 3 + 1)}_{3 \\text{ factors}}");
  assert.equal(lines[1], "= 7 \\cdot 6 \\cdot 5 = 210");
  assert.equal(lines[2], "= \\frac{7!}{(7 - 3)!} = \\frac{7!}{4!}");
  assert.equal(lines[3], "= \\frac{5040}{24} = 210");
  assert.match(permutationCalc(5, 0)[0], /= 1/);
  assert.deepEqual(permutationCalc(5, 1).slice(0, 2), ["= \\underbrace{(5 - 1 + 1)}_{1 \\text{ factor}}", "= 5"]);
  assert.deepEqual(permutationCalc(5, 2).slice(0, 2), ["= \\underbrace{5 \\cdot (5 - 2 + 1)}_{2 \\text{ factors}}", "= 5 \\cdot 4 = 20"]);
  // Factorials past MAX_WRITTEN_FACTORIAL stay as n!.
  assert.equal(permutationCalc(20, 2)[2], "= \\frac{20!}{(20 - 2)!} = \\frac{20!}{18!} = 380");
});

test("the factors in the form of the definition", () => {
  assert.equal(definitionFactorsTex(7, 1), "(7 - 1 + 1)");
  assert.equal(definitionFactorsTex(7, 2), "7 \\cdot (7 - 2 + 1)");
  assert.equal(definitionFactorsTex(7, 3), "7 \\cdot 6 \\cdot (7 - 3 + 1)");
  assert.equal(definitionFactorsTex(7, 5), "7 \\cdot 6 \\cdots (7 - 5 + 1)");
  assert.equal(definitionFactorsTex(7, 2, { n: t => `[${t}]`, k: t => `<${t}>` }), "[7] \\cdot ([7] - <2> + 1)");
});

test("P(n, k) is undefined for k > n, with a reason", () => {
  assert.deepEqual(permutationCalc(7, 9), ["= \\text{undefined}"]);
  assert.equal(undefinedReason(7, 7), null);
  const reason = undefinedReason(7, 9)!;
  assert.equal(reason.text.length, reason.tex.length + 1);
  assert.deepEqual(reason.tex, ["P(7, 9)", "k \\leq n", "9", "7"]);
});

test("typed values are checked", () => {
  assert.equal(parseWhole(" 12 "), 12);
  assert.equal(parseWhole("2.5"), null);
  assert.equal(parseWhole(""), null);
  assert.equal(inputProblem("7", "3", 30), null);
  // k > n is not a problem with the typing: P(n, k) is undefined then, and the figure says why.
  assert.equal(inputProblem("7", "9", 30), null);
  assert.match(inputProblem("", "3", 30)!, /whole number for <i>n<\/i>/);
  assert.match(inputProblem("7", "-1", 30)!, /whole number for <i>k<\/i>/);
  assert.match(inputProblem("31", "2", 30)!, /up to 30/);
});
