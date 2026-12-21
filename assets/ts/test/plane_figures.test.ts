// Figures in the plane and on graphs: distances and norms, the dot product, Euler's methods, and the roots of a
// polynomial.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { chebyshevLegLabels, colorNameAndValue, distance, distanceLine, distanceLines, distanceName, unitBall } from "../src/figures/distances";
import { dot, dotLines, nearestGridPoint, orthogonalPartner, smoothPartner, turnToward, orthogonalVerdict, productRectangles, projectionFoot, rectangleKeyTex, boxFits, tipLabel } from "../src/figures/dot_product";
import { cubicStep, cubicStepLines, cubicValues, eulerValues, rotationStepLines, rotationStepMatrix, rotationValues, stepFactor, stepLines, stepSlopes } from "../src/figures/euler_method";
import { cfTex, complexTex, evalPoly, exactRootNear, numericRoots, parseCoefficients, planeRanges, polyTex, rootChecks, sumLines } from "../src/figures/polynomial_roots";
import { fraction } from "../src/matrix/fraction";
import { snapDecimals } from "../src/figures/widget";

const F = (...xs: number[]) => xs.map(x => fraction(x));

test("distances and norms", () => {
  assert.equal(distance("euclidean", [1, 1], [4, 5]), 5);
  assert.equal(distance("taxicab", [1, 1], [4, 5]), 7);
  assert.equal(distance("chebyshev", [1, 1], [4, 5]), 4);
  assert.equal(distanceLine("euclidean", [1, 1], [4, 5]), "d_{2}(p, q) = \\sqrt{(p_1 - q_1)^2 + (p_2 - q_2)^2} = \\sqrt{(1 - 4)^2 + (1 - 5)^2} = \\sqrt{25} = 5");
  assert.equal(distanceLine("taxicab", [1, -1], [4, 5]), "d_{1}(p, q) = \\abs{p_1 - q_1} + \\abs{p_2 - q_2} = \\abs{1 - 4} + \\abs{-1 - 5} = 3 + 6 = 9");
  assert.deepEqual(distanceLines("chebyshev", [1, 1], [4, 5]), ["d_{\\infty}(p, q) = \\max(\\abs{p_1 - q_1}, \\abs{p_2 - q_2})", "\\phantom{d_{\\infty}(p, q)} = \\max(3, 4) = 4"]);
  assert.deepEqual(distanceLines("chebyshev", [1, 1], [4, 5], false, true), ["d_{\\infty}(p, q) = \\max(3, 4) = 4"]);
  assert.equal(distanceLine("chebyshev", [1, 1], [4, 5]), "d_{\\infty}(p, q) = \\max(\\abs{p_1 - q_1}, \\abs{p_2 - q_2}) = \\max(3, 4) = 4");
  assert.equal(distanceLine("euclidean", [1, 1], [0, 0], true), "\\norm{x}_{2} = \\sqrt{x_1^2 + x_2^2} = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1.41");
  assert.equal(distanceLine("taxicab", [-3, 4], [0, 0], true), "\\norm{x}_{1} = \\abs{x_1} + \\abs{x_2} = \\abs{(-3)} + \\abs{4} = 3 + 4 = 7");
});

test("distances with steady widths", () => {
  const room = { decimals: 0, max: 9 };
  // Each difference keeps room for 2 digits, the sum of squares for 3, and the value keeps 2 decimals.
  assert.equal(distanceLine("taxicab", [1, -1], [4, 5], false, room), "d_{1}(p, q) = \\abs{p_1 - q_1} + \\abs{p_2 - q_2} = \\abs{{1} - {4}} + \\abs{{-1} - {5}} = {\\phantom{18}\\llap{3}} + {\\phantom{18}\\llap{6}} = 9");
  assert.match(distanceLine("euclidean", [1, 1], [4, 5], false, room), /\\sqrt\{\{\\phantom\{648\}\\llap\{25\}\}\} = 5\.00$/);
  assert.match(distanceLine("euclidean", [1, 1], [0, 0], true, room), /\\approx 1\.41$/);
});

