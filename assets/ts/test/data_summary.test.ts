// The data-summary figure (mean, median, mode, range, variance, …) and the exact numbers of figures (exact.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { fraction } from "../src/matrix/fraction";
import {
  decimalText, exactRoot, exactTex, integerRoot, parseList, productTex, sumTex, valueTex,
} from "../src/figures/exact";
import {
  STATS, STAT_TITLES, listProblem, meanOf, medianOf, middleIndices, modesOf, sampleVarianceOf, statBlock, varianceOf,
} from "../src/figures/data_summary";

const F = fraction;
const list = (...xs: number[]) => xs.map(x => F(x));

test("exact numbers are written as integers, short decimals, or fractions", () => {
  assert.equal(decimalText(F(5)), "5");
  assert.equal(decimalText(F(-11, 4)), "-2.75");
  assert.equal(decimalText(F(1, 20)), "0.05");
  assert.equal(decimalText(F(1, 3)), null);
  assert.equal(decimalText(F(1, 2 ** 6)), null, "more than 4 decimals");
  assert.equal(exactTex(F(26, 3)), "\\frac{26}{3}");
  assert.equal(exactTex(F(-26, 3)), "-\\frac{26}{3}");
  assert.equal(exactTex(F(26, 3), false), "26/3");
  assert.equal(valueTex(F(26, 3)), "\\frac{26}{3} \\approx 8.67");
  assert.equal(valueTex(F(7, 2)), "3.5");
  assert.equal(sumTex(list(2, -3, 4)), "2 - 3 + 4");
  assert.equal(sumTex(list(-2, 3)), "-2 + 3");
  assert.equal(productTex(list(2, 4, 9)), "2(4)(9)");
  assert.equal(productTex(list(-1, 3)), "(-1)(3)");
  assert.equal(productTex([F(1, 3), F(3)]), "\\left(\\frac{1}{3}\\right)(3)");
  assert.equal(productTex([F(1, 2), F(3)]), "0.5(3)");
});

