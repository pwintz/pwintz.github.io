// The differential-form figures: the walk through the wind (a 1-form), and the calculators for 2-forms and wedge
// products on ℝ³.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { compassSide, omega, walkLabelSides, walkLines, walkSteps, windCoefficients } from "../src/figures/one_form_walk";
import { minor2, numTex, oneFormValue, parseNum, twoFormBlocks, twoFormValue, wedgeBlocks, wedgeCoefficients } from "../src/figures/form_calculator";

test("the wind's 1-form ω = −½ y dx + ½ x dy", () => {
  assert.deepEqual(windCoefficients([2, 4]), [-2, 1]);
  assert.equal(omega([2, 4], [1, 0]), -2);
  assert.equal(omega([2, 4], [0, 1]), 1);
});

test("a straight walk cut into steps, and the sum of ω over them", () => {
  const steps = walkSteps([2, 0], [0, 2], 4);
  assert.equal(steps.length, 4);
  assert.deepEqual(steps[0].p, [2, 0]);
  assertClose(steps[3].p[0], 0.5, 1e-9);
  assertClose(steps[3].p[1], 1.5, 1e-9);
  assertClose(steps[0].v[0], -0.5, 1e-9);
  assertClose(steps[0].v[1], 0.5, 1e-9);
  // For a wind that only turns, every step of a straight walk gets the same help: ½ (x v₂ − y v₁) = ½ (2(0.5) − 0) = 0.5.
  for (const st of steps) assertClose(st.value, 0.5, 1e-9);
  // The exact integral of ω along the segment from (2, 0) to (0, 2) is 2.
  const total = (n: number) => walkSteps([2, 0], [0, 2], n).reduce((s, st) => s + st.value, 0);
  assertClose(total(400), 2, 1e-9);
  // The high-school box gives only ω and the sum.
  const lines = walkLines(steps);
  assert.equal(lines.length, 2);
  assert.match(lines[1], /= 2\.00$/);
});

test("the default curved walk passes through C in steps of about equal length, and the wind helps some steps and slows others", () => {
  const A: [number, number] = [-2.5, 1.5], B: [number, number] = [2.5, 1.5], C: [number, number] = [-2, -0.5];
  const steps = walkSteps(A, B, 8, C);
  assert.deepEqual(steps[0].p, A);
  const last = steps[7];
  assertClose(last.p[0] + last.v[0], 2.5, 1e-12);
  assertClose(last.p[1] + last.v[1], 1.5, 1e-12);
  // C is the end of a step, so the steps pass through it, and the steps are about equally long.
  assert.ok(steps.some(st => st.p[0] === C[0] && st.p[1] === C[1]));
  const lengths = steps.map(st => Math.hypot(...st.v));
  assert.ok(Math.max(...lengths) < 1.3 * Math.min(...lengths));
  // One step: from A straight to B.
  assert.equal(walkSteps(A, B, 1, C).length, 1);
  const signs = (n: number) => walkSteps(A, B, n, C).map(st => (st.value > 0 ? "+" : "-")).join("");
  assert.equal(signs(8), "++++----");
  assert.equal(signs(6), "+++---");
});

test("the labels of A, C, and B sit off the walk", () => {
  assert.equal(compassSide(1, 0), "e");
  assert.equal(compassSide(1, 1), "ne");
  assert.equal(compassSide(-1, -0.2), "w");
  assert.equal(compassSide(0, -1), "s");
  // The default walk dips down and to the left through C, from upper left to upper right.
  const sides = walkLabelSides([-2.5, 1.5], [-2, -0.5], [2.5, 1.5]);
  assert.equal(sides.c, "sw");
  // A straight walk to the east: C's label goes across it.
  assert.deepEqual(walkLabelSides([0, 0], [1, 0], [2, 0]), { a: "w", c: "n", b: "e" });
});

test("parsing the boxes, and numbers in TeX", () => {
  assert.equal(parseNum("2.5"), 2.5);
  assert.equal(parseNum("−3"), -3);
  assert.equal(parseNum(""), null);
  assert.equal(parseNum("-"), null);
  assert.equal(numTex(null), "?");
  assert.equal(numTex(1 / 3), "0.333");
  assert.equal(numTex(-0), "0");
});