test("the unit balls", () => {
  assert.deepEqual(unitBall("taxicab", [1, 2]), [[2, 2], [1, 3], [0, 2], [1, 1], [2, 2]]);
  assert.deepEqual(unitBall("chebyshev"), [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]]);
  // Every point of the circle is at Euclidean distance 1 from its center.
  for (const [x, y] of unitBall("euclidean", [3, -1])) assertClose(Math.hypot(x - 3, y + 1), 1);
});

test("the box colors only a distance's name and value", () => {
  const V = (tex: string) => `{\\color[RGB]{213,94,0}{${tex}}}`;
  const [first, second] = distanceLines("taxicab", [1, 1], [4, 5]).map(l => colorNameAndValue(l, distanceName("taxicab"), "#D55E00"));
  assert.equal(first, `${V("d_{1}(p, q)")} = \\abs{p_1 - q_1} + \\abs{p_2 - q_2}`);
  assert.equal(second, `\\phantom{d_{1}(p, q)} = \\abs{1 - 4} + \\abs{1 - 5} = 3 + 4 = ${V("7")}`);
  assert.equal(colorNameAndValue(distanceLine("euclidean", [1, 1], [0, 0], true), distanceName("euclidean", true), "#D55E00"),
    `${V("\\norm{x}_{2}")} = \\sqrt{x_1^2 + x_2^2} = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx ${V("1.41")}`);
});

test("the labels of the Chebyshev legs", () => {
  const D = "d_{\\infty} = ", A = "\\abs{p_1 - q_1} = ", B = "\\abs{p_2 - q_2} = ";
  // The longer leg gets the name.
  assert.deepEqual(chebyshevLegLabels(3, 4), [{ tex: `${A}3`, longer: false }, { tex: `${D}${B}4`, longer: true }]);
  assert.deepEqual(chebyshevLegLabels(4, 3), [{ tex: `${D}${A}4`, longer: true }, { tex: `${B}3`, longer: false }]);
  // Equal legs: both get the name.
  assert.deepEqual(chebyshevLegLabels(3, 3), [{ tex: `${D}${A}3`, longer: true }, { tex: `${D}${B}3`, longer: true }]);
  // A shorter leg of length 0 has no label, and p = q labels only the leg across.
  assert.deepEqual(chebyshevLegLabels(2, 0), [{ tex: `${D}${A}2`, longer: true }, null]);
  assert.deepEqual(chebyshevLegLabels(0, 0), [{ tex: `${D}${A}0`, longer: true }, null]);
  assert.deepEqual(chebyshevLegLabels(2, 2, true), [{ tex: "\\norm{x}_{\\infty} = \\abs{x_1} = 2", longer: true }, { tex: "\\norm{x}_{\\infty} = \\abs{x_2} = 2", longer: true }]);
});

test("the dot product", () => {
  assert.equal(dot([3, 1], [1, 2]), 5);
  const lines = dotLines([3, 1], [1, 2], { angle: true, cs: true });
  assert.equal(lines[0], "x \\cdot y = x_1 y_1 + x_2 y_2 = 3(1) + 1(2) = 5");
  assert.equal(lines[1], "\\norm{x} \\norm{y} \\cos \\theta = (3.16)(2.24) \\cos 45^{\\circ} = 5.00");
  assert.equal(lines[2], "\\abs{x \\cdot y} = 5 \\le 7.07 = \\norm{x} \\norm{y}");
  assert.equal(dotLines([2, 0], [0, -1])[0], "x \\cdot y = x_1 y_1 + x_2 y_2 = 2(0) + 0(-1) = 0");
});

test("the dot product with a fixed number of decimals keeps its widths", () => {
  const lines = dotLines([3, 1.5], [-1, 2], { angle: true, cs: true, decimals: 1 });
  assert.equal(lines[0], "x \\cdot y = x_1 y_1 + x_2 y_2 = 3.0(-1.0) + 1.5(2.0) = 0.00");
  assert.match(lines[1], /\\cos \{\\phantom\{180\}\\llap\{90\}\}\^\{\\circ\}/);
  assert.match(lines[2], /^\\abs\{x \\cdot y\} = \{\\phantom\{88\.00\}\\llap\{0\.00\}\} \\le \{\\phantom\{88\.00\}\\llap\{7\.50\}\}/);
});

