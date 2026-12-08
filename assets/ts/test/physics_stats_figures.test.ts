// Figures of waves, refraction, data fits, limits of sequences, and eigenvectors: their calculations.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { beatLines, interferenceLines, sumAmplitude } from "../src/figures/wave_sum";
import { criticalAngle, refractedAngle, snellLines } from "../src/figures/refraction";
import { fit, fitLines } from "../src/figures/regression";
import { SEQUENCES, findN } from "../src/figures/sequence_limit";
import { eigenpairs } from "../src/figures/eigen_drag";

test("sums of two sinusoids", () => {
  assertClose(sumAmplitude(0), 2);
  assertClose(sumAmplitude(Math.PI), 0);
  assertClose(sumAmplitude(Math.PI / 2), Math.SQRT2);
  // Colors of the first wave (dark red), the second (blue), and the sum (violet), as texColor writes them.
  const c1 = (t: string) => `{\\color[RGB]{178,24,43}{${t}}}`, c2 = (t: string) => `{\\color[RGB]{0,114,178}{${t}}}`;
  const sum = (t: string) => `{\\color[RGB]{123,63,168}{${t}}}`;
  assert.deepEqual(beatLines(20, 4), [`${sum("f_{\\text{beat}}")} = \\abs{${c1("f_1")} - ${c2("f_2")}}`, `\\phantom{f_{\\text{beat}}} = \\abs{${c1("{20.0}")} - ${c2("{\\phantom{20.0}\\llap{4.0}}")}} = ${sum("{16.0}")} \\text{ Hz}`]);
  // One decimal on every number, even whole ones, so the box keeps its width as the sliders move by 0.1.
  assert.deepEqual(beatLines(10, 12.3), [`${sum("f_{\\text{beat}}")} = \\abs{${c1("f_1")} - ${c2("f_2")}}`, `\\phantom{f_{\\text{beat}}} = \\abs{${c1("{10.0}")} - ${c2("{12.3}")}} = ${sum("{\\phantom{16.0}\\llap{2.3}}")} \\text{ Hz}`]);
  // Two speakers, 0.5 m farther from one: half a wavelength of 1 m, so the waves cancel.
  assert.deepEqual(interferenceLines(180, { difference: 0.5, wavelength: 1 }), [
    "\\phi = 360^{\\circ} \\, \\frac{\\Delta d}{\\lambda}",
    "\\phantom{\\phi} = 360^{\\circ} \\, \\frac{{0.50}}{1} = {180}^{\\circ}",
    "A_{\\text{sum}} = 2 \\abs{\\cos(\\phi / 2)}",
    "\\phantom{A_{\\text{sum}}} = 2 \\abs{\\cos {\\phantom{360.0}\\llap{90.0}}^{\\circ}} = 0.00",
  ]);
  // Without a path difference: only the amplitude, on two lines so the box fits beside the slider.
  assert.deepEqual(interferenceLines(145), [
    "A_{\\text{sum}} = 2 \\abs{\\cos(\\phi / 2)}",
    "\\phantom{A_{\\text{sum}}} = 2 \\abs{\\cos {\\phantom{180.0}\\llap{72.5}}^{\\circ}} = 0.60",
  ]);
});

test("Snell's law and total internal reflection", () => {
  assertClose(refractedAngle(1, 1.33, 40)!, (Math.asin(Math.sin((40 * Math.PI) / 180) / 1.33) * 180) / Math.PI);
  assert.equal(refractedAngle(1.33, 1, 60), null);
  assertClose(criticalAngle(1.33, 1)!, 48.75, 0.01);
  assert.equal(criticalAngle(1, 1.33), null);
  assert.equal(snellLines(1, 1.33, 40)[2], "\\theta_2 = 28.9^{\\circ}");
  // θ₁ keeps room for 2 digits.
  assert.match(snellLines(1, 1.33, 5)[1], /\\sin \{\\phantom\{88\}\\llap\{5\}\}\^\{\\circ\}/);
  assert.match(snellLines(1.33, 1, 60)[3], /\\theta_c = \\arcsin\(n_2 \/ n_1\) = 48\.8\^\{\\circ\}/);
});

