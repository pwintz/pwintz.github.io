import { test } from "node:test";
import assert from "node:assert/strict";
import { F_RANGE, T_RANGE, WINDOW, FADE, crestTime, fadeOpacities, frequencyLines, height, startFrequency } from "../src/figures/oscillation_frequency";

test("the period slider covers the reciprocals of the frequency slider", () => {
  assert.equal(T_RANGE.min, 1 / F_RANGE.max);
  assert.equal(T_RANGE.max, 1 / F_RANGE.min);
  // Two crests stay in view at the longest period.
  assert.ok(2 * T_RANGE.max < WINDOW);
});

test("startFrequency clamps to the slider and falls back to 1 Hz", () => {
  assert.equal(startFrequency(undefined), 1);
  assert.equal(startFrequency("abc"), 1);
  assert.equal(startFrequency(10), F_RANGE.max);
  assert.equal(startFrequency(0.1), F_RANGE.min);
  assert.equal(startFrequency(2), 2);
});

test("the height is 1 at each crest, and crests are one period apart and in the past", () => {
  for (const [cycles, f, now] of [[7.3, 2, 9], [3, 0.5, 6], [12.99, 1.25, 20]]) {
    const k = Math.floor(cycles);
    const c0 = crestTime(k - 1, cycles, f, now), c1 = crestTime(k, cycles, f, now);
    assert.ok(c1 <= now + 1e-12 && c1 > now - 1 / f);
    assert.ok(Math.abs(c1 - c0 - 1 / f) < 1e-12);
    assert.ok(Math.abs(height(cycles, f, now, c0) - 1) < 1e-9);
    assert.ok(Math.abs(height(cycles, f, now, c1) - 1) < 1e-9);
  }
});

test("a crest moves with the curve as time passes", () => {
  // After dt seconds at the frequency f, the same crest is dt seconds further in the past.
  const cycles = 4.2, f = 1.5, now = 10, dt = 0.3;
  assert.ok(Math.abs(crestTime(4, cycles + f * dt, f, now + dt) - crestTime(4, cycles, f, now)) < 1e-12);
});

test("fadeOpacities crossfades the old place into the new one", () => {
  assert.deepEqual(fadeOpacities(0), { incoming: 0, outgoing: 1 });
  assert.deepEqual(fadeOpacities(FADE / 2), { incoming: 0.5, outgoing: 0.5 });
  assert.deepEqual(fadeOpacities(2 * FADE), { incoming: 1, outgoing: 0 });
});

test("frequencyLines works out f = 1/T", () => {
  const [line] = frequencyLines(2, "#000");
  assert.match(line, /0\.50/);
  assert.match(line, /2\.00/);
});
