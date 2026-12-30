import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { cantorFunction, parseFormula } from "../src/figures/expression";
import {
  awayFromGraph, fitRange, lambdaAt, plotColorTex, sampleRuns, sampleTipTex, substituteProbe, substituteSliders, nearestIndex, termCalculation, termName, termRadius, termText, termValueTex, uniformSample, zoomRange, nearestPart, snapProbe,
} from "../src/figures/function_plot";
import { choiceParams, firstChoice, withMathLabels } from "../src/figures/widget";
import { seeded } from "../src/figures/matched_filter";
import { tickLabel } from "../src/common/scene3d";
import { equalRanges } from "../src/figures/plot2d";

const at = (src: string, x: number, v = "x") => parseFormula(src, v)(x);

test("parseFormula reads operators with the usual precedence", () => {
  assert.equal(at("1 + 2 * 3", 0), 7);
  assert.equal(at("(1 + 2) * 3", 0), 9);
  assert.equal(at("2^3^2", 0), 512);
  assert.equal(at("-x^2", 3), -9);
  assert.equal(at("2^-1", 0), 0.5);
  assert.equal(at("x - 1 - 1", 5), 3);
  assert.equal(at("8 / 4 / 2", 0), 1);
  assert.equal(at("x−1", 3), 2);
});

test("parseFormula reads products written without a times sign", () => {
  assert.equal(at("2x", 3), 6);
  assert.equal(at("2x^2 + x", 2), 10);
  assert.equal(at("(x + 1)(x - 1)", 3), 8);
  assertClose(at("x sin(1/x)", 0.5), 0.5 * Math.sin(2));
  assertClose(at("x^2 sin(1/x)", 0.5), 0.25 * Math.sin(2));
  assertClose(at("2 pi", 0), 2 * Math.PI);
});

test("parseFormula knows the functions and constants, and another variable", () => {
  assertClose(at("exp(-abs(t))", -2, "t"), Math.exp(-2));
  assertClose(at("e^t", 1, "t"), Math.E);
  assertClose(at("ln(e)", 0), 1);
  assertClose(at("sqrt(x - 4)", 13), 3);
  assertClose(at("sin x", Math.PI / 2), 1);
  assertClose(at("arctan(r)", 1, "r"), Math.PI / 4);
  assertClose(at("1 / ln(1/x)", 0.25), 1 / Math.log(4));
  assert.ok(Number.isNaN(at("sqrt(x)", -1)));
});

test("parseFormula rejects what it can't read", () => {
  assert.throws(() => parseFormula("x +"));
  assert.throws(() => parseFormula("(x"));
  assert.throws(() => parseFormula("y + 1"));
  assert.throws(() => parseFormula("x ? 2"));
  assert.throws(() => parseFormula("x)"));
});

test("the Cantor function", () => {
  assert.equal(cantorFunction(0), 0);
  assert.equal(cantorFunction(1), 1);
  assert.equal(cantorFunction(0.5), 0.5);
  assertClose(cantorFunction(1 / 3), 0.5, 1e-9);
  // Constant on the removed interval (1/9, 2/9).
  assertClose(cantorFunction(0.15), 0.25, 1e-9);
  assertClose(cantorFunction(0.2), 0.25, 1e-9);
  assertClose(cantorFunction(1 / 4), 1 / 3, 1e-9);
  assertClose(cantorFunction(3 / 4), 2 / 3, 1e-9);
});

test("sampleRuns breaks at asymptotes and at values that aren't numbers", () => {
  const tan = sampleRuns(Math.tan, -3, 3, 600, 10);
  // tan has asymptotes at ±π/2 in [−3, 3], so it is drawn in three pieces.
  assert.equal(tan.length, 3);
  const sqrt = sampleRuns(Math.sqrt, -1, 1, 200, 10);
  assert.equal(sqrt.length, 1);
  assert.ok(sqrt[0][0][0] >= 0);
  assert.equal(sampleRuns(x => x, 0, 1, 10, 10)[0].length, 11);
});