test("least squares lines, covariance, and correlation", () => {
  const f = fit([[1, 1], [2, 2], [3, 3]]);
  assertClose(f.b!, 1);
  assertClose(f.a!, 0);
  assertClose(f.sse!, 0);
  assertClose(f.r!, 1);
  assertClose(f.cov, 2 / 3);
  const g = fit([[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]);
  assertClose(g.b!, 0.9);
  assertClose(g.a!, 0.3);
  // a and b keep room for 2 digits before the point.
  assert.equal(fitLines(g, ["line"])[0], "y = a + b x = {\\phantom{88.88}\\llap{0.30}} + {\\phantom{88.88}\\llap{0.90}} x");
  assert.equal(fit([[1, 1], [1, 2]]).b, null);
  assert.match(fitLines(fit([[1, 1], [1, 2]]), ["line"])[0], /no line/);
  assert.match(fitLines(fit([[1, 2], [3, 2]]), ["correlation"])[0], /undefined/);
});

test("the N of a limit of a sequence", () => {
  assert.equal(findN(SEQUENCES.one_over_n, 0.2), 6);
  assert.equal(findN(SEQUENCES.one_over_n, 0.1), 11);
  assert.equal(findN(SEQUENCES.ratio, 0.1), 10, "1 − n/(n + 1) = 1/(n + 1) < 0.1 from n = 10 on");
  assert.equal(findN(SEQUENCES.alternating, 0.25), 5);
  for (const seq of Object.values(SEQUENCES)) {
    const N = findN(seq, 0.05);
    for (let n = N; n < N + 200; n++) assert.ok(Math.abs(seq.term(n) - seq.limit) < 0.05);
    assert.ok(N === 1 || Math.abs(seq.term(N - 1) - seq.limit) >= 0.05);
  }
});

test("eigenvalues and eigenvectors of 2 × 2 matrices", () => {
  const pairs = eigenpairs([[2, 1], [1, 2]]);
  assert.deepEqual(pairs.map(e => e.value), [3, 1]);
  for (const { value, vector: [x, y] } of pairs) {
    assertClose(2 * x + y, value * x);
    assertClose(x + 2 * y, value * y);
  }
  assert.deepEqual(eigenpairs([[0, -1], [1, 0]]), [], "a rotation has no real eigenvectors");
  assert.equal(eigenpairs([[2, 0], [0, 2]]).length, 2);
  const shear = eigenpairs([[1, 1], [0, 1]]);
  assert.equal(shear.length, 1);
  assertClose(shear[0].vector[1], 0);
});

test("interference with a changing amplitude, and complex conjugates", async () => {
  const { amplitudeSumLines } = await import("../src/figures/wave_sum");
  const { conjugateTex } = await import("../src/figures/complex_point");
  assert.deepEqual(amplitudeSumLines(0.6, 180), ["A_{\\text{sum}} = \\abs{A_1 - A_2}", "\\phantom{A_{\\text{sum}}} = \\abs{1 - 0.60} = 0.40"]);
  assert.deepEqual(amplitudeSumLines(0.6, 0), ["A_{\\text{sum}} = A_1 + A_2", "\\phantom{A_{\\text{sum}}} = 1 + 0.60 = 1.60"]);
  assert.deepEqual(amplitudeSumLines(1, 90), ["A_{\\text{sum}} = \\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos \\phi}", "\\phantom{A_{\\text{sum}}} = 1.41"]);
  assert.equal(conjugateTex(3, 2), "\\conj{z} = a - b i = 3 - 2 i");
  assert.equal(conjugateTex(0, -1), "\\conj{z} = a - b i = i");
  // With colors: \conj{z}, a, and b each in their own color.
  const C = (rgb: string, t: string) => `{\\color[RGB]{${rgb}}{${t}}}`;
  assert.equal(conjugateTex(3, 2, { a: "#0000ff", b: "#ff0000", conj: "#00ff00" }),
    `${C("0,255,0", "\\conj{z}")} = ${C("0,0,255", "a")} - ${C("255,0,0", "b")} i = ${C("0,0,255", "3")} - ${C("255,0,0", "2")} i`);
});

test("the largest δ for an ε", async () => {
  const { CASES, largestDelta } = await import("../src/figures/function_limit");
  // (x² − 1)/(x − 1) = x + 1 away from 1, so δ = ε.
  assert.equal(largestDelta(CASES.quotient, 0.5), 0.5);
  // x³ near 1: the band is left first on the right, where x³ = 1.5 at x = 1.5^{1/3}.
  assertClose(largestDelta(CASES.cube, 0.5), Math.cbrt(1.5) - 1, 2e-3);
  for (const c of Object.values(CASES)) {
    const d = largestDelta(c, 0.3);
    for (let i = 1; i < 200; i++) {
      const x = c.a + (d * i) / 200 * (i % 2 ? 1 : -1);
      assert.ok(Math.abs(c.f(x) - c.L) < 0.3, `${c.text} at ${x}`);
    }
  }
});

test("Snell's law keeps four lines, so the box keeps its height", () => {
  for (const [n1, n2, t] of [[1, 1.33, 40], [1.33, 1, 30], [1.33, 1, 60]]) assert.equal(snellLines(n1, n2, t).length, 4);
  assert.match(snellLines(1, 1.33, 40)[3], /every ray refracts/);
  assert.match(snellLines(1.33, 1, 30)[3], /> \\theta_1$/);
});
