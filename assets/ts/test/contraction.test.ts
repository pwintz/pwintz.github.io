import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMPLES, distances, ratioBound } from "../src/figures/contraction";

const example = (id: string) => {
  const ex = EXAMPLES.find(e => e.id === id);
  assert.ok(ex, id);
  return ex;
};

test("distances gives |x − y|, |f(x) − f(y)|, and their ratio", () => {
  const { f } = example("half-plus-one");
  const { d, fd, ratio } = distances(f, -1.4, 2.6);
  assert.ok(Math.abs(d - 4) < 1e-12 && Math.abs(fd - 2) < 1e-12 && ratio !== null && Math.abs(ratio - 0.5) < 1e-12);
  assert.equal(distances(f, 1, 1).ratio, null);
  const r = distances(example("quarter-square").f, 3, 2).ratio;
  assert.ok(r !== null && Math.abs(r - 1.25) < 1e-12);
});

test("the contractions' ratios stay at most L, and each other example has a ratio of at least 1", () => {
  const grid = (ex: (typeof EXAMPLES)[number]) => {
    const [lo, hi] = ex.x, n = 40, pts = Array.from({ length: n + 1 }, (_, k) => lo + ((hi - lo) * k) / n);
    return pts.flatMap(x => pts.map(y => distances(ex.f, x, y).ratio)).filter((r): r is number => r !== null);
  };
  const L: Record<string, number> = { "1/2": 0.5, "1/3": 1 / 3 };
  for (const ex of EXAMPLES) {
    const ratios = grid(ex);
    if (ex.yes) {
      assert.ok(ex.L, ex.id);
      assert.ok(Math.max(...ratios) <= L[ex.L] + 1e-12, ex.id);
    } else {
      assert.equal(ex.L, undefined, ex.id);
      assert.ok(Math.max(...ratios) >= 1 - 1e-12, ex.id);
    }
  }
});

test("each example stays in view where x and y can be dragged", () => {
  for (const ex of EXAMPLES) {
    for (let k = 0; k <= 100; k++) {
      const x = ex.x[0] + ((ex.x[1] - ex.x[0]) * k) / 100, v = ex.f(x);
      assert.ok(v >= ex.y[0] && v <= ex.y[1], `${ex.id} at ${x}`);
    }
  }
});

test("ratioBound compares with L for a contraction and with 1 otherwise", () => {
  assert.equal(ratioBound(example("half-plus-one"), 0.5), " \\leq L = 1/2");
  assert.equal(ratioBound(example("double"), 2), " \\geq 1");
  assert.equal(ratioBound(example("plus-one"), 0.999), " \\geq 1");
  assert.equal(ratioBound(example("quarter-square"), 0.5), "");
});

test("each answer has examples, with distinct ids", () => {
  assert.ok(EXAMPLES.some(e => e.yes) && EXAMPLES.some(e => !e.yes));
  assert.equal(new Set(EXAMPLES.map(e => e.id)).size, EXAMPLES.length);
});
