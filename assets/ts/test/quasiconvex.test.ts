import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMPLES, partsAbove } from "../src/figures/quasiconvex";

test("partsAbove finds where f rises above the higher end, in either order", () => {
  const bump = (x: number) => Math.exp(-x * x);
  const parts = partsAbove(bump, -1.5, 0.8);
  assert.equal(parts.length, 1);
  // e^(−x²) > e^(−0.64) exactly when |x| < 0.8.
  assert.ok(Math.abs(parts[0][0] + 0.8) < 0.01 && Math.abs(parts[0][1] - 0.8) < 0.01);
  assert.deepEqual(partsAbove(bump, 0.8, -1.5), parts);
  assert.deepEqual(partsAbove(x => x * x, -1, 2), []);
  assert.deepEqual(partsAbove(x => x, 1, 1), []);
});

test("the quasiconvex examples pass at every pair of points, and the others fail at their first pair", () => {
  for (const ex of EXAMPLES) {
    const [lo, hi] = ex.x, n = 30, pts = Array.from({ length: n + 1 }, (_, k) => lo + ((hi - lo) * k) / n);
    const failing = pts.flatMap(a => pts.map(b => partsAbove(ex.f, a, b, 200).length > 0)).filter(Boolean).length;
    if (ex.yes) assert.equal(failing, 0, ex.id);
    else assert.ok(partsAbove(ex.f, ...ex.at).length > 0, ex.id);
  }
});

test("each example's graph and its first points are in view", () => {
  for (const ex of EXAMPLES) {
    for (let k = 0; k <= 100; k++) {
      const v = ex.f(ex.x[0] + ((ex.x[1] - ex.x[0]) * k) / 100);
      assert.ok(v >= ex.y[0] && v <= ex.y[1], ex.id);
    }
    for (const a of ex.at) assert.ok(a >= ex.x[0] && a <= ex.x[1], ex.id);
  }
});
