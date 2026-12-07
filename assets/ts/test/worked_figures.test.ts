// Figures that work out what the reader types: decimal expansions by long division, convolutions of lists, and
// weighted averages and expected values.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fraction } from "../src/matrix/fraction";
import { decimalTex, fractionProblem, longDivision } from "../src/figures/decimal_expansion";
import { convolve, entryLine, polynomialTex, termIndices } from "../src/figures/list_convolution";
import { expectedValueBlock, weightedAverageBlock } from "../src/figures/weighted_average";

const F = fraction;
const list = (...xs: number[]) => xs.map(x => F(x));

test("decimal expansions by long division", () => {
  const seventh = longDivision(1n, 7n);
  assert.equal(seventh.repeatFrom, 1);
  assert.deepEqual(seventh.steps.map(s => Number(s.digit)), [0, 1, 4, 2, 8, 5, 7]);
  assert.equal(decimalTex(seventh), "0.\\overline{142857}");
  assert.equal(decimalTex(longDivision(3n, 8n)), "0.375");
  assert.equal(longDivision(3n, 8n).repeatFrom, null);
  assert.equal(decimalTex(longDivision(1n, 6n)), "0.1\\overline{6}");
  assert.equal(decimalTex(longDivision(22n, 7n)), "3.\\overline{142857}");
  assert.equal(decimalTex(longDivision(-1n, 3n)), "-0.\\overline{3}");
  assert.equal(decimalTex(longDivision(6n, 3n)), "2");
  assert.equal(decimalTex(longDivision(0n, 5n)), "0");
  // 1/97 repeats after 96 digits: the bar covers the first 40 and "…".
  assert.match(decimalTex(longDivision(1n, 97n)), /^0\.\\overline\{0103\d{36}\\ldots\}$/);
  assert.equal(fractionProblem("1", "7", 999), null);
  assert.match(fractionProblem("1", "0", 999)!, /can't be 0/);
  assert.match(fractionProblem("1.5", "7", 999)!, /integer for the numerator/);
  assert.match(fractionProblem("1", "1000", 999)!, /up to 999/);
});

test("convolutions of lists", () => {
  assert.deepEqual(convolve(list(1, 2), list(1, 3)), list(1, 5, 6));
  // The sum of two dice: the convolution of the counts of each face.
  const die = list(1, 1, 1, 1, 1, 1);
  assert.deepEqual(convolve(die, die), list(1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1));
  assert.deepEqual(termIndices(1, 1, 1), [0, 1]);
  assert.deepEqual(termIndices(0, 1, 1), [0]);
  assert.equal(entryLine(list(1, 2), list(1, 3), 1), "= a_{0} b_{1} + a_{1} b_{0} = 1(3) + 2(1) = 5");
  assert.equal(entryLine(list(1, 2), list(1, 3), 2), "= a_{1} b_{1} = 2(3) = 6");
  assert.equal(entryLine(list(1, 2), list(1, 3), 0), "= a_{0} b_{0} = 1(1) = 1");
  assert.equal(polynomialTex(list(1, 5, 6)), "1 + 5x + 6x^{2}");
  assert.equal(polynomialTex(list(0, -1, 1)), "-x + x^{2}");
  assert.equal(polynomialTex(list(0, 0)), "0");
});

test("weighted averages and expected values", () => {
  // An A (4.0) in a 3-credit course and a C (2.0) in a 1-credit course.
  assert.deepEqual(weightedAverageBlock(list(4, 2), list(3, 1)).block, {
    left: "\\frac{w_{1} x_{1} + w_{2} x_{2}}{w_{1} + w_{2}}",
    lines: ["= \\frac{3(4) + 1(2)}{3 + 1}", "= \\frac{14}{4} = 3.5"],
  });
  assert.match(weightedAverageBlock(list(4, 2), list(0, 0)).problem!, /add up to 0/);
  // A fair die.
  const die = expectedValueBlock(list(1, 2, 3, 4, 5, 6), Array(6).fill(F(1, 6)));
  assert.equal(die.problem, undefined);
  assert.deepEqual(die.block.lines.slice(-1), ["= 3.5"]);
  assert.equal(die.block.lines[1], "= 1(1/6) + 2(1/6) + 3(1/6) + 4(1/6) + 5(1/6) + 6(1/6)");
  assert.match(expectedValueBlock(list(1, 2), [F(1, 2), F(1, 4)]).problem!, /add up to 0\.75, not 1/);
});
