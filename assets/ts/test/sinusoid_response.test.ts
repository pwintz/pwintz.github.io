import { test } from "node:test";
import assert from "node:assert/strict";
import { delayDigits, markedCrest, phaseDelay, sinusoidInput, sinusoidOutput } from "../src/figures/sinusoid_response";

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);

test("phaseDelay: a lag is a positive delay, a lead a negative one, and a full period is 360°", () => {
  close(phaseDelay(0.5, -Math.PI / 2), 0.5); // a quarter of the 2 s period
  close(phaseDelay(2, Math.PI), -0.25);
  close(phaseDelay(1, 0), 0);
});

test("sinusoidInput has a crest at `crest`", () => {
  const o = { A: 1.5, f: 0.7, crest: 4 };
  close(sinusoidInput(4, o), 1.5);
  close(sinusoidInput(4 + 1 / 0.7, o), 1.5);
  close(sinusoidInput(4 + 0.5 / 0.7, o), -1.5);
});

test("sinusoidOutput starts at y0 and settles to the input scaled by the gain and shifted by the phase", () => {
  const o = { A: 1.5, f: 0.7, crest: 4, gain: 1.6, phase: -1, tau: 0.25, y0: 1.5 };
  close(sinusoidOutput(0, o), o.y0);
  for (const t of [5, 5.3, 5.9])
    close(sinusoidOutput(t, o), o.gain * o.A * Math.cos(2 * Math.PI * o.f * (t - o.crest) + o.phase), 1e-6);
});

test("sinusoidOutput's transient scales with the amplitude", () => {
  const o = { A: 1, f: 0.5, crest: 4, gain: 0.8, phase: -0.7, tau: 0.25, y0: 1 };
  const big = { ...o, A: 1.5, y0: 1.5 };
  for (const t of [0, 0.2, 0.6, 3]) close(sinusoidOutput(t, big), 1.5 * sinusoidOutput(t, o));
});

test("the output's crest that matches the marked input crest is the delay after it", () => {
  for (const phase of [-Math.PI, -1, 0, 2]) {
    const o = { A: 1, f: 0.5, crest: 4, gain: 0.8, phase, tau: 0.1, y0: 1 };
    close(sinusoidOutput(o.crest + phaseDelay(o.f, phase), o), o.gain * o.A, 1e-6);
  }
});

test("markedCrest: one crest for every phase, with its match after the transient and before t = 6", () => {
  const settle = 4 * 0.5, crest = markedCrest(settle, 6);
  for (const f of [0.25, 0.3, 0.5, 1, 2])
    for (let deg = -180; deg <= 180; deg += 5) {
      const out = crest + phaseDelay(f, (deg * Math.PI) / 180);
      assert.ok(out >= settle - 1e-9 && out <= 6 + 1e-9, `f = ${f}, phase = ${deg}°`);
    }
});

test("delayDigits: two significant digits for a short delay, at least two decimals", () => {
  assert.equal(delayDigits(0.79), 2);
  assert.equal(delayDigits(12.3), 2);
  assert.equal(delayDigits(0), 2);
  assert.equal(delayDigits(0.076), 3);
  assert.equal(delayDigits(0.0157), 3);
  assert.equal(delayDigits(0.004), 4);
});
