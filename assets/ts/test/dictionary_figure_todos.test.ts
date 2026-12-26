// The figures added for the transfer function, Nyquist criterion, rational number, and random sample pages:
// transfer-properness (its box), nyquist-criterion, rational-pairs, and random-sample.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { SYSTEMS, checkVerdict, properCalcLines } from "../src/figures/transfer_properness";
import { LOOPS, N_VALUES, P_VALUES, clockwiseEncirclements, criterionLines, hasLoop, nearestN, rightHalfPlanePoles } from "../src/figures/nyquist_criterion";
import { equivalentPairs, pairsEquivalentTo, rationalPairLines } from "../src/figures/rational_pairs";
import { DISTRIBUTIONS, densityHistogram, normalQuantile, populationPlaces, randomOrder, seededRandom } from "../src/figures/random_sample";

// ── transfer-properness ──────────────────────────────────────────────────────

test("the properness box gives the degrees and the limit of G(s)", () => {
  assert.deepEqual(properCalcLines(SYSTEMS["1/(s+1)"], false), [
    "\\deg(b) = 0, \\quad \\deg(a) = 1",
    "\\displaystyle \\lim_{s \\to \\infty} G(s) = 0",
  ]);
  assert.equal(properCalcLines(SYSTEMS["(s+2)/(s+1)"], false)[1], "\\displaystyle \\lim_{s \\to \\infty} G(s) = 1");
  // An improper G grows without bound, so the box gives the limit of |G(s)|.
  assert.equal(properCalcLines(SYSTEMS["s+1"], false)[1], "\\displaystyle \\lim_{s \\to \\infty} \\abs{G(s)} = \\infty");
});

test("with slope, the properness box gives the relative degree and the asymptote's slope", () => {
  assert.deepEqual(properCalcLines(SYSTEMS["1/(s+1)^2"], true), [
    "r = \\deg(a) - \\deg(b) = 2 - 0 = 2",
    "\\text{slope} = -20 r = -40 \\text{ dB per decade}",
  ]);
});

test("the verdicts agree with the degrees", () => {
  const cases: [string, boolean, boolean, boolean][] = [
    // system, strictly proper, biproper, proper
    ["1/(s+1)", true, false, true],
    ["1/(s+1)^2", true, false, true],
    ["(s+2)/(s+1)", false, true, true],
    ["s/(s+1)", false, true, true],
    ["s+1", false, false, false],
    ["(s^2+1)/(s+1)", false, false, false],
  ];
  for (const [key, strict, bi, proper] of cases) {
    const g = SYSTEMS[key];
    assert.equal(checkVerdict(g, "strictly-proper").ok, strict, `strictly proper: ${key}`);
    assert.equal(checkVerdict(g, "biproper").ok, bi, `biproper: ${key}`);
    assert.equal(checkVerdict(g, "proper").ok, proper, `proper: ${key}`);
  }
  assert.equal(checkVerdict(SYSTEMS["(s+2)/(s+1)"], "biproper").text, "Biproper: $\\deg(b) = \\deg(a)$");
  assert.equal(checkVerdict(SYSTEMS["s+1"], "proper").text, "Not proper: $\\deg(b) > \\deg(a)$");
  assert.equal(checkVerdict(SYSTEMS["1/(s-1)"], "positive-real").ok, false);
  assert.match(checkVerdict(SYSTEMS["1/(s-1)"], "positive-real").text, /pole at \$s = 1\$/);
});

// ── nyquist-criterion ────────────────────────────────────────────────────────

test("each loop has the P and the N it is listed under", () => {
  let count = 0;
  for (const p of P_VALUES) {
    for (const n of N_VALUES) {
      if (!hasLoop(p, n)) continue;
      count++;
      const g = LOOPS[p][n];
      assert.equal(rightHalfPlanePoles(g), p, `P of ${g.tex}`);
      assert.equal(clockwiseEncirclements(g), n, `N of ${g.tex}`);
    }
  }
  assert.equal(count, 9);
});

test("the figure has a loop exactly when Z = N + P is 0, 1, or 2", () => {
  for (const p of P_VALUES) for (const n of N_VALUES) assert.equal(hasLoop(p, n), n + p >= 0 && n + p <= 2, `P = ${p}, N = ${n}`);
});

test("an N with no loop moves to the nearest N with one", () => {
  assert.equal(nearestN(0, -2), 0);
  assert.equal(nearestN(1, 2), 1);
  assert.equal(nearestN(2, 1), 0);
  assert.equal(nearestN(2, -2), -2);
});

test("the criterion's box works out Z and the conclusion", () => {
  const stable = criterionLines(1, -1);
  assert.equal(stable[0], "\\displaystyle L(s) = \\frac{2}{s - 1}");
  assert.equal(stable[1], "Z = N + P = (-1) + 1 = 0");
  assert.match(stable[2], /closed loop: stable/);
  const unstable = criterionLines(0, 2);
  assert.equal(unstable[1], "Z = N + P = 2 + 0 = 2");
  assert.match(unstable[2], /unstable, with 2 poles in the right half-plane/);
  assert.match(criterionLines(1, 0)[2], /with 1 pole in/);
});

