// The math behind the figures fraction-quotient, fraction-value, fourier-spectrum, gamma-function, laurent-fourier, pfaffian-constraint,
// and transfer-properness.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { divideWithRemainder, gcd, quotientTex, reducedFraction } from "../src/figures/fraction_quotient";
import { cValueTex, partEnds } from "../src/figures/fraction_value";
import { partialSum, pulseCoefficient, pulseTrain, pulseTransform } from "../src/figures/fourier_spectrum";
import { factorial, gamma, snapX } from "../src/figures/gamma_function";
import { f, fourierCoefficient, laurentCoefficient, laurentPartialSum } from "../src/figures/laurent_fourier";
import { allowedDirection, constraintRow, ontoLine } from "../src/figures/pfaffian_constraint";
import { SYSTEMS, evalG, highFrequencyAsymptote, positiveReal, properness, relativeDegree } from "../src/figures/transfer_properness";

test("the reduced fraction is in lowest terms and has the same value", () => {
  assert.deepEqual(reducedFraction(6, 4), [3, 2]);
  assert.deepEqual(reducedFraction(3, 2), [3, 2]);
  assert.deepEqual(reducedFraction(0, 1), [0, 1]);
  assert.deepEqual(reducedFraction(0, 5), [0, 1]);
  for (let a = 0; a <= 12; a++) {
    for (let b = 1; b <= 10; b++) {
      const [c, d] = reducedFraction(a, b);
      assert.equal(gcd(c, d), 1, `${a}/${b}`);
      assert.equal(a * d, b * c, `${a}/${b}`);
    }
  }
});

test("b parts of length a/b end to end end exactly at a", () => {
  assert.deepEqual(partEnds(6, 4), [1.5, 3, 4.5, 6]);
  for (let a = 0; a <= 12; a++) {
    for (let b = 1; b <= 10; b++) {
      const ends = partEnds(a, b);
      assert.equal(ends.length, b);
      assert.equal(ends[b - 1], a);
    }
  }
});

test("the value of c is exact or rounded to two decimals", () => {
  assert.equal(cValueTex(6, 4), "c = 1.5");
  assert.equal(cValueTex(1, 4), "c = 0.25");
  assert.equal(cValueTex(4, 7), "c \\approx 0.57");
  assert.equal(cValueTex(2, 3), "c \\approx 0.67");
  assert.equal(cValueTex(12, 1), "c = 12");
});

test("quotients and remainders", () => {
  assert.deepEqual(divideWithRemainder(17, 5), { q: 3, r: 2 });
  assert.deepEqual(divideWithRemainder(12, 3), { q: 4, r: 0 });
  assert.equal(quotientTex(6, 4), "1.5");
  assert.equal(quotientTex(1, 3), "0.\\overline{3}");
  assert.equal(quotientTex(12, 3), "4");
});

test("the Fourier coefficients of the pulse train are samples of the pulse's transform", () => {
  assertClose(pulseTransform(0), 1);
  assertClose(pulseTransform(2 * Math.PI), 0, 1e-12);
  // c_n = (1/T) ∫ over a period of the train times e^{−inω₀t}, by the midpoint rule.
  const T = 3, m = 30000;
  for (const n of [0, 1, 2, 5]) {
    let sum = 0;
    for (let i = 0; i < m; i++) {
      const t = -T / 2 + ((i + 0.5) * T) / m;
      sum += pulseTrain(t, T) * Math.cos((2 * Math.PI * n * t) / T);
    }
    assertClose(pulseCoefficient(n, T), sum / m, 1e-4, `n = ${n}`);
  }
  // The partial sums approach the train away from its jumps.
  assertClose(partialSum(0, 4, 400), 1, 0.01);
  assertClose(partialSum(1.5, 4, 400), 0, 0.01);
  assertClose(partialSum(0.5, 4, 400), 0.5, 0.01);
});

test("the gamma function extends the factorial", () => {
  for (let n = 0; n <= 10; n++) assertClose(gamma(n + 1), factorial(n), 1e-9 * factorial(n));
  assertClose(gamma(0.5), Math.sqrt(Math.PI), 1e-12);
  assertClose(gamma(-0.5), -2 * Math.sqrt(Math.PI), 1e-12);
  for (const x of [-3.3, -0.7, 0.3, 1.7, 3.2]) assertClose(gamma(x + 1), x * gamma(x), 1e-10 * Math.abs(gamma(x + 1)));
  assert.ok(Number.isNaN(gamma(0)) && Number.isNaN(gamma(-2)));
  assert.equal(snapX(2.97), 3);
  assert.equal(snapX(2.52), 2.5);
  assert.equal(snapX(-1.02), -1.12);
  assert.equal(snapX(-0.95), -0.88);
  assert.equal(snapX(2.7), 2.7);
});