test("a 2-form on ℝ³ at a point", () => {
  const u = [1, 0, 2], v = [0, 1, 1];
  // dx₁ ∧ dx₂: u₁v₂ − u₂v₁ = 1; dx₁ ∧ dx₃: u₁v₃ − u₃v₁ = 1; dx₂ ∧ dx₃: u₂v₃ − u₃v₂ = −2.
  assert.equal(minor2(u, v, 0, 1), 1);
  assert.equal(minor2(u, v, 0, 2), 1);
  assert.equal(minor2(u, v, 1, 2), -2);
  assert.equal(twoFormValue([2, 0, 1], u, v), 0);
  assert.equal(twoFormValue([3, 1, 1], u, v), 2);
  // Alternating: swapping changes the sign, and ω(u, u) = 0.
  assert.equal(twoFormValue([3, 1, 1], v, u), -2);
  assert.equal(twoFormValue([3, 1, 1], u, u), 0);
  const blocks = twoFormBlocks([3, 1, 1], u, v);
  assert.match(blocks[0].lines[3], /= 2$/);
  assert.match(blocks[1].lines[0], /= -2$/);
  // A missing number is "?" in everything that depends on it.
  assert.equal(twoFormValue([null, 1, 1], u, v), null);
  assert.match(twoFormBlocks([null, 1, 1], u, v)[0].lines[3], /= \?$/);
});

test("a 2-form on ℝ² at a point", () => {
  // ω = 3 dx₁ ∧ dx₂, u = (2, 1), v = (1, 3): ω(u, v) = 3 (2(3) − 1(1)) = 15.
  const u = [2, 1], v = [1, 3];
  assert.equal(twoFormValue([3], u, v), 15);
  assert.equal(twoFormValue([3], v, u), -15);
  const blocks = twoFormBlocks([3], u, v);
  assert.match(blocks[0].lines[3], /= 15$/);
  assert.match(blocks[1].lines[0], /= -15$/);
});

test("the wedge product of two 1-forms on ℝ²", () => {
  // α = dx₁ + 2 dx₂ and β = 3 dx₁ + dx₂, so α ∧ β = (1(1) − 2(3)) dx₁ ∧ dx₂ = −5 dx₁ ∧ dx₂.
  const a = [1, 2], b = [3, 1], u = [2, 1], v = [1, 3];
  assert.deepEqual(wedgeCoefficients(a, b), [-5]);
  const blocks = wedgeBlocks(a, b, u, v);
  // (α ∧ β) = …: the two 1-forms, two lines of distributed terms, the rules, one pair, one collected term, the result.
  assert.equal(blocks[0].lines.length, 7);
  assert.equal(blocks[0].lines[6], "= -5 \\, \\dx_{1} \\wedge \\dx_{2}");
  // (α ∧ β)(u, v) = α(u) β(v) − α(v) β(u) = 4(6) − 7(7) = −25 = −5 (u₁ v₂ − u₂ v₁).
  assert.match(blocks[5].lines[2], /= -25$/);
});

test("the wedge product of two 1-forms", () => {
  const a = [1, 2, 0], b = [0, 1, 3], u = [1, 0, 2], v = [0, 1, 1];
  assert.equal(oneFormValue(a, u), 1);
  assert.equal(oneFormValue(b, v), 4);
  assert.deepEqual(wedgeCoefficients(a, b), [1, 3, 6]);
  // (α ∧ β)(u, v) = α(u) β(v) − α(v) β(u) = (1)(4) − (2)(6) = −8, which the coefficients give too.
  const blocks = wedgeBlocks(a, b, u, v);
  // The steps that simplify α ∧ β into a 2-form come first, ending with its coefficients.
  assert.equal(blocks[0].lines.length, 12);
  assert.match(blocks[0].lines[11], /^= 1 \\, \\dx_\{1\} \\wedge \\dx_\{2\} \+ 3 .* \+ 6 \\, \\dx_\{2\} \\wedge \\dx_\{3\}$/);
  assert.match(blocks[5].lines[2], /= -8$/);
  assert.equal(twoFormValue(wedgeCoefficients(a, b), u, v), -8);
  // α ∧ α = 0.
  assert.deepEqual(wedgeCoefficients(a, a).map(x => Math.abs(x ?? NaN)), [0, 0, 0]);
});