test("fitRange shows the values with a margin, and the x-axis when nearby", () => {
  const [lo, hi] = fitRange([1, 2, 3, 4]);
  assert.ok(lo <= 0 && hi > 4);
  const [lo2, hi2] = fitRange([100, 101]);
  assert.ok(lo2 > 99 && lo2 < 100 && hi2 > 101);
  const [lo3, hi3] = fitRange([5, 5]);
  assert.ok(lo3 < 5 && hi3 > 5);
  assert.deepEqual(fitRange([NaN]), [-1, 1]);
});

test("zoomRange stretches about a height that keeps its place", () => {
  const [y0, y1] = zoomRange([1, 2], 1.5, 10);
  assertClose(y0, 1.45, 1e-12);
  assertClose(y1, 1.55, 1e-12);
  // Off center: a quarter of the way up stays a quarter of the way up.
  const [z0, z1] = zoomRange([0, 4], 1, 4);
  assertClose(z0, 0.75, 1e-12);
  assertClose(z1, 1.75, 1e-12);
  assert.deepEqual(zoomRange([0, 4], 1, 1), [0, 4]);
});

test("termText drops rounding error but keeps the digits of a decimal approximation", () => {
  assert.equal(termText(Math.floor(1e7 * Math.SQRT2) / 1e7), "1.4142135");
  assert.equal(termText(0.1 + 0.2), "0.3");
  assert.equal(termText(-2), "-2");
});

test("tickLabel shows as many decimals as the tick step needs", () => {
  assert.equal(tickLabel(1.4), "1.4");
  assert.equal(tickLabel(1.23456), "1.23");
  assert.equal(tickLabel(-0.5), "−0.5");
  assert.equal(tickLabel(14142 * 0.0001, 0.0001), "1.4142");
  assert.equal(tickLabel(1.41421 + 2e-6, 5e-6), "1.414212");
  assert.equal(tickLabel(1.5, 0.5), "1.5");
});

test("termName puts the index in place of the variable in the subscript", () => {
  assert.equal(termName("a_n", "n", 3), "a_{3}");
  assert.equal(termName("x_{k}", "k", 12), "x_{12}");
  assert.equal(termName("y", "n", 3), "y \\text{ at } n = 3");
});

test("equalRanges widens the range with more room per unit, about its center", () => {
  // 400 × 300 pixels for x in [0, 4] (100 px per unit) and y in [0, 2] (150 px per unit): y widens to 3 units.
  assert.deepEqual(equalRanges([0, 4], [0, 2], 400, 300), [[0, 4], [-0.5, 2.5]]);
  // The other way: x widens.
  assert.deepEqual(equalRanges([-1, 1], [0, 4], 300, 300), [[-2, 2], [0, 4]]);
  // Already equal: unchanged.
  assert.deepEqual(equalRanges([-3, 3], [-3, 3], 500, 500), [[-3, 3], [-3, 3]]);
});

test("nearestPart finds the part near the pointer, the nearest of several, and none far from all", () => {
  const parts = [
    { id: "curve", lines: [[[0, 0], [100, 0]], [[0, 50], [100, 50]]] as [number, number][][] },
    { id: "segment", lines: [[[0, -20], [0, 20]]] as [number, number][][] },
  ];
  assert.equal(nearestPart(parts, [50, 5], 8), "curve");
  assert.equal(nearestPart(parts, [50, 47], 8), "curve");
  assert.equal(nearestPart(parts, [-3, 10], 8), "segment");
  // Within reach of both: 2 from the segment, and about 4.5 from the curve.
  assert.equal(nearestPart(parts, [-2, 4], 8), "segment");
  assert.equal(nearestPart(parts, [50, 25], 8), null);
  assert.equal(nearestPart([{ id: "empty", lines: [] }], [0, 0], 8), null);
});

test("awayFromGraph points across the graph, away from the other end of the chord", () => {
  // A graph going down to the right (in canvas pixels, y grows downward), with the other end up and to the right.
  const [ux, uy] = awayFromGraph([1, 1], [10, -2]);
  assertClose(Math.hypot(ux, uy), 1);
  assert.ok(ux * 10 + uy * -2 <= 0);
  assertClose(ux * 1 + uy * 1, 0);
  // A flat graph: straight down when the other end is above.
  const [fx, fy] = awayFromGraph([0, 0], [5, -3]);
  assert.deepEqual([fx, fy], [0, 1]);
});

