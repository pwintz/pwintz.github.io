// Figures of waves, refraction, data fits, limits of sequences, and eigenvectors: their calculations.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { beatLines, interferenceLines, sumAmplitude } from "../src/figures/wave_sum";
import { criticalAngle, refractedAngle, snellLines } from "../src/figures/refraction";
import { fit, fitLines, interpolant, pointName, visibleRange } from "../src/figures/regression";
import { D_MAX, D_MIN, SEQUENCES, distanceText, epsilonFromD, epsilonText, findN, nAxisStep, termsShown } from "../src/figures/sequence_limit";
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
  // Only the residuals are colored (orange), not the whole sum.
  assert.equal(fitLines(g, ["line"])[1], "\\sum_{i} \\bigl({\\color[RGB]{213,94,0}{y_i - (a + b x_i)}}\\bigr)^2 = 1.90");
  assert.equal(fit([[1, 1], [1, 2]]).b, null);
  assert.deepEqual(pointName(0), { text: "(x₁, y₁)", tex: "(x_{1}, y_{1})" });
  assert.deepEqual(pointName(11), { text: "(x₁₂, y₁₂)", tex: "(x_{12}, y_{12})" });
  // y = 1 + 2x enters the square [0, 6]² at x = 0 (y = 1) and leaves through the top at x = 2.5.
  assert.deepEqual(visibleRange(1, 2, 0, 6), [0, 2.5]);
  assert.deepEqual(visibleRange(6, -1, 0, 6), [0, 6]);
  assert.deepEqual(visibleRange(3, 0, 0, 6), [0, 6]);
  assert.equal(visibleRange(7, 0, 0, 6), null);
  assert.equal(visibleRange(-20, 1, 0, 6), null);
  assert.match(fitLines(fit([[1, 1], [1, 2]]), ["line"])[0], /no line/);
  assert.match(fitLines(fit([[1, 2], [3, 2]]), ["correlation"])[0], /undefined/);
});

test("the regression figure writes the correlation and covariance in the notation of data or of random variables", () => {
  const g = fit([[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]);
  assert.equal(fitLines(g, ["correlation"])[0], "r = \\frac{\\operatorname{Cov}}{\\sigma_x \\sigma_y} = \\frac{1.80}{(1.41)(1.41)} = 0.90");
  assert.equal(fitLines(g, ["correlation"], "random-variables")[0],
    "\\rho(X, Y) = \\frac{\\operatorname{Cov}(X, Y)}{\\sigma_X \\sigma_Y} = \\frac{1.80}{(1.41)(1.41)} = 0.90");
  assert.equal(fitLines(g, ["covariance"], "random-variables")[0], "\\operatorname{Cov}(X, Y) = \\mathbb{E}[(X - \\mu_X)(Y - \\mu_Y)] = 1.80");
  assert.match(fitLines(fit([[1, 2], [3, 2]]), ["correlation"], "random-variables")[0], /\\sigma_X \\sigma_Y = 0$/);
});

test("the n axis of a limit of a sequence zooms to N", () => {
  assert.equal(termsShown(6), 10, "N = 6 (1/n, ε = 0.2) is in the first 10 terms");
  assert.equal(termsShown(11), 20);
  assert.equal(termsShown(20), 30);
  assert.equal(termsShown(51), 100, "N = 51 (1/n, ε = 0.02)");
  assert.equal(termsShown(5000), 2000, "past the largest count, the largest");
  assert.equal(termsShown(51, 30), 30, "a terms param fixes the count");
  // Every N on the slider (ε from 0.02) is drawn, with room after it.
  for (const seq of Object.values(SEQUENCES)) {
    for (let d = D_MIN; d <= D_MAX + 1e-9; d += 0.01) {
      const N = findN(seq, epsilonFromD(d));
      assert.ok(1.5 * N <= termsShown(N), `N = ${N} is at most two thirds of the way along the axis`);
    }
  }
  assert.equal(termsShown(1001), 2000, "N = 1001 (1/n, ε = 0.001)");
  assert.deepEqual([10, 20, 30, 50, 100, 200, 500, 1000, 2000].map(nAxisStep), [1, 2, 5, 5, 10, 20, 50, 100, 200]);
});

test("ε on a log scale, with 2 significant digits", () => {
  assert.equal(epsilonFromD(-3), 0.001);
  assert.equal(epsilonFromD(0), 1);
  assert.equal(epsilonFromD(Math.log10(0.2)), 0.2, "the default ε comes back from its slider position");
  assert.equal(epsilonFromD(-2.37), 0.0043);
  assert.deepEqual([0.2, 0.0043, 0.001, 1, 0.5].map(epsilonText), ["0.20", "0.0043", "0.0010", "1.0", "0.50"]);
  assert.deepEqual([1 / 6, 1 / 1001, 0.05].map(distanceText), ["0.167", "0.000999", "0.0500"]);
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

test("the interpolant passes through every point, unless two points share an x but not a y", () => {
  const points: [number, number][] = [[0.5, 1], [1.5, 2.5], [2.5, 2], [3.5, 4], [4.5, 3.5], [5.5, 5.5]];
  const p = interpolant(points)!;
  for (const [x, y] of points) assertClose(p(x), y, 1e-9);
  // A point listed twice counts once; the same x with another y has no interpolant.
  assertClose(interpolant([[0, 0], [1, 1], [1, 1], [2, 4]])!(3), 9, 1e-9);
  assert.equal(interpolant([[0, 0], [1, 1], [1, 2]]), null);
  assert.equal(fit([[0, 0], [1, 1], [1, 2]]).interpolates, false);
  assert.deepEqual(fitLines(fit(points), ["interpolant"]), ["\\sum_{i} \\bigl(y_i - {\\color[RGB]{0,158,115}{p}}(x_i)\\bigr)^2 = 0.00"]);
});