// ── rational-pairs ───────────────────────────────────────────────────────────

test("pairs are equivalent when p s = q r", () => {
  assert.equal(equivalentPairs([1, 2], [3, 6]), true);
  assert.equal(equivalentPairs([1, 2], [-2, -4]), true);
  assert.equal(equivalentPairs([1, 2], [2, 1]), false);
  assert.equal(equivalentPairs([0, 1], [0, -5]), true);
});

test("the pairs equivalent to (p, q) in the grid lie on the line through 0 and (p, q), with no zero second entry", () => {
  assert.deepEqual(pairsEquivalentTo([1, 2], 3), [[-1, -2], [1, 2]]);
  assert.deepEqual(pairsEquivalentTo([2, 1], 4, 2), [[-4, -2], [-2, -1], [2, 1], [4, 2]]);
  const zero = pairsEquivalentTo([0, 3], 2);
  assert.equal(zero.length, 4);
  for (const [x, y] of zero) {
    assert.equal(x, 0);
    assert.notEqual(y, 0);
  }
});

test("the rational-pairs box writes the products without dots, with negative factors in parentheses", () => {
  const same = rationalPairLines([1, 2], [3, 6]);
  assert.equal(same[0], "p s = 1(6) = 6");
  assert.equal(same[1], "q r = 2(3) = 6");
  assert.match(same[2], /^p s = q r, \\text\{ so \}.*\(1, 2\).*\\sim .*\(3, 6\)/);
  const lines = rationalPairLines([-1, 2], [3, -4]);
  assert.equal(lines[0], "p s = (-1)(-4) = 4");
  assert.equal(lines[1], "q r = 2(3) = 6");
  assert.match(lines[2], /\\neq/);
  assert.match(lines[2], /\\not\\sim/);
});

// ── random-sample ────────────────────────────────────────────────────────────

test("the seeded generator repeats its numbers for the same seed and stays in [0, 1)", () => {
  const a = seededRandom(42), b = seededRandom(42), c = seededRandom(43);
  const xs = Array.from({ length: 1000 }, () => a());
  const ys = Array.from({ length: 1000 }, () => b());
  assert.deepEqual(xs, ys);
  assert.notDeepEqual(xs.slice(0, 5), Array.from({ length: 5 }, () => c()));
  for (const x of xs) assert.ok(x >= 0 && x < 1);
});

test("a random order is a permutation", () => {
  const order = randomOrder(300, seededRandom(7));
  assert.deepEqual([...order].sort((x, y) => x - y), Array.from({ length: 300 }, (_, i) => i));
  assert.notDeepEqual(order, Array.from({ length: 300 }, (_, i) => i));
});

test("the population's places fill the unit square, one in each cell", () => {
  const places = populationPlaces(20, 15, seededRandom(1));
  assert.equal(places.length, 300);
  places.forEach(([x, y], k) => {
    const i = k % 20, j = Math.floor(k / 20);
    assert.ok(x > i / 20 && x < (i + 1) / 20, `x of member ${k}`);
    assert.ok(y > j / 15 && y < (j + 1) / 15, `y of member ${k}`);
  });
});

test("the normal quantile matches known values and is odd about 1/2", () => {
  assertClose(normalQuantile(0.5), 0, 1e-12);
  assertClose(normalQuantile(0.975), 1.959963985, 1e-8);
  assertClose(normalQuantile(0.8413447461), 1, 1e-8);
  assertClose(normalQuantile(0.001), -3.090232306, 1e-8);
  for (const u of [0.01, 0.1, 0.3]) assertClose(normalQuantile(u), -normalQuantile(1 - u), 1e-9);
});

test("each distribution's quantile undoes its density's CDF", () => {
  assertClose(DISTRIBUTIONS.uniform.quantile(0.25), 0.25);
  assertClose(DISTRIBUTIONS.exponential.quantile(1 - Math.exp(-2)), 2, 1e-12);
  assertClose(DISTRIBUTIONS.normal.density(0), 1 / Math.sqrt(2 * Math.PI), 1e-12);
});

test("the histogram is scaled like a density: its area is the share of values in its bins", () => {
  const heights = densityHistogram([0.1, 0.2, 0.6, 0.9, 5], 0, 0.5, 2);
  assert.deepEqual(heights, [2 / (5 * 0.5), 2 / (5 * 0.5)]);
  const values = Array.from({ length: 500 }, (_, i) => (i + 0.5) / 500);
  const area = densityHistogram(values, 0, 0.125, 8).reduce((sum, h) => sum + h * 0.125, 0);
  assertClose(area, 1, 1e-12);
  assert.deepEqual(densityHistogram([], 0, 1, 3), [0, 0, 0]);
});

// ── shared arrowheads, tracing the Nyquist plot, the Bode criterion ──────────

