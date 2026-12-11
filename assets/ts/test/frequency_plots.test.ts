// The frequency-plots figure (Bode and Nyquist plots): the frequency responses, margins, and encirclements it draws.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import {
  OMEGA, SPECS, SYSTEM_IDS, SystemId, crossing, decibels, encirclements, frequencyLines, magnitude, margins, peakMagnitude, phase,
  response, responseSpan, simulate,
} from "../src/figures/frequency_plots";

test("L(iω) matches the formulas for L(s) at s = iω", () => {
  // L(s) = K / (s + 1)³ and the others, computed directly with complex arithmetic.
  const div = ([a, b]: number[], [c, d]: number[]) => [(a * c + b * d) / (c * c + d * d), (b * c - a * d) / (c * c + d * d)];
  const mul = ([a, b]: number[], [c, d]: number[]) => [a * c - b * d, a * d + b * c];
  for (const w of [-3, -0.4, 0, 0.25, 1, 2.5, 7]) {
    const s1 = [1, w];
    const cases: [string, number[]][] = [
      ["first-order", div([1, 0], s1)],
      ["second-order", div([1, 0], [1 - w * w, 0.4 * w])],
      ["third-order", div([2, 0], mul(mul(s1, s1), s1))],
      ["delay", div([Math.cos(-w), Math.sin(-w)], s1)],
      ["unstable", div([2, 0], [-1, w])],
    ];
    for (const [id, expected] of cases) {
      const actual = response(id as never, w);
      assertClose(actual[0], expected[0], 1e-12, `Re L(${w}i) for ${id}`);
      assertClose(actual[1], expected[1], 1e-12, `Im L(${w}i) for ${id}`);
    }
  }
});

test("the unwrapped phase agrees with atan2 up to multiples of 2π and is continuous", () => {
  for (const id of SYSTEM_IDS) {
    let last = phase(id, 0.01);
    for (let w = 0.01; w < 20; w += 0.01) {
      const [re, im] = response(id, w);
      const diff = phase(id, w) - Math.atan2(im, re);
      assertClose(Math.abs(diff / (2 * Math.PI) - Math.round(diff / (2 * Math.PI))), 0, 1e-9, `${id} at ω = ${w}`);
      assert.ok(Math.abs(phase(id, w) - last) < 0.5, `${id} jumps at ω = ${w}`);
      last = phase(id, w);
    }
  }
});

test("magnitude in decibels", () => {
  assertClose(decibels(1), 0);
  assertClose(decibels(10), 20);
  assertClose(decibels(magnitude("first-order", 1)), -10 * Math.log10(2));
});

test("crossing finds the first sign change", () => {
  assertClose(crossing(w => w - 2)!, 2, 1e-9);
  assert.equal(crossing(w => w + 1), null);
});

test("margins of K/(s + 1)³", () => {
  const m = margins("third-order", 2);
  assertClose(m.wp!, Math.sqrt(3), 1e-9);
  assertClose(m.gm, 4, 1e-9);
  // |L(iω_g)| = 1: (1 + ω²)^(3/2) = 2.
  assertClose(m.wg!, Math.sqrt(2 ** (2 / 3) - 1), 1e-9);
  assertClose((m.pm * 180) / Math.PI, 180 - (3 * Math.atan(m.wg!) * 180) / Math.PI, 1e-9);
  assertClose((m.pm * 180) / Math.PI, 67.6, 0.05);
  // Past K = 8, the gain margin drops below 1 and the phase margin below 0.
  const u = margins("third-order", 10);
  assert.ok(u.gm < 1 && u.pm < 0);
});

test("margins that are infinite", () => {
  // 1/(s + 1): the phase never reaches −180°, and |L(iω)| < 1 for every ω > 0.
  const m = margins("first-order");
  assert.equal(m.gm, Infinity);
  assert.equal(m.pm, Infinity);
  assert.equal(m.wp, null);
  // e^(−s)/(s + 1): a phase crossover where ω + arctan ω = π, but no gain crossover.
  const d = margins("delay");
  assertClose(d.wp! + Math.atan(d.wp!), Math.PI, 1e-9);
  assertClose(d.gm, Math.sqrt(1 + d.wp! ** 2), 1e-9);
  assert.equal(d.pm, Infinity);
});

test("encirclements of −1", () => {
  assert.equal(encirclements("first-order").n, 0);
  assert.equal(encirclements("delay").n, 0);
  assert.equal(encirclements("third-order", 2).n, 0);
  // K/(s + 1)³ crosses the real axis at −K/8: past K = 8, the plot encircles −1 twice, clockwise.
  assert.equal(encirclements("third-order", 10).n, 2);
  // At K = 8, it passes through −1 at ω = √3.
  const through = encirclements("third-order", 8);
  assert.ok(through.closest < 1e-3);
  assertClose(through.at, Math.sqrt(3), 1e-3);
  // 2/(s − 1): the circle about −1 of radius 1, once counterclockwise.
  assert.equal(encirclements("unstable").n, -1);
});

