// The mean-points figure: numbers as points that the reader drags, and their mean.
import { test } from "node:test";
import assert from "node:assert/strict";
import { extremeCalc, extremeValue, meanCalc, meanLabel, meanValue } from "../src/figures/mean_points";

test("the mean is worked out in one line, from the numbers to the value", () => {
  assert.equal(meanCalc([2, 4, 9]), "\\operatorname{mean}(2\\mathpunct{,} 4\\mathpunct{,} 9) = \\frac{2 + 4 + 9}{3} = \\frac{15}{3} = 5");
  assert.equal(meanCalc([2, 4, 10]), "\\operatorname{mean}(2\\mathpunct{,} 4\\mathpunct{,} 10) = \\frac{2 + 4 + 10}{3} = \\frac{16}{3} \\approx 5.33");
  // With the largest value 10, each number keeps room for 2 digits, and the sum (of 3 of them) too.
  assert.equal(meanCalc([2, 4, 9], t => t, t => t, 10), "\\operatorname{mean}({\\phantom{10}\\llap{2}}\\mathpunct{,} {\\phantom{10}\\llap{4}}\\mathpunct{,} {\\phantom{10}\\llap{9}}) = \\frac{{\\phantom{10}\\llap{2}} + {\\phantom{10}\\llap{4}} + {\\phantom{10}\\llap{9}}}{3} = \\frac{{15}}{3} = 5");
  assert.equal(meanCalc([3, 4]), "\\operatorname{mean}(3\\mathpunct{,} 4) = \\frac{3 + 4}{2} = \\frac{7}{2} = 3.5");
});

test("the numbers and the mean are written in their own colors, and the rest is not", () => {
  const num = (t: string) => `N{${t}}`, mean = (t: string) => `M{${t}}`;
  assert.equal(meanCalc([10, 4], num, mean), "M{\\operatorname{mean}(}N{10}\\mathpunct{M{,}} N{4}M{)} = \\frac{N{10} + N{4}}{2} = \\frac{14}{2} = M{7}");
});

test("the mean's label matches the box: exact within 2 decimals, and otherwise rounded", () => {
  assert.deepEqual(meanValue([3, 4]), { exact: true, value: "3.5" });
  assert.deepEqual(meanValue([1, 1, 2]), { exact: false, value: "1.33" });
  assert.deepEqual(meanLabel([2, 4, 9]), { text: "mean = 5", tex: "\\text{mean} = 5" });
  assert.deepEqual(meanLabel([2, 4, 10]), { text: "mean ≈ 5.33", tex: "\\text{mean} \\approx 5.33" });
  assert.equal(meanLabel([0, 0, 0]).text, "mean = 0");
});

test("the maximum and minimum are picked out of the numbers, and every number equal to them is marked", () => {
  assert.equal(extremeValue("maximum", [4, 9, 2, 6]), 9);
  assert.equal(extremeValue("minimum", [4, 9, 2, 6]), 2);
  assert.equal(extremeCalc("maximum", [4, 9, 2]), "\\operatorname{maximum}(4\\mathpunct{,} 9\\mathpunct{,} 2) = 9");
  const num = (t: string) => `N{${t}}`, mark = (t: string) => `M{${t}}`;
  assert.equal(extremeCalc("minimum", [2, 9, 2], num, mark), "M{\\operatorname{minimum}(}M{2}\\mathpunct{M{,}} N{9}\\mathpunct{M{,}} M{2}M{)} = M{2}");
});
