import { test } from "node:test";
import assert from "node:assert/strict";
import { assertClose } from "./helpers";
import { smoothLoop } from "../src/relativistic_flight/course";

// Far-apart points like the solar system tour's: legs from about 100 thousand to 5 million units.
const points: [number, number][] = [[0, 0], [-100000, -40000], [-540000, -560000], [1030000, -2680000],
                                    [4490000, -300000], [1350000, -490000], [5000, 5000]];

test("smoothLoop passes through each point, starting at the first", () => {
  const out = smoothLoop(points, 20000);
  let i = 0;
  for (const p of points) {
    // Each point is the first sample of the leg from it.
    while (i < out.length && Math.hypot(out[i][0] - p[0], out[i][1] - p[1]) > 1e-6) i++;
    assert.ok(i < out.length, `passes through (${p})`);
  }
  assertClose(out[0][0], points[0][0], 1e-9);
  assertClose(out[0][1], points[0][1], 1e-9);
});

test("smoothLoop samples every leg at least minPerLeg times and about every `step` units", () => {
  const out = smoothLoop(points, 20000, 16);
  assert.ok(out.length >= 16 * points.length);
  for (let i = 0; i < out.length; i++) {
    const a = out[i];
    const b = out[(i + 1) % out.length];
    assert.ok(Math.hypot(b[0] - a[0], b[1] - a[1]) < 3 * 20000, `gap at ${i}`);
  }
});

test("smoothLoop turns gradually, with no sharp corners or loops", () => {
  const out = smoothLoop(points, 20000);
  const n = out.length;
  for (let i = 0; i < n; i++) {
    const a = out[(i - 1 + n) % n];
    const b = out[i];
    const c = out[(i + 1) % n];
    const h1 = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const h2 = Math.atan2(c[1] - b[1], c[0] - b[0]);
    let turn = Math.abs(h2 - h1);
    turn = Math.min(turn, 2 * Math.PI - turn);
    assert.ok(turn < 0.5, `turn of ${turn.toFixed(2)} rad at sample ${i}`);
  }
});
