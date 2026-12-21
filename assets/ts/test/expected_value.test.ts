import assert from "node:assert/strict";
import { test } from "node:test";
import { barsCalc, density, expectedFromHundredths, integrate, meanOf, nudge, renormalize, setHeight, toHundredths } from "../src/figures/expected_value";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

test("renormalize keeps the total and scales the other bars from where the drag began", () => {
  const start = [5, 10, 20, 30, 25, 10];
  const out = renormalize(start, 3, 60);
  assert.equal(sum(out), 100);
  assert.equal(out[3], 60);
  // The others keep their proportions (to the hundredth): 40/70 of their start.
  assert.deepEqual(out.filter((_, i) => i !== 3), [3, 6, 11, 14, 6]);
  // Dragging back to the start gives the start again.
  assert.deepEqual(renormalize(start, 3, 30), start);
  // The ends.
  assert.deepEqual(renormalize(start, 3, 100), [0, 0, 0, 100, 0, 0]);
  assert.equal(sum(renormalize(start, 3, 0)), 100);
  assert.equal(renormalize(start, 3, 0)[3], 0);
  // From a bar that had everything, the others share what is left equally.
  assert.deepEqual(renormalize([0, 100, 0], 1, 40), [30, 40, 30]);
});

test("while a bar moves one way, no other bar moves back and forth", () => {
  const start = [7, 13, 21, 29, 19, 11];
  let last = renormalize(start, 2, 0);
  for (let v = 1; v <= 100; v++) {
    const next = renormalize(start, 2, v);
    assert.equal(sum(next), 100);
    for (let i = 0; i < start.length; i++) if (i !== 2) assert.ok(next[i] <= last[i], `bar ${i} at v = ${v}`);
    assert.ok(next[2] >= last[2]);
    last = next;
  }
});

test("toHundredths rounds to whole hundredths that add up to 100", () => {
  assert.deepEqual(toHundredths([0.05, 0.1, 0.2, 0.3, 0.25, 0.1]), [5, 10, 20, 30, 25, 10]);
  assert.equal(sum(toHundredths([1 / 3, 1 / 3, 1 / 3])), 100);
});

test("expectedFromHundredths and barsCalc work out E[X], with the chosen term marked", () => {
  const ks = [1, 2, 3, 4, 5, 6], us = [5, 10, 20, 30, 25, 10];
  assert.ok(Math.abs(expectedFromHundredths(ks, us) - 3.9) < 1e-12);
  const lines = barsCalc(ks, us, 3, t => `[${t}]`);
  assert.match(lines[0], /k & 1 & 2 & 3 & \[4\] & 5 & 6/);
  assert.match(lines[0], /P\(X = k\) & 0\.05 & 0\.10 & 0\.20 & \[0\.30\] & 0\.25 & 0\.10/);
  assert.equal(lines[1], "\\mathbb{E}[X] = 1(0.05) + 2(0.10) + 3(0.20) + [4(0.30)] + 5(0.25) + 6(0.10)");
  assert.match(lines[2], /= 3\.90$/);
});

test("density has area 1 and mean ∫ x f(x) dx, and setHeight puts the curve where it is dragged", () => {
  const hs = [0.3, 1, 0.8, 0.45, 0.2], f = density(hs);
  assert.ok(Math.abs(integrate(f) - 1) < 1e-9);
  assert.ok(Math.abs(integrate(x => x * f(x)) - meanOf(hs)) < 1e-9);
  const moved = setHeight(hs, 2, 0.5);
  assert.ok(Math.abs(density(moved)(2) - 0.5) < 1e-9);
  assert.ok(Math.abs(integrate(density(moved)) - 1) < 1e-9);
  // Too high or too low: as far as a weight can take it.
  assert.ok(density(setHeight(hs, 2, 5))(2) <= 0.95 + 1e-9);
  assert.ok(setHeight(hs, 2, -1)[2] >= 0.01);
});

test("barsCalc colors E[X] and its value with meanColor", () => {
  const lines = barsCalc([1, 2], [50, 50], 0, t => t, t => `<${t}>`);
  assert.ok(lines[1].startsWith("<\\mathbb{E}[X]>"));
  assert.ok(lines[2].endsWith("<1.50>"));
});

test("nudge moves the chosen bar by exactly one hundredth, and each other bar only one way", () => {
  const start = [5, 10, 20, 30, 25, 10];
  let us = start, last = start;
  for (let press = 1; press <= 80; press++) {
    us = nudge(start, us, 2, 1);
    assert.equal(sum(us), 100);
    assert.equal(us[2], 20 + press);
    for (let i = 0; i < us.length; i++) if (i !== 2) assert.ok(us[i] <= last[i] && us[i] >= 0, `bar ${i} at press ${press}`);
    last = us;
  }
  // At 100, up changes nothing.
  assert.deepEqual(nudge(start, us, 2, 1), us);
  // The others keep their proportions on the way: halfway, near half their start.
  const half = Array.from({ length: 40 }, () => 0).reduce(u => nudge(start, u, 2, 1), start);
  assert.deepEqual(half.filter((_, i) => i !== 2), [2, 5, 15, 13, 5]);
  // Down from 0 changes nothing; down from the start gives a hundredth to the bar furthest below its share.
  assert.deepEqual(nudge([0, 100, 0], [0, 100, 0], 0, -1), [0, 100, 0]);
  const down = nudge(start, start, 3, -1);
  assert.equal(sum(down), 100);
  assert.equal(down[3], 29);
});