test("lambdaAt goes from 0 to 1 and back once a period", () => {
  assertClose(lambdaAt(0, 8), 0);
  assertClose(lambdaAt(2, 8), 0.5);
  assertClose(lambdaAt(4, 8), 1);
  assertClose(lambdaAt(8, 8), 0);
});

test("uniformSample draws hundredths from the whole interval, the same ones for the same seed", () => {
  const xs = uniformSample(seeded(1), 2000, -1, 1);
  assert.equal(xs.length, 2000);
  for (const x of xs) {
    assert.ok(x >= -1 && x <= 1);
    assertClose(x * 100, Math.round(x * 100));
  }
  // Both halves of the interval, and both ends, which are hundredths too.
  assert.ok(xs.filter(x => x < 0).length > 900 && xs.filter(x => x > 0).length > 900);
  assert.ok(xs.includes(-1) && xs.includes(1));
  assert.deepEqual(uniformSample(seeded(1), 20, -1, 1), xs.slice(0, 20));
  assert.notDeepEqual(uniformSample(seeded(2), 20, -1, 1), xs.slice(0, 20));
});

test("uniformSample picks a value by where the random number falls, and nothing from an interval without hundredths", () => {
  // The 201 hundredths from -1 to 1 split [0, 1) evenly, so 0 gives -1, 0.5 gives 0, and just under 1 gives 1.
  const values = [0, 0.5, 0.999999];
  let i = 0;
  assert.deepEqual(uniformSample(() => values[i++], 3, -1, 1), [-1, 0, 1]);
  assert.deepEqual(uniformSample(() => 0.5, 1, 0.5, 0.5), [0.5]);
  assert.deepEqual(uniformSample(() => 0.5, 3, 0.001, 0.009), []);
});

test("sampleTipTex names a value of the sample and its point on the graph", () => {
  assert.deepEqual(sampleTipTex(["X", "Y"], 0.42, 0.42 * 0.42), ["X = 0.42", "(X, Y) = (0.42, 0.1764)"]);
  assert.deepEqual(sampleTipTex(["x", "y"], -0.5, 0.25), ["x = -0.5", "(x, y) = (-0.5, 0.25)"]);
  assert.deepEqual(sampleTipTex(["X", "Y"], -1, 1), ["X = -1", "(X, Y) = (-1, 1)"]);
  assert.deepEqual(sampleTipTex(["X", "Y"], 0.03, 0.03 * 0.03), ["X = 0.03", "(X, Y) = (0.03, 0.0009)"]);
});

test("choiceParams puts a choice's own params in place of the figure's, without the choices", () => {
  const params = { x: [-3, 3], y: [-2, 2], curves: [{ f: "x" }], choice_label: "f is", choice: 1, choices: [{ label: "A" }] };
  assert.deepEqual(choiceParams(params, { label: "Up", curves: [{ f: "x^3" }], y: [-1, 1] }), { x: [-3, 3], y: [-1, 1], curves: [{ f: "x^3" }] });
  // A choice without params of its own keeps the figure's.
  assert.deepEqual(choiceParams(params, { label: "Same" }), { x: [-3, 3], y: [-2, 2], curves: [{ f: "x" }] });
});

test("firstChoice is the params' choice, rounded and kept in the list", () => {
  assert.equal(firstChoice({}, 3), 0);
  assert.equal(firstChoice({ choice: 2 }, 3), 2);
  assert.equal(firstChoice({ choice: 1.6 }, 3), 2);
  assert.equal(firstChoice({ choice: 7 }, 3), 2);
  assert.equal(firstChoice({ choice: -1 }, 3), 0);
  assert.equal(firstChoice({ choice: "two" }, 3), 0);
});

