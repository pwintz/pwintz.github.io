// The signal-processing figures (filter-response, matched-filter), the extremum-seeking figure, the zeta figure, and
// the prime-sieve figure: the math behind what they draw.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { COMPONENTS, filterLines, gain, halfPowerBand, input, output, phase } from "../src/figures/filter_response";
import {
  BARKER_7, DT, RATE, argMax, correlationAt, gaussianNoise, matchedOutput, pulseSamples, received, seeded,
} from "../src/figures/matched_filter";
import { THETA_STAR, escRun, map } from "../src/figures/extremum_seeking";
import { ZEROS, borweinCoefficients, zeta } from "../src/figures/zeta";
import { crossedBy, factorizationHtml, factorize, sieve, sievingPrimes } from "../src/figures/prime_sieve";

test("filter gains at the cutoff and far from it", () => {
  assertClose(gain("low-pass", 4, 4), Math.SQRT1_2);
  assertClose(gain("high-pass", 4, 4), Math.SQRT1_2);
  assert.ok(gain("low-pass", 0.01, 4) > 0.999 && gain("low-pass", 1000, 4) < 0.01);
  assert.ok(gain("high-pass", 0.01, 4) < 0.01 && gain("high-pass", 1000, 4) > 0.999);
  // Low-pass and high-pass gains are complementary in power: |H_L|² + |H_H|² = 1.
  for (const f of [0.3, 1, 7, 20]) assertClose(gain("low-pass", f, 4) ** 2 + gain("high-pass", f, 4) ** 2, 1);
  assertClose(gain("band-pass", 4, 4, 2), 1);
  assertClose(gain("band-stop", 4, 4, 2), 0);
  // Band-pass and band-stop add up to 1 (as complex numbers), so their powers add up to 1 too.
  for (const f of [0.5, 2, 3, 9]) assertClose(gain("band-pass", f, 4, 2) ** 2 + gain("band-stop", f, 4, 2) ** 2, 1);
  assertClose(phase("low-pass", 4, 4), -Math.PI / 4);
  assertClose(phase("high-pass", 4, 4), Math.PI / 4);
});

test("the half-power band has the gain 1/√2 at its ends, and width f_0/Q", () => {
  const [f1, f2] = halfPowerBand("band-pass", 4, 2);
  assertClose(f2 - f1, 2, 1e-12);
  assertClose(f1 * f2, 16, 1e-12);
  assertClose(gain("band-pass", f1, 4, 2), Math.SQRT1_2);
  assertClose(gain("band-pass", f2, 4, 2), Math.SQRT1_2);
  assertClose(gain("band-stop", f1, 4, 2), Math.SQRT1_2);
  assert.deepEqual(halfPowerBand("low-pass", 3), [0, 3]);
  assert.deepEqual(halfPowerBand("high-pass", 3), [3, Infinity]);
});

test("the output of a filter that passes everything is the input", () => {
  // A low-pass filter with a very high cutoff passes the whole signal.
  for (const t of [0, 0.13, 0.77, 1.5]) assertClose(output("low-pass", t, 1e9), input(t), 1e-6);
  assert.equal(COMPONENTS.length, 3);
  const lines = filterLines("band-pass", 4, 2, true);
  assert.equal(lines.length, 3);
  assert.match(lines[2], /bandwidth/);
});

test("correlation, the Barker code's autocorrelation, and the matched filter's peak", () => {
  const s = pulseSamples("barker");
  assert.equal(s.length, 7 * RATE);
  // The peak of the autocorrelation is the energy, 7, and the side lobes at whole-chip lags are at most 1.
  assertClose(correlationAt(s, s, 0), 7, 1e-9);
  for (let k = 1; k < 7; k++) assert.ok(Math.abs(correlationAt(s, s, k * RATE)) <= 1 + 1e-9, `lag ${k}`);
  // The autocorrelation of the rectangular pulse of width 1 is the triangle 1 − |τ|.
  const r = pulseSamples("rect");
  assertClose(correlationAt(r, r, RATE / 2), 0.5, 1e-9);
  assertClose(correlationAt(r, r, -RATE / 4), 0.75, 1e-9);
  assert.equal(correlationAt(r, r, RATE), 0);
  // Without noise, the matched filter's output peaks at the delay, with the height of the energy.
  const noise = gaussianNoise(30 * RATE + 2, 3);
  const y = matchedOutput("barker", received("barker", 12, 0, noise, 30));
  assertClose(argMax(y) * DT, 12, 1e-9);
  assertClose(Math.max(...y), 7, 1e-9);
  // With noise of σ = 1, the peak still finds the delay.
  const yNoisy = matchedOutput("barker", received("barker", 9.5, 1, noise, 30));
  assert.ok(Math.abs(argMax(yNoisy) * DT - 9.5) <= 0.2);
  assert.deepEqual(BARKER_7, [1, 1, 1, -1, -1, 1, -1]);
});