test("Euler's methods on x' = λx", () => {
  assert.equal(stepFactor("forward", 0.25, -2), 0.5);
  assertClose(stepFactor("backward", 0.25, -2), 2 / 3);
  assert.deepEqual(eulerValues("forward", 0.5, -2, 2), [1, 0, 0, 0, 0]);
  assert.deepEqual(eulerValues("forward", 1, -3, 3), [1, -2, 4, -8], "too large a step: the values grow");
  assert.deepEqual(stepLines("forward", 0.25, -2), ["x_{k+1} = x_k + h \\lambda x_k = (1 + h \\lambda) x_k", "\\phantom{x_{k+1}} = (1 + {0.25}({-2.00})) x_k = {\\phantom{88.88}\\llap{0.50}} x_k"]);
  assert.deepEqual(stepLines("forward", 0.25, -2, false), ["x_{k+1} = (1 + {0.25}({-2.00})) x_k = {\\phantom{88.88}\\llap{0.50}} x_k"]);
  assert.match(stepLines("backward", 0.25, -2)[2], /= \\frac\{x_k\}\{1 - \{0\.25\}\(\{-2\.00\}\)\} = \{\\phantom\{88\.88\}\\llap\{0\.67\}\} x_k$/);
  // If hλ = 1, the backward step has no solution (here with λ = 0.1 + … + 0.1, as the slider makes it).
  const lambda = Array(10).fill(0.1).reduce((a, b) => a + b, 0);
  assert.deepEqual(eulerValues("backward", 1, lambda, 4), [1]);
  assert.equal(stepLines("backward", 1, lambda, false)[0], "x_{k+1} = \\frac{x_k}{1 - {1.00}({1.00})} = \\frac{x_k}{0}, \\text{ which is undefined}");
});

test("one Euler step of x' = λx: forward slope < exact average slope < backward slope", () => {
  const sl = stepSlopes(0.75, -2);
  assert.equal(sl.forward, -2);
  assertClose(sl.exact, (Math.exp(-1.5) - 1) / 0.75);
  assertClose(sl.backward, -2 / 2.5);
  for (const h of [0.1, 0.5, 1, 1.5]) {
    const { forward, exact, backward } = stepSlopes(h, -2);
    assert.ok(forward < exact && exact < backward, `h = ${h}`);
  }
});

test("Euler's methods on x' = -x^3", () => {
  assertClose(cubicStep("forward", 0.3, 2), -0.4);
  const y = cubicStep("backward", 0.3, 2);
  assertClose(y + 0.3 * y ** 3, 2);
  assertClose(cubicStep("backward", 0.3, -2), -y);
  assert.equal(cubicStep("backward", 0.3, 0), 0);
  // The backward values decrease to 0 without crossing it, for every h.
  for (const h of [0.1, 0.5, 2]) {
    const xs = cubicValues("backward", h, 2, 4);
    xs.slice(1).forEach((v, k) => assert.ok(v > 0 && v < xs[k], `h = ${h}, k = ${k}`));
  }
  assert.deepEqual(cubicValues("forward", 0.5, 2, 1.5), [2, -2, 2, -2], "the forward values bounce between ±2");
  assert.deepEqual(cubicStepLines("forward", 0.3, 2), ["x_1 = x_0 - h x_0^3 = {2.00} - {0.30}({2.00})^3 = -0.40"]);
  assert.match(cubicStepLines("backward", 0.3, 2)[0], /^x_1 \+ h x_1\^3 = x_0, \\text\{ so \} x_1 = 1\.32$/);
});

