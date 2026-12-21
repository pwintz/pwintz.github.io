// Sample paths of stochastic processes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { brownianPath, gbmPath, newDraws, walkPath } from "../src/figures/sample_paths";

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