import { arrowheadPoints } from "../src/figures/kit";
import { sweepAt, sweepPath } from "../src/figures/nyquist_criterion";
import { bodeCriterionLine } from "../src/figures/frequency_plots";

test("an arrowhead points from `from` past `to`, long and narrow, symmetric about its axis", () => {
  const [tip, left, notch, right] = arrowheadPoints([0, 0], [10, 0], 10);
  assert.deepEqual(tip, [16, 0]);
  assert.equal(notch[1], 0);
  assert.ok(notch[0] < 10 && notch[0] > left[0]);
  assert.equal(left[0], right[0]);
  assert.equal(left[1], -right[1]);
  // Longer (12) than wide (7.6).
  assert.ok(tip[0] - left[0] > Math.abs(left[1] - right[1]));
  assert.deepEqual(arrowheadPoints([1, 1], [1, 1], 10), []);
});

test("tracing a loop's Nyquist plot ends with N clockwise turns, and starts and ends at the same point", () => {
  for (const p of P_VALUES) {
    for (const n of N_VALUES) {
      if (!hasLoop(p, n)) continue;
      const path = sweepPath(LOOPS[p][n]);
      assertClose(sweepAt(path, 1).turns, n, 0.02, `turns of ${LOOPS[p][n].tex}`);
      assert.equal(sweepAt(path, 0).turns, 0);
      const [a, b] = [sweepAt(path, 0).pt, sweepAt(path, 1).pt];
      // The ends are L(−1000i) and L(1000i), conjugates near 0.
      assertClose(a[0], b[0], 1e-2);
      assertClose(a[1], b[1], 1e-2);
    }
  }
});

test("a point halfway along the trace is halfway along the path's length", () => {
  const path = sweepPath(LOOPS[1][-1]);
  const mid = sweepAt(path, 0.5);
  const total = path.length[path.length.length - 1];
  assert.ok(path.length[mid.index] <= total / 2 && path.length[mid.index + 1] >= total / 2);
  // 2/(s − 1) traces the circle of radius 1 about −1: each point is 1 from −1.
  assertClose(Math.hypot(mid.pt[0] + 1, mid.pt[1]), 1, 1e-3);
});

test("the Bode criterion compares |L(iω_p)| = K/8 with 1 for K/(s + 1)³", () => {
  assert.match(bodeCriterionLine("third-order", 2), /0\.25.* < 1 .*\(closed loop stable\)/);
  assert.ok(bodeCriterionLine("third-order", 2).startsWith("\\abs{L(i \\omega_p)} = "));
  assert.ok(bodeCriterionLine("first-order", 0).includes("\\text{the phase never reaches } -180^{\\circ}"));
  assert.match(bodeCriterionLine("third-order", 12), /1\.50.* > 1 .*not stable/);
  assert.match(bodeCriterionLine("third-order", 8), /= 1 .*not stable/);
  assert.match(bodeCriterionLine("unstable", 0), /does not apply/);
  assert.match(bodeCriterionLine("delay", 0), /does not apply/);
  assert.match(bodeCriterionLine("first-order", 0), /never reaches/);
});

// ── random-sample from one corner, electric-current, circuit-voltage ─────────

import { cornerMembers } from "../src/figures/random_sample";
import { chargePassed } from "../src/figures/electric_current";
import { NODES, nearestOnWires, voltageLines } from "../src/figures/circuit_voltage";

test("the corner's members are the first columns of the first rows", () => {
  const corner = cornerMembers(20, 10, 10);
  assert.equal(corner.length, 100);
  assert.deepEqual(corner.slice(0, 3), [0, 1, 2]);
  assert.equal(corner[10], 20);
  for (const k of corner) assert.ok(k % 20 < 10 && Math.floor(k / 20) < 10);
});

test("charge passes the cross-section to the right, and electrons passing left count as positive charge to the right", () => {
  assert.equal(chargePassed(5.9, 6.1, 6, 0.5), 0.5);
  assert.equal(chargePassed(6.1, 5.9, 6, 0.5), -0.5);
  assert.equal(chargePassed(6.1, 5.9, 6, -0.5), 0.5);
  assert.equal(chargePassed(1, 2, 6, 0.5), 0);
});

test("points snap to the nearest wire, and the voltage is the difference of the nodes' potentials", () => {
  assert.deepEqual(nearestOnWires([3, -0.4]), { at: [3, 0], node: 2 });
  assert.deepEqual(nearestOnWires([6.3, 2.5]), { at: [6, 2.5], node: 1 });
  assert.equal(NODES[nearestOnWires([1, 3.2]).node].potential, 9);
  const lines = voltageLines([3, 0], [6, 2.5]);
  assert.match(lines[1], /\\Delta U = 12 /);
  assert.match(lines[2], /= 6 \\text\{ V\}$/);
  assert.match(voltageLines([6, 2.5], [3, 0])[2], /= -6 \\text\{ V\}$/);
  assert.match(voltageLines([0, 2.5], [1, 3])[2], /= 0 \\text\{ V\}$/);
});