test("the roots of polynomials", () => {
  assert.equal(polyTex(F(1, -3, 2)), "x^{2} - 3x + 2");
  assert.equal(polyTex(F(-1, 0, 0, 1)), "-x^{3} + 1");
  assert.equal(polyTex([fraction(1, 3), fraction(0), fraction(-1)]), "(1/3)x^{2} - 1");
  assert.equal(polyTex([fraction(1, 2), fraction(0), fraction(-1)]), "0.5x^{2} - 1");
  assert.equal(polyTex(F(1, -3, 2), "(2)"), "(2)^{2} - 3(2) + 2");
  const lines = (...c: number[]) => rootChecks(F(...c)).checks.map(({ block: b }) => [b.left, ...b.lines]);
  assert.deepEqual(lines(1, -3, 2), [
    ["p(1)", "= (1)^{2} - 3(1) + 2", "= 1 - 3 + 2", "= 0"],
    ["p(2)", "= (2)^{2} - 3(2) + 2", "= 4 - 6 + 2", "= 0"],
  ]);
  assert.deepEqual(lines(1, -2, 5), [
    ["p(1 + 2i)", "= (1 + 2i)^{2} - 2(1 + 2i) + 5", "= (-3 + 4i) + (-2 - 4i) + 5", "= 0"],
    ["p(1 - 2i)", "= (1 - 2i)^{2} - 2(1 - 2i) + 5", "= (-3 - 4i) + (-2 + 4i) + 5", "= 0"],
  ]);
  assert.deepEqual(lines(1, -2, 1), [["p(1)", "= (1)^{2} - 2(1) + 1", "= 1 - 2 + 1", "= 0"]], "a double root, once");
  assert.deepEqual(rootChecks(F(1, -2, 1)).roots, [[1, 0], [1, 0]]);
  assert.deepEqual(lines(2, -1), [["p(0.5)", "= 2(0.5) - 1", "= 1 - 1", "= 0"]]);
  assert.equal(cfTex(exactRootNear(F(1, 0, 1), [0, 1])!), "i");
  const golden = rootChecks(F(1, -3, 1)).checks;
  assert.ok(golden.every(c => c.rounded));
  assert.deepEqual(golden[0].block.lines.slice(-1), ["\\approx 0"]);
  assert.equal(golden[0].block.left, "p(0.38)");
  assert.ok(rootChecks(F(1, -3, 2)).checks.every(c => !c.rounded));
  assert.deepEqual(rootChecks(F(1, -2, 1)).checks.map(c => c.multiplicity), [2]);
  assert.deepEqual(rootChecks(F(1, -1), (t, k) => `[${t}]${k}`).checks[0].block, { left: "p([1]0)", lines: ["= ([1]0) - 1", "= 1 - 1", "= 0"] });
  assert.deepEqual(sumLines("=", ["(1.5 + 2i)", "-(3 + 4i)", "5"], 14), ["= (1.5 + 2i)", "\\phantom{=} - (3 + 4i) + 5"]);
  // x³ − 1: the root 1, and −1/2 ± (√3/2)i.
  const cube = numericRoots([1, 0, 0, -1]);
  assert.equal(cube.length, 3);
  for (const r of cube) assertClose(Math.hypot(...evalPoly([1, 0, 0, -1], r)), 0, 1e-9);
  assert.deepEqual(cube.map(r => complexTex(r)), ["-0.50 - 0.87i", "-0.50 + 0.87i", "1.00"]);
  assert.deepEqual(rootChecks(F(1, 0, 0, -1)).checks.map(c => c.block.left), ["p(-0.50 + 0.87i)", "p(-0.50 - 0.87i)", "p(1)"]);
  // (x − 1)(x − 2)(x + 3)(x + 1) = x⁴ + x³ − 7x² − x + 6
  assert.deepEqual(numericRoots([1, 1, -7, -1, 6]).map(r => Number(r[0].toFixed(6))), [-3, -1, 1, 2]);
  assert.deepEqual(parseCoefficients(["0", "1"]), { bad: 0 });
  // Around the roots and 0, with a margin: not centered on 0.
  assert.deepEqual(planeRanges([[-3, 0], [1, 1], [1, -1]]), [[-3.8, 1.8], [-2, 2]]);
  assert.deepEqual(planeRanges([[10, 0]]), [[-2, 12], [-2, 2]]);
  assert.deepEqual(rootChecks(F(1, 0, 1), undefined, true).checks, [], "x² + 1 has no real roots");
  assert.deepEqual(parseCoefficients(["1", "x"]), { bad: 1 });
});