test("the box's lines", () => {
  const opts = { qTex: "K", margins: true, criterion: true, stateSpace: false, response: false, f: "L" };
  const lines = frequencyLines("third-order", 2, 1, opts);
  assert.equal(lines.length, 5);
  assert.match(lines[0], /\\frac\{K\}\{\(s \+ 1\)\^3\}/);
  assert.match(lines[3], /GM/);
  assert.match(lines[4], /Z = N \+ P = 0 \+ 0 = 0/);
  assert.match(frequencyLines("unstable", 0, 1, { ...opts, qTex: "" })[4], /= -1 \+ 1 = 0/);
  assert.match(frequencyLines("unstable", 0, 1, { ...opts, qTex: "", criterion: false })[3], /do not apply/);
  assert.match(frequencyLines("third-order", 8, 1, { ...opts, margins: false })[3], /not stable/);
  const plain = { ...opts, qTex: "", margins: false, criterion: false };
  assert.equal(frequencyLines("first-order", 0, 1, plain).length, 3);
  // The chosen ω is colored.
  assert.ok(frequencyLines("first-order", 0, 1, plain)[1].includes(OMEGA));
  // With the state-space model and the response: the model, the transfer function from it, and the steady state.
  const ss = frequencyLines("second-order", 0.2, 1, { ...plain, qTex: "0.4", stateSpace: true, response: true, f: "G" });
  assert.equal(ss.length, 4);
  assert.match(ss[0], /\\dot\{\\vect\{x\}\}/);
  assert.match(ss[1], /C \(s I - A\)\\invs B = \\frac\{1\}\{s\^2 \+ 0\.4 s \+ 1\}/);
  assert.match(ss[2], /y\(t\) \\to .*\{2\.50\}\} \\sin/);
});

test("the second-order loop 1/(s² + 2ζs + 1)", () => {
  // At ω = 1, |G| = 1/(2ζ) and the phase is −90°.
  assertClose(magnitude("second-order", 1, 0.2), 2.5, 1e-12);
  assertClose(phase("second-order", 1, 0.2), -Math.PI / 2, 1e-12);
  // The resonant peak 1/(2ζ√(1 − ζ²)) at ω = √(1 − 2ζ²).
  assertClose(peakMagnitude("second-order", 0.2), 1 / (0.4 * Math.sqrt(1 - 0.04)), 1e-3);
  assertClose(magnitude("second-order", Math.sqrt(1 - 2 * 0.04), 0.2), 1 / (0.4 * Math.sqrt(1 - 0.04)), 1e-12);
  // The phase falls from 0 to −180° without reaching it, so the gain margin is infinite.
  assert.equal(margins("second-order", 0.2).gm, Infinity);
});

test("each state-space model has the loop's transfer function", () => {
  // C (iωI − A)⁻¹ B e^(−iω·delay), by solving (iωI − A) X = B with complex Gaussian elimination.
  const transfer = (id: SystemId, q: number, w: number): [number, number] => {
    const { a, b, c, delay } = SPECS[id].ss(q);
    const n = b.length;
    const m = a.map((row, i) => [...row.map((v, j) => [-v, i === j ? w : 0]), [b[i], 0]]);
    const mul = ([p, q]: number[], [r, s]: number[]) => [p * r - q * s, p * s + q * r];
    const div = ([p, q]: number[], [r, s]: number[]) => [(p * r + q * s) / (r * r + s * s), (q * r - p * s) / (r * r + s * s)];
    for (let k = 0; k < n; k++) {
      for (let i = 0; i < n; i++) {
        if (i === k) continue;
        const factor = div(m[i][k], m[k][k]);
        m[i] = m[i].map((v, j) => { const t = mul(factor, m[k][j]); return [v[0] - t[0], v[1] - t[1]]; });
      }
    }
    let re = 0, im = 0;
    for (let i = 0; i < n; i++) {
      const x = div(m[i][n], m[i][i]);
      re += c[i] * x[0];
      im += c[i] * x[1];
    }
    const [dr, di] = [Math.cos(-w * delay), Math.sin(-w * delay)];
    return [re * dr - im * di, re * di + im * dr];
  };
  for (const id of SYSTEM_IDS) {
    for (const q of [0.3, 2]) {
      for (const w of [0.1, 0.9, 3]) {
        const [re, im] = transfer(id, q, w), [er, ei] = response(id, w, q);
        assertClose(re, er, 1e-9, `Re for ${id}, q = ${q}, ω = ${w}`);
        assertClose(im, ei, 1e-9, `Im for ${id}, q = ${q}, ω = ${w}`);
      }
    }
  }
});

test("the simulated response from rest", () => {
  // ẋ = −x + sin t from x(0) = 0: x(t) = (sin t − cos t + e^(−t))/2.
  const { t, y } = simulate("first-order", 0, 1, 10, 2000);
  for (let i = 0; i < t.length; i += 250) assertClose(y[i], (Math.sin(t[i]) - Math.cos(t[i]) + Math.exp(-t[i])) / 2, 1e-8);
  // After the transient, the amplitude is |G(iω)|, for each loop that is stable.
  for (const [id, q, w] of [["second-order", 0.2, 1], ["second-order", 0.2, 3], ["third-order", 2, 0.5], ["delay", 0, 2]] as [SystemId, number, number][]) {
    const period = (2 * Math.PI) / w, end = 60 + 3 * period;
    const r = simulate(id, q, w, end, 30000);
    const last = r.y.filter((_, i) => r.t[i] > end - period);
    assertClose(Math.max(...last), magnitude(id, w, q), 2e-3, `amplitude for ${id} at ω = ${w}`);
  }
});

test("the response plot's span", () => {
  // Three periods for slow inputs, the transient for fast ones, and at most 15 periods.
  assertClose(responseSpan("first-order", 0, 0.1), 3 * 2 * Math.PI / 0.1);
  assert.equal(responseSpan("first-order", 0, 5), 6);
  assertClose(responseSpan("second-order", 0.2, 10), 15 * 2 * Math.PI / 10);
});
