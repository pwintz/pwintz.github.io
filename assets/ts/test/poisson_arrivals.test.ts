import { test } from "node:test";
import assert from "node:assert/strict";
import { arrivals, binCount, flashSpan, maxCount, poissonBuckets, poissonSample } from "../src/figures/poisson_arrivals";

/** A seeded random number generator (mulberry32), so that the tests repeat. */
function seeded(seed: number): () => number {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("arrivals are increasing, in range, and about λ per unit of time", () => {
  const ts = arrivals(3, 0, 2000, seeded(1));
  assert.ok(ts.every((t, i) => t > 0 && t < 2000 && (i === 0 || t > ts[i - 1])));
  assert.ok(Math.abs(ts.length / 2000 - 3) < 0.15);
});

test("poissonSample has mean and variance near μ", () => {
  const random = seeded(7), mu = 2.5, n = 20000;
  const xs = Array.from({ length: n }, () => poissonSample(mu, random));
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  const variance = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  assert.ok(Math.abs(mean - mu) < 0.05, `mean ${mean}`);
  assert.ok(Math.abs(variance - mu) < 0.1, `variance ${variance}`);
});

test("binCount counts the times in [jw, (j + 1)w)", () => {
  const ts = [0.1, 0.4, 0.5, 0.99, 1, 1.7, -0.2];
  assert.equal(binCount(ts, 0.5, 0), 2);
  assert.equal(binCount(ts, 0.5, 1), 2);
  assert.equal(binCount(ts, 1, 1), 2);
  assert.equal(binCount(ts, 0.5, -1), 1);
});

test("poissonBuckets adds up to 1, with the tail in the last bucket", () => {
  for (const mu of [0.3, 2, 9]) {
    const k = maxCount(mu), b = poissonBuckets(mu, k);
    assert.equal(b.length, k + 1);
    assert.ok(Math.abs(b.reduce((x, y) => x + y, 0) - 1) < 1e-12);
    assert.ok(Math.abs(b[0] - Math.exp(-mu)) < 1e-12);
    assert.ok(b[k] < 0.01);
  }
});

test("flashSpan: the added part at the top of a bar, at least minPx pixels tall, and never below 0", () => {
  // 0.1 of 0.4 at 100 pixels per unit: 10 pixels, tall enough.
  assert.deepEqual(flashSpan(0.4, 0.1, 100, 3), { low: 0.4 - 0.1, top: 0.4 });
  // 0.01 is 1 pixel: grown to 3 pixels, 0.03.
  const thin = flashSpan(0.4, 0.01, 100, 3);
  assert.ok(Math.abs(thin.low - 0.37) < 1e-12);
  // A short bar: down to 0 at most.
  assert.deepEqual(flashSpan(0.01, 0.01, 100, 3), { low: 0, top: 0.01 });
});