test("Euler's methods for x′ = A x with A = [0, −1; 1, 0]: forward spirals out, backward spirals in", () => {
  assert.deepEqual(rotationStepMatrix("forward", 0.5), [[1, -0.5], [0.5, 1]]);
  const back = rotationStepMatrix("backward", 0.5);
  [[0.8, -0.4], [0.4, 0.8]].forEach((row, i) => row.forEach((v, j) => assertClose(back[i][j], v)));
  // (I − hA)⁻¹ undoes I − hA.
  const m = [[1, 0.5], [-0.5, 1]];
  const product = m.map(r => [0, 1].map(j => r[0] * back[0][j] + r[1] * back[1][j]));
  product.forEach((row, i) => row.forEach((v, j) => assertClose(v, i === j ? 1 : 0)));
  const forward = rotationValues("forward", 0.5, 1);
  assert.deepEqual(forward, [[1, 0], [1, 0.5], [0.75, 1]]);
  rotationValues("forward", 0.25, 2 * Math.PI).forEach(([x, y], k) => assertClose(Math.hypot(x, y), 1.0625 ** (k / 2)));
  rotationValues("backward", 0.25, 2 * Math.PI).forEach(([x, y], k) => assertClose(Math.hypot(x, y), 1.0625 ** (-k / 2)));
  assert.equal(rotationValues("forward", 0.25, 2 * Math.PI).length, 26);
  assert.deepEqual(rotationStepLines("forward", 0.25), [
    "x_{k+1} = x_k + h A x_k = (I + h A) x_k",
    "\\phantom{x_{k+1}} = \\begin{bmatrix} 1 & -0.25 \\\\ 0.25 & 1 \\end{bmatrix} x_k",
  ]);
  // The paint colors only the values x_k and x_{k+1}, not the rest of the equation.
  const red = (t: string) => `[${t}]`;
  assert.deepEqual(stepLines("backward", 0.25, -2, true, red).slice(0, 2), ["[x_{k+1}] = [x_k] + h \\lambda [x_{k+1}], \\text{ so }", "[x_{k+1}] = \\frac{[x_k]}{1 - h \\lambda}"]);
  assert.deepEqual(cubicStepLines("forward", 0.3, 2, red), ["[x_1] = x_0 - h x_0^3 = {2.00} - {0.30}({2.00})^3 = [-0.40]"]);
  assert.equal(rotationStepLines("backward", 0.25, false)[0], "x_{k+1} = \\begin{bmatrix} 0.94 & -0.24 \\\\ 0.24 & 0.94 \\end{bmatrix} x_k");
});

test("the foot of the projection of y onto the line of x", () => {
  assert.deepEqual(projectionFoot([2, 0], [1, 3]), [1, 0]);
  assert.deepEqual(projectionFoot([2, 0], [-1, 3])!.map(v => v + 0), [-1, 0], "past the start of x when x · y < 0");
  assert.deepEqual(projectionFoot([1, 1], [3, 1]), [2, 2]);
  assert.equal(projectionFoot([0, 0], [1, 2]), null);
});

test("the dot product without the steps", () => {
  assert.deepEqual(dotLines([3, 1], [1, 2], { angle: true, cs: true, steps: false }), ["\\abs{x \\cdot y} = 5 \\le 7.07 = \\norm{x} \\norm{y}"]);
});

test("the rectangles for ‖x‖ ‖y‖ and |x · y|", () => {
  // x = (2, 0), y = (−3, 4): ‖x‖ = 2, ‖y‖ = 5, x · y = −6, so both run along −x, and y is above, so they go below.
  const r = productRectangles([2, 0], [-3, 4])!;
  assert.deepEqual(r.outer.map(p => p.map(v => v + 0)), [[0, 0], [-5, 0], [-5, -2], [0, -2]]);
  assert.deepEqual(r.inner.map(p => p.map(v => v + 0)), [[0, 0], [-3, 0], [-3, -2], [0, -2]]);
  assert.equal(productRectangles([0, 0], [1, 2]), null);
});

test("the key for the rectangles for ‖x‖ ‖y‖ and |x · y|", () => {
  // x = (2, 0), y = (−3, 4): ‖x‖ ‖y‖ = 10, |x · y| = 6.
  assert.deepEqual(rectangleKeyTex([2, 0], [-3, 4], "x", "y", true), { outer: "\\norm{x} \\norm{y} = 10.00", inner: "\\abs{x \\cdot y} = 6.00" });
  assert.deepEqual(rectangleKeyTex([2, 0], [-3, 4], "x", "y", false), { outer: "\\norm{x} \\norm{y}", inner: "\\abs{x \\cdot y}" });
});

