import { test } from "node:test";
import assert from "node:assert/strict";
import { factorialCalc, factorialFactorsTex, factorialInputProblem } from "../src/figures/factorial";

test("the factors of n!", () => {
  assert.equal(factorialFactorsTex(1), "1");
  assert.equal(factorialFactorsTex(4), "1 \\cdot 2 \\cdot 3 \\cdot 4");
  assert.equal(factorialFactorsTex(6, t => `[${t}]`), "1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot [6]");
  assert.equal(factorialFactorsTex(10), "1 \\cdot 2 \\cdot 3 \\cdots 9 \\cdot 10");
  assert.equal(factorialFactorsTex(7, t => `[${t}]`), "1 \\cdot 2 \\cdot 3 \\cdots 6 \\cdot [7]");
});

test("the calculation of n!", () => {
  assert.deepEqual(factorialCalc(0), ["= 1 \\quad \\text{(a product with no factors)}"]);
  assert.deepEqual(factorialCalc(1), ["= 1"]);
  assert.deepEqual(factorialCalc(4), ["= 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24"]);
  assert.deepEqual(factorialCalc(10), ["= \\underbrace{1 \\cdot 2 \\cdot 3 \\cdots 9 \\cdot 10}_{10 \\text{ factors}}", "= 3\\,628\\,800"]);
  assert.equal(factorialCalc(20)[1], "= 2\\,432\\,902\\,008\\,176\\,640\\,000");
});

test("typed values of n", () => {
  assert.equal(factorialInputProblem("5", 20), null);
  assert.equal(factorialInputProblem("0", 20), null);
  assert.match(factorialInputProblem("", 20)!, /whole number/);
  assert.match(factorialInputProblem("-3", 20)!, /whole number/);
  assert.match(factorialInputProblem("21", 20)!, /up to 20/);
});