test("typed lists and exact roots", () => {
  assert.deepEqual(parseList("2, 4,9"), { values: list(2, 4, 9) });
  assert.deepEqual(parseList(" 1.5 -3; 1/2 "), { values: [F(3, 2), F(-3), F(1, 2)] });
  assert.deepEqual(parseList("2, x"), { bad: "x" });
  assert.equal(integerRoot(72n, 3), null);
  assert.equal(integerRoot(64n, 3), 4n);
  assert.deepEqual(exactRoot(F(9, 4), 2), F(3, 2));
  assert.equal(exactRoot(F(26, 3), 2), null);
  assert.equal(listProblem("2, 4, 9", 10), null);
  assert.match(listProblem("2, four", 10)!, /“four” isn't a number/);
  assert.match(listProblem("", 10)!, /Type numbers/);
  assert.match(listProblem("1 2 3 4", 3)!, /up to 3/);
});

test("the statistics", () => {
  const xs = list(2, 4, 9);
  assert.deepEqual(meanOf(xs), F(5));
  assert.deepEqual(medianOf(list(9, 2, 4)), F(4));
  assert.deepEqual(medianOf(list(1, 4, 3, 2)), F(5, 2));
  assert.deepEqual(middleIndices(5), [2]);
  assert.deepEqual(middleIndices(4), [1, 2]);
  assert.deepEqual(modesOf(list(1, 3, 1, 2, 3)), { values: list(1, 3), count: 2 });
  assert.deepEqual(varianceOf(xs), F(26, 3));
  assert.deepEqual(sampleVarianceOf(xs), F(13));
  assert.equal(sampleVarianceOf(list(5)), null);
});

test("the calculations of the statistics", () => {
  const xs = list(2, 4, 9);
  assert.deepEqual(statBlock("mean", xs).block, {
    left: "\\bar{x}",
    lines: ["= \\frac{x_{1} + x_{2} + x_{3}}{3}", "= \\frac{2 + 4 + 9}{3}", "= \\frac{15}{3} = 5"],
  });
  assert.deepEqual(statBlock("mean", list(1, 2, 2), { words: true }).block, {
    left: "\\operatorname{mean}(1, 2, 2)",
    lines: ["= \\frac{1 + 2 + 2}{3}", "= \\frac{5}{3} \\approx 1.67"],
  });
  // The median sorts the list first, and marks the middle numbers.
  const median = statBlock("median", list(9, 2, 4, 6)).block;
  assert.equal(median.left, "\\operatorname{median}(9, 2, 4, 6)");
  assert.match(median.lines[0], /^= \\operatorname\{median\}\(2, \{\\color.*\{4\}\}, \{\\color.*\{6\}\}, 9\)$/);
  assert.equal(median.lines[1], "= \\frac{4 + 6}{2} = 5");
  // A sorted list is marked on the left.
  const sortedMedian = statBlock("median", xs).block;
  assert.match(sortedMedian.left, /^\\operatorname\{median\}\(2, \{\\color.*\{4\}\}, 9\)$/);
  assert.deepEqual(sortedMedian.lines, ["= 4"]);
  assert.deepEqual(statBlock("mode", list(1, 3, 1, 3, 5)).block.lines.slice(-1), ["= 1 \\text{ and } 3"]);
  assert.deepEqual(statBlock("range", list(4, -3, 9)).block.lines.slice(-1), ["= 9 - (-3) = 12"]);
  assert.deepEqual(statBlock("variance", xs).block.lines, [
    "= \\frac{(x_{1} - \\bar{x})^2 + (x_{2} - \\bar{x})^2 + (x_{3} - \\bar{x})^2}{3}",
    "= \\frac{(2 - 5)^2 + (4 - 5)^2 + (9 - 5)^2}{3}",
    "= \\frac{9 + 1 + 16}{3}",
    "= \\frac{26}{3} \\approx 8.67",
  ]);
  assert.equal(statBlock("sample_variance", xs).block.lines.slice(-1)[0], "= \\frac{26}{2} = 13");
  assert.match(statBlock("sample_variance", list(5)).problem!, /undefined/);
  assert.deepEqual(statBlock("standard_deviation", xs).block.lines, ["= \\sqrt{\\operatorname{Var}}", "= \\sqrt{\\frac{26}{3}} \\approx 2.94"]);
  assert.deepEqual(statBlock("standard_deviation", list(1, 3)).block.lines.slice(-1), ["= \\sqrt{1} = 1"]);
  // A mean that is a fraction goes in stretchy parentheses.
  assert.equal(statBlock("variance", list(1, 2, 2)).block.lines[1], "= \\frac{\\left(1 - \\frac{5}{3}\\right)^2 + \\left(2 - \\frac{5}{3}\\right)^2 + \\left(2 - \\frac{5}{3}\\right)^2}{3}");
});

test("the geometric mean", () => {
  assert.deepEqual(statBlock("geometric_mean", list(2, 4, 9)).block, {
    left: "\\sqrt[3]{x_{1} x_{2} x_{3}}",
    lines: ["= \\sqrt[3]{2(4)(9)}", "= \\sqrt[3]{72} \\approx 4.16"],
  });
  assert.deepEqual(statBlock("geometric_mean", list(4, 9)).block.lines, ["= \\sqrt{4(9)}", "= \\sqrt{36} = 6"]);
  assert.deepEqual(statBlock("geometric_mean", list(2, 8), { words: true }).block, { left: "\\sqrt{2(8)}", lines: ["= \\sqrt{16} = 4"] });
  assert.match(statBlock("geometric_mean", list(2, -8)).problem!, /positive/);
});

test("STAT_TITLES: every statistic has a heading, capitalized like a heading", () => {
  for (const stat of STATS) assert.match(STAT_TITLES[stat], /^[A-Z][a-z ]+$/, stat);
  assert.equal(STAT_TITLES.geometric_mean, "Geometric mean");
});

test("with colors, the data are blue and the mean vermillion", () => {
  const blue = (t: string) => `{\\color[RGB]{0,114,178}{${t}}}`;
  const verm = (t: string) => `{\\color[RGB]{213,94,0}{${t}}}`;
  const xs = list(2, 4, 9);
  assert.deepEqual(statBlock("mean", xs, { colors: true }).block, {
    left: verm("\\bar{x}"),
    lines: [
      `= \\frac{${blue("x_{1}")} + ${blue("x_{2}")} + ${blue("x_{3}")}}{3}`,
      `= \\frac{${blue("2")} + ${blue("4")} + ${blue("9")}}{3}`,
      `= \\frac{15}{3} = ${verm("5")}`,
    ],
  });
  assert.equal(statBlock("mean", list(1, 2, 2), { words: true, colors: true }).block.left,
    `${verm("\\operatorname{mean}(")}${blue("1")}, ${blue("2")}, ${blue("2")}${verm(")")}`);
  const variance = statBlock("variance", xs, { colors: true }).block.lines;
  assert.equal(variance[0], `= \\frac{(${blue("x_{1}")} - ${verm("\\bar{x}")})^2 + (${blue("x_{2}")} - ${verm("\\bar{x}")})^2 + (${blue("x_{3}")} - ${verm("\\bar{x}")})^2}{3}`);
  assert.equal(variance[1], `= \\frac{(${blue("2")} - ${verm("5")})^2 + (${blue("4")} - ${verm("5")})^2 + (${blue("9")} - ${verm("5")})^2}{3}`);
  // The squares and the variance itself stay black.
  assert.deepEqual(variance.slice(2), ["= \\frac{9 + 1 + 16}{3}", "= \\frac{26}{3} \\approx 8.67"]);
});