test("substituteProbe puts x's value in for @, in parentheses when it is negative", () => {
  const tex = "\\sigma(@) = \\frac{1}{1 + e^{-@}}";
  assert.equal(substituteProbe(tex, "1.00", false), "\\sigma(1.00) = \\frac{1}{1 + e^{-1.00}}");
  assert.equal(substituteProbe(tex, "-2.00", true), "\\sigma(-2.00) = \\frac{1}{1 + e^{-(-2.00)}}");
  assert.equal(substituteProbe("f(x)", "1.00", false), "f(x)");
});

test("substituteSliders puts the sliders' values into a formula, flipping the sign before a negative value", () => {
  const vals = [{ name: "L", value: "2.0" }, { name: "k", value: "1.5" }, { name: "c", value: "-1.0", wrap: (t: string) => `[${t}]` }];
  assert.equal(substituteSliders("\\dfrac{@L}{1 + e^{-@k (x - @c)}}", vals), "\\dfrac{2.0}{1 + e^{-1.5 (x + [1.0])}}");
  assert.equal(substituteSliders("@c + x", vals), "[-1.0] + x");
});

test("plotColorTex colors each \\plotcolor name in its plot color and leaves the rest", () => {
  assert.equal(
    plotColorTex("(\\plotcolor{8}{x_0}, \\plotcolor{1}{L}/2)"),
    "({\\color[RGB]{123,63,168}{x_0}}, {\\color[RGB]{213,94,0}{L}}/2)",
  );
  assert.equal(plotColorTex("(a, f(a))"), "(a, f(a))");
});

test("snapProbe jumps to the nearest target within reach and otherwise keeps x", () => {
  assert.equal(snapProbe(1.04, [1], 0.05), 1);
  assert.equal(snapProbe(0.9, [1], 0.05), 0.9);
  assert.equal(snapProbe(1.5, [], 0.05), 1.5);
  assert.equal(snapProbe(1.03, [1, 1.05], 0.05), 1.05);
});

test("termValueTex says whether a term's value is rounded", () => {
  assert.equal(termValueTex(-1, 3), "= -1");
  assert.equal(termValueTex(0.25, 3), "= 0.25");
  assert.equal(termValueTex(1 / 3, 3), "\\approx 0.333");
  assert.equal(termValueTex(-4 / 3, 3), "\\approx -1.333");
  assert.equal(termValueTex(1.4142135, 7), "= 1.4142135");
  assert.equal(termValueTex(0, 3), "= 0");
  assert.equal(termValueTex(2 ** -29, 3), "\\approx 1.9 \\times 10^{-9}");
  assert.equal(termValueTex(2 ** -40, 3), "\\approx 9.1 \\times 10^{-13}");
});

test("termRadius shrinks the dots of terms close together", () => {
  assert.equal(termRadius(40), 6);
  assert.equal(termRadius(10), 4);
  assert.equal(termRadius(1), 2.5);
});

test("termCalculation puts n into the formula", () => {
  assert.equal(termCalculation("a_{3}", "(-1)^{@ + 1}", 3, "= 1"), "\\displaystyle a_{3} = (-1)^{3 + 1} = 1");
  assert.equal(termCalculation("a_{3}", "1/@", 3, "\\approx 0.333", t => `<${t}>`), "\\displaystyle a_{3} = 1/<3> \\approx 0.333");
  assert.equal(termCalculation("a_{3}", "@", 3, "= 3"), "\\displaystyle a_{3} = 3");
});

test("nearestIndex finds the term nearest a place on the axis", () => {
  assert.equal(nearestIndex([1, 2, 3], 2.4), 2);
  assert.equal(nearestIndex([1, 2, 3], -5), 1);
  assert.equal(nearestIndex([1, 2, 3], 9), 3);
  assert.equal(nearestIndex([], 1), null);
});

test("withMathLabels makes math labels of the parts between $ signs, and keeps the rest", () => {
  assert.equal(withMathLabels("$f$ is"), '<span class="dict-figure__math-label" data-tex="f"></span> is');
  assert.equal(withMathLabels("The <b>loop</b> is"), "The <b>loop</b> is");
});
