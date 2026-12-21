// Sample paths of stochastic processes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { brownianPath, gbmPath, newDraws, fadeAlpha, finishedColor, towardBlack, truncatePath, walkPath } from "../src/figures/sample_paths";

test("a random walk moves up or down 1 at each step, from 0", () => {
  assert.deepEqual(walkPath([true, true, false]), [0, 1, 2, 1]);
});

test("a Brownian path starts at 0, and a geometric Brownian motion at 1 and stays positive", () => {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const d = newDraws(random);
  const w = brownianPath(d.normals);
  assert.equal(w[0], 0);
  assert.equal(w.length, d.normals.length + 1);
  const s = gbmPath(w, 0.1, 0.3);
  assert.equal(s[0], 1);
  assert.ok(s.every(v => v > 0));
  // With σ = 0, S_t = e^{μt}.
  const flat = gbmPath(w, 0.1, 0);
  assert.ok(Math.abs(flat[100] - Math.exp(0.1 * 1)) < 1e-12);
});

test("a traced path is opaque while traced, then fades, fast at first, out by the time the path count + 1 later starts", () => {
  assert.equal(fadeAlpha(2.5, 3, 5), -1);
  assert.equal(fadeAlpha(3.5, 3, 5), 1);
  assert.equal(fadeAlpha(4, 3, 5), 1);
  // Exponential, so faster at first: below 1/2 halfway.
  assert.ok(Math.abs(fadeAlpha(6.5, 3, 5) - (Math.exp(-1.5) - Math.exp(-3)) / (1 - Math.exp(-3))) < 1e-12);
  assert.equal(fadeAlpha(10, 3, 5), 0);
  // The five paths before the one being traced show: path 0 is gone when path 6 starts, but not before.
  assert.equal(fadeAlpha(6, 0, 5), 0);
  assert.ok(fadeAlpha(5.9, 0, 5) > 0);
});

test("a truncated path ends at the point on it at the end time", () => {
  const pts: [number, number][] = [[0, 0], [1, 2], [2, 0]];
  assert.deepEqual(truncatePath(pts, 1.5), [[0, 0], [1, 2], [1.5, 1]]);
  assert.deepEqual(truncatePath(pts, 5), pts);
  assert.deepEqual(truncatePath(pts, 0), [[0, 0]]);
});

test("a finished path turns from its color to black", () => {
  assert.equal(towardBlack("#0072B2", 0, 1), "rgba(0, 114, 178, 1)");
  assert.equal(towardBlack("#0072B2", 0.5, 0.3), "rgba(0, 57, 89, 0.3)");
  assert.equal(towardBlack("#0072B2", 2, 1), "rgba(0, 0, 0, 1)");
});

test("a finished path starts blue and opaque, then is black at 50% opacity, times its fade", () => {
  assert.equal(finishedColor(0, 1), "rgba(0, 114, 178, 1)");
  assert.equal(finishedColor(1, 1), "rgba(0, 0, 0, 0.5)");
  assert.equal(finishedColor(1, 0.5), "rgba(0, 0, 0, 0.25)");
});
