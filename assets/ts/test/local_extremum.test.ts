// The local extremum figure: its critical points, the largest δ that works at a point c, and the x it marks as failing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { CRITICAL, PRESETS, f, fails, largestDelta, worstFailure } from "../src/figures/local_extremum";

const [globalMin, localMax, localMin] = CRITICAL;

test("the critical points of x⁴ − 4x² + x", () => {
  for (const c of CRITICAL) assertClose(4 * c ** 3 - 8 * c + 1, 0, 1e-12);
  assertClose(globalMin, -1.473, 1e-3);
  assertClose(localMax, 0.126, 1e-3);
  assertClose(localMin, 1.347, 1e-3);
  assert.deepEqual(PRESETS.local_max, [localMax, "max"]);
  // The global minimum is the lowest value; the local minimum isn't.
  assert.ok(f(globalMin) < f(localMin));
});

test("near an extremum, no x fails; far from a local extremum, some x does", () => {
  for (const [c, kind] of Object.values(PRESETS)) for (const d of [-0.3, -0.01, 0.01, 0.3]) assert.equal(fails(c, kind, c + d), false);
  assert.equal(fails(localMin, "min", globalMin), true);
  assert.equal(fails(localMax, "max", 2.3), true);
});

test("the largest δ reaches the nearest x where f(x) = f(c)", () => {
  // f(x) − f(c) = (x − c)² (x² + 2cx + 3c² − 4) at a critical point c, so the other solutions of f(x) = f(c) are the
  // roots of the quadratic.
  const nearest = (c: number) => {
    const disc = Math.sqrt(4 * c * c - 4 * (3 * c * c - 4));
    const roots = [(-2 * c - disc) / 2, (-2 * c + disc) / 2];
    const r = roots.reduce((a, b) => (Math.abs(b - c) < Math.abs(a - c) ? b : a));
    return { delta: Math.abs(r - c), side: Math.sign(r - c) };
  };
  for (const [c, kind] of [[localMin, "min"], [localMax, "max"]] as const) {
    const best = largestDelta(c, kind), want = nearest(c);
    assertClose(best.delta, want.delta, 2e-4);
    assert.equal(best.side, want.side);
  }
  assertClose(largestDelta(localMin, "min").delta, 2.085, 1e-3);
  assertClose(largestDelta(localMax, "max").delta, 1.740, 1e-3);
  // Every δ works for the global minimum, up to the cap.
  assert.deepEqual(largestDelta(globalMin, "min", 5), { delta: 5, side: 0 });
});

test("no δ works where f(c) isn't an extremum of the kind checked", () => {
  assert.equal(largestDelta(0.8, "min").delta, 0);
  assert.equal(largestDelta(0.8, "max").delta, 0);
  // At a local maximum, checking for a minimum fails at once on both sides.
  assert.equal(largestDelta(localMax, "min").delta, 0);
});

test("the marked x fails, stays on one side of c, and moves without jumping as δ grows", () => {
  const best = largestDelta(localMax, "max");
  assert.equal(worstFailure(localMax, "max", 1.5, best), null);
  let last: number | null = null;
  for (let delta = 1.8; delta <= 3; delta += 0.05) {
    const x = worstFailure(localMax, "max", delta, best, x => f(x) <= 3.5)!;
    assert.ok(fails(localMax, "max", x));
    assert.ok(Math.sign(x - localMax) === best.side);
    if (last !== null) assert.ok(Math.abs(x - last) < 0.1, `δ = ${delta}: ${last} → ${x}`);
    last = x;
  }
  // Away from an extremum, the marked x is near c, on the side where f is past f(c).
  const near = worstFailure(0.8, "min", 0.3, largestDelta(0.8, "min"))!;
  assert.ok(near > 0.8 && f(near) < f(0.8));
});