test("the Laurent series of 1/((z − 1/2)(2 − z)) converges to it in the annulus", () => {
  for (const z of [[1, 0], [0, 0.7], [-1.2, 0.9], [0.5, -0.4]] as [number, number][]) {
    const [re, im] = laurentPartialSum(z, 200), [fr, fi] = f(z);
    assertClose(re, fr, 1e-9);
    assertClose(im, fi, 1e-9);
  }
  assertClose(laurentCoefficient(0), 1 / 3);
  assertClose(laurentCoefficient(-1), 2 / 3);
  // On the circle |z| = ρ, the Fourier coefficients are the integrals (1/2π) ∫ f(ρe^{iθ}) e^{−inθ} dθ.
  const rho = 1.3, m = 4000;
  for (const n of [-3, -1, 0, 2]) {
    let sum = 0;
    for (let i = 0; i < m; i++) {
      const t = (2 * Math.PI * i) / m, [fr, fi] = f([rho * Math.cos(t), rho * Math.sin(t)]);
      sum += fr * Math.cos(n * t) + fi * Math.sin(n * t);
    }
    assertClose(fourierCoefficient(n, rho), sum / m, 1e-9, `n = ${n}`);
  }
});

test("the allowed velocities of the constraints", () => {
  assert.deepEqual(ontoLine([2, 2]), [0.5, 0.5]);
  assert.deepEqual(constraintRow("circle", [1, 2]), [1, 2]);
  const d = allowedDirection("circle", [3, 4])!;
  assertClose(d[0] * 3 + d[1] * 4, 0);
  assertClose(Math.hypot(...d), 1);
  assert.equal(allowedDirection("circle", [0, 0]), null);
  const e = allowedDirection("slope", [5, -1])!;
  assertClose(e[0] + e[1], 0);
});

test("properness and positive realness of the figure's transfer functions", () => {
  assert.equal(properness(SYSTEMS["1/(s+1)"]), "strictly proper");
  assert.equal(properness(SYSTEMS["(s+2)/(s+1)"]), "biproper");
  assert.equal(properness(SYSTEMS["s+1"]), "improper");
  assert.equal(relativeDegree(SYSTEMS["1/(s+1)^2"]), 2);
  assertClose(evalG(SYSTEMS["1/(s+1)"], [0, 1])[0], 0.5);
  assert.deepEqual(positiveReal(SYSTEMS["1/(s+1)"]), { ok: true });
  assert.deepEqual(positiveReal(SYSTEMS["(s+2)/(s+1)"]), { ok: true });
  assert.deepEqual(positiveReal(SYSTEMS["s/(s+1)"]), { ok: true });
  assert.deepEqual(positiveReal(SYSTEMS["1/s"]), { ok: true });
  const lag2 = positiveReal(SYSTEMS["1/(s+1)^2"]);
  assert.ok(!lag2.ok && lag2.reason === "real-part" && Math.abs(lag2.at) > 1);
  const allPass = positiveReal(SYSTEMS["(s-1)/(s+1)"]);
  assert.ok(!allPass.ok && allPass.reason === "real-part" && Math.abs(allPass.at) < 1);
  const unstable = positiveReal(SYSTEMS["1/(s-1)"]);
  assert.ok(!unstable.ok && unstable.reason === "pole");
  const improper = positiveReal(SYSTEMS["s+1"]);
  assert.ok(!improper.ok && improper.reason === "improper");
});

test("the high-frequency asymptote of the figure's transfer functions", () => {
  assert.deepEqual(highFrequencyAsymptote(SYSTEMS["1/(s+1)^3"]), { r: 3, db0: 0, slope: -60 });
  assert.deepEqual(highFrequencyAsymptote(SYSTEMS["s+1"]), { r: -1, db0: 0, slope: 20 });
  const lag = highFrequencyAsymptote(SYSTEMS["1/(s+1)"]);
  // At ω = 100, the gain is within 0.01 dB of the asymptote.
  const at100 = 20 * Math.log10(Math.hypot(...evalG(SYSTEMS["1/(s+1)"], [0, 100])));
  assertClose(at100, lag.db0 + 2 * lag.slope, 0.01);
});