test("a label's box fits in a rectangle", () => {
  const square: [number, number][] = [[0, 0], [100, 0], [100, 100], [0, 100]];
  assert.equal(boxFits(square, 90, 90), true);
  assert.equal(boxFits(square, 110, 20), false);
  // The square turned 45°: a 60 × 60 box needs 60√2 ≈ 85 of each 100-long side, and an 80 × 80 box 113.
  const r = 50 * Math.SQRT2;
  const diamond: [number, number][] = [[0, -r], [r, 0], [0, r], [-r, 0]];
  assert.equal(boxFits(diamond, 60, 60), true);
  assert.equal(boxFits(diamond, 80, 80), false);
  assert.equal(boxFits([[0, 0], [0, 0], [0, 0], [0, 0]], 1, 1), false);
});

test("the dot product in vector notation", () => {
  assert.equal(dotLines([3, 1], [1, 2], { cs: true, vectors: true })[1], "\\abs{\\vect{x} \\cdot \\vect{y}} = 5 \\le 7.07 = \\norm{\\vect{x}} \\norm{\\vect{y}}");
});

test("the dot product figure's tip labels", () => {
  assert.equal(tipLabel("x", [3, 1], false, 1), "x");
  assert.equal(tipLabel("\\vect{x}", [3, -1.5], true, 1), "\\vect{x} = (3.0, -1.5)");
  assert.equal(tipLabel("y", [-0, 2], true, 0), "y = (0, 2)");
  assert.deepEqual([1, 0.5, 0.1, 0.25].map(snapDecimals), [0, 1, 1, 2]);
});

test("the dot product for orthogonality: shorter lines, other names, θ in its color", () => {
  const theta = (t: string) => `[${t}]`;
  const lines = dotLines([2, 1], [-1, 2], { angle: true, short: true, vectors: true, names: ["u", "v"] }, { x: t => t, y: t => t, theta });
  assert.equal(lines[0], "\\vect{u} \\cdot \\vect{v} = 2(-1) + 1(2) = 0");
  assert.equal(lines[1], "\\norm{\\vect{u}} \\norm{\\vect{v}} \\cos [\\theta] = (2.24)(2.24) \\cos [90^{\\circ}] = 0.00");
  // With a zero vector, θ is undefined, and the box keeps its two lines.
  const zero = dotLines([0, 0], [1, 2], { angle: true, short: true, vectors: true }, { x: t => t, y: t => t, theta });
  assert.equal(zero.length, 2);
  assert.match(zero[1], /undefined, since \} \\vect\{x\} = \\vect\{0\}/);
});

test("orthogonalVerdict: x · y = 0 or x · y ≠ 0", () => {
  assert.deepEqual(orthogonalVerdict(0, "x", "y"), { yes: true, tex: "x \\cdot y = 0", words: "are orthogonal." });
  assert.equal(orthogonalVerdict(2.5, "x", "y").tex, "x \\cdot y = 2.50 \\neq 0");
  assert.equal(orthogonalVerdict(-1, "x", "y", 0).tex, "x \\cdot y = -1.00 \\neq 0");
  assert.equal(orthogonalVerdict(-1, "x", "y").yes, false);
});

test("the inner-product notation for orthogonality", () => {
  assert.equal(orthogonalVerdict(0, "u", "v", 1, true).tex, "\\ip{u}{v} = 0");
  assert.match(dotLines([2, 1], [-1, 2], { short: true, inner: true, names: ["u", "v"] })[0], /^\\ip\{u\}\{v\} = u \\cdot v = /);
});