test("the seeded noise repeats, and has mean 0 and standard deviation 1", () => {
  assert.deepEqual(gaussianNoise(5, 11), gaussianNoise(5, 11));
  const a = seeded(1), b = seeded(1);
  assert.equal(a(), b());
  const v = gaussianNoise(20000, 5);
  const mean = v.reduce((x, y) => x + y, 0) / v.length;
  const sd = Math.sqrt(v.reduce((x, y) => x + (y - mean) ** 2, 0) / v.length);
  assert.ok(Math.abs(mean) < 0.03 && Math.abs(sd - 1) < 0.03);
});

test("extremum seeking climbs to the maximizer of the unknown map", () => {
  assert.equal(map(THETA_STAR), 3);
  const end = escRun({ t: 0, thetaHat: -2, eta: map(-2) }, 30, 0.002, 0.5, 4);
  assert.ok(Math.abs(end.thetaHat - THETA_STAR) < 0.1, `θ̂ = ${end.thetaHat}`);
  // From the other side, too, and on a map with its peak elsewhere.
  const J = (th: number) => -((th + 1) ** 2);
  const end2 = escRun({ t: 0, thetaHat: 3, eta: J(3) }, 40, 0.002, 0.5, 4, J);
  assert.ok(Math.abs(end2.thetaHat + 1) < 0.1, `θ̂ = ${end2.thetaHat}`);
});

test("the zeta function: known values and the zeros on the critical line", () => {
  const d = borweinCoefficients(10);
  assert.equal(d.length, 11);
  assert.ok(d.every((v, i) => i === 0 || v > d[i - 1]));
  const [z2, i2] = zeta([2, 0]);
  assertClose(z2, Math.PI ** 2 / 6, 1e-12);
  assertClose(i2, 0, 1e-12);
  assertClose(zeta([4, 0])[0], Math.PI ** 4 / 90, 1e-12);
  assertClose(zeta([0.5, 0])[0], -1.4603545088095868, 1e-10);
  for (const t of ZEROS) {
    const [re, im] = zeta([0.5, t]);
    assert.ok(Math.hypot(re, im) < 1e-5, `|ζ(1/2 + ${t}i)| = ${Math.hypot(re, im)}`);
  }
  // Not zero between the zeros.
  assert.ok(Math.hypot(...zeta([0.5, 18])) > 0.5);
  // ζ(1/2 + i) from tables: 0.1439364270 − 0.7220997435 i.
  const [a, b] = zeta([0.5, 1]);
  assertClose(a, 0.143936427, 1e-8);
  assertClose(b, -0.7220997435, 1e-8);
});

test("the sieve of Eratosthenes, step by step, and factorizations", () => {
  const primes = sieve(100).flatMap((p, i) => (p ? [i] : []));
  assert.equal(primes.length, 25);
  assert.deepEqual(primes.slice(0, 6), [2, 3, 5, 7, 11, 13]);
  assert.deepEqual(sievingPrimes(100), [2, 3, 5, 7]);
  const by = crossedBy(100, 2);
  assert.equal(by[4], 2);
  assert.equal(by[6], 2);
  assert.equal(by[9], 3);
  assert.equal(by[25], 0);
  assert.equal(by[3], 0);
  assert.equal(crossedBy(100, 4)[49], 7);
  // After every step, the numbers left (other than 1) are exactly the primes.
  const all = crossedBy(100, 4);
  for (let m = 2; m <= 100; m++) assert.equal(all[m] === 0, sieve(100)[m], `m = ${m}`);
  assert.deepEqual(factorize(360), [[2, 3], [3, 2], [5, 1]]);
  assert.deepEqual(factorize(97), [[97, 1]]);
  assert.equal(factorizationHtml(12), "12 = 2<sup>2</sup> × 3");
  assert.equal(factorizationHtml(13), "13 is prime");
  assert.equal(factorizationHtml(1), "1 is neither prime nor composite");
});