test("orthogonalPartner turns the other vector to the nearest orthogonal vector on the grid", () => {
  assert.deepEqual(orthogonalPartner([2, 1], [-1, 2], 0.5), [-1, 2]);
  assert.deepEqual(orthogonalPartner([3, 1], [-1, 2], 0.5), [-0.5, 1.5]);
  // The shortest one is used when the other is short, on the side nearest to the current direction.
  assert.deepEqual(orthogonalPartner([3, 1], [1, -0.5], 0.5), [0.5, -1.5]);
  // The tip stays inside the view, even when the other vector was longer.
  assert.deepEqual(orthogonalPartner([1, 0], [0, 3], 0.5, [[-4, 4], [-4, 4]]), [0, 3]);
  assert.deepEqual(orthogonalPartner([1, 0], [0, 3], 0.5, [[-4, 4], [-2.2, 2.2]]), [0, 2]);
  assert.deepEqual(orthogonalPartner([1, 0], [0, -3], 0.5, [[-4, 4], [-2.2, 2.2]]), [0, -2]);
  assert.deepEqual(orthogonalPartner([1, 0], [0, 3], 0.5, [[-4, 4], [-2.2, 4]]), [0, 3]);
  assert.equal(orthogonalPartner([0, 0], [1, 1], 0.5), null);
  // Null when even the shortest orthogonal vector on the grid sticks out of the view (a wide view: its entries are the
  // leader's, swapped).
  assert.equal(orthogonalPartner([6.5, 0.5], [0, 2], 0.5, [[-6.6, 6.6], [-3.6, 3.6]]), null);
  assert.deepEqual(orthogonalPartner([6, 1], [0, 2], 0.5, [[-6.6, 6.6], [-3.6, 3.6]]), [-0.5, 3]);
});

test("smoothPartner turns the other vector to be orthogonal without a grid, inside the view", () => {
  const near = (a: [number, number] | null, b: [number, number]) => assert.ok(a !== null && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9, String(a));
  near(smoothPartner([2, 1], [-1, 2]), [-1, 2]);
  near(smoothPartner([2, 1], [1.5, -1.5]), [0.5 * Math.hypot(1.5, 1.5) / Math.hypot(0.5, 1), -Math.hypot(1.5, 1.5) / Math.hypot(0.5, 1)]);
  near(smoothPartner([1, 0], [0, -3]), [0, -3]);
  // Shortened to fit inside the view.
  near(smoothPartner([1, 0], [0, 3], [[-6, 6], [-2, 2]]), [0, 2]);
  // The leader's length when the other vector is 0.
  near(smoothPartner([3, 0], [0, 0]), [0, 3]);
  assert.equal(smoothPartner([0, 0], [1, 1]), null);
  // orthogonalPartner uses it when there is no grid.
  const p = orthogonalPartner([1.3, 0.7], [-1, 1], 0)!;
  assert.ok(Math.abs(dot([1.3, 0.7], p)) < 1e-9);
});

test("nearestGridPoint finds the nearest grid point that passes the test", () => {
  assert.deepEqual(nearestGridPoint([1.2, 0.9], 0.5, () => true), [1, 1]);
  assert.deepEqual(nearestGridPoint([1.2, 0.9], 0.5, q => q[0] >= 2), [2, 1]);
  assert.equal(nearestGridPoint([1, 1], 0.5, () => false, 3), null);
  // A tip dragged where the other vector could not turn to stay orthogonal in view goes to the nearest place where it can.
  const view: [[number, number], [number, number]] = [[-6.6, 6.6], [-3.6, 3.6]];
  const q = nearestGridPoint([6.5, 0.5], 0.5, p => orthogonalPartner(p, [0, 2], 0.5, view) !== null);
  assert.ok(q !== null && Math.hypot(q[0] - 6.5, q[1] - 0.5) <= 0.5 + 1e-9);
  assert.notEqual(orthogonalPartner(q!, [0, 2], 0.5, view), null);
});

test("turnToward turns about 0 toward the target and arrives exactly", () => {
  const target: [number, number] = [0, 2];
  let p: [number, number] = [2, 0];
  let arrived = false;
  for (let i = 0; i < 200 && !arrived; i++) {
    const step = turnToward(p, target, 1 / 60);
    // Between the start and the target, the vector stays in the quarter plane (turning, not shrinking through 0).
    assert.ok(Math.hypot(...step.point) > 1.9);
    p = step.point;
    arrived = step.arrived;
  }
  assert.ok(arrived);
  assert.deepEqual(p, target);
  assert.deepEqual(turnToward([0, 0], target, 0.1), { point: target, arrived: true });
});
