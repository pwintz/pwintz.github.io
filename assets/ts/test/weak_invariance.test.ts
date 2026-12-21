import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMPLES, solution, staysIn } from "../src/figures/weak_invariance";

test("solution solves ẋ = √|x|: it rises to 0, waits, and rises again", () => {
  const x = solution(-1, 1);
  assert.equal(x(0), -1);
  assert.equal(x(2), 0);
  assert.equal(x(2.5), 0);
  assert.equal(x(3), 0);
  assert.equal(x(5), 1);
  // The derivative matches √|x| (by a central difference) at times on each piece.
  for (const t of [0.5, 1.5, 2.5, 3.5, 4.5]) {
    const h = 1e-5, dx = (x(t + h) - x(t - h)) / (2 * h);
    assert.ok(Math.abs(dx - Math.sqrt(Math.abs(x(t)))) < 1e-4, `t = ${t}`);
  }
  assert.equal(solution(0.25, 0)(1), 1);
  assert.equal(solution(-1, Infinity)(100), 0);
});

test("staysIn: only the solution that stays at 0 can stay in a bounded set, and only from ξ ≤ 0", () => {
  assert.equal(staysIn([-1, 0], -0.6, Infinity), true);
  assert.equal(staysIn([-1, 0], -0.6, 1), false);
  assert.equal(staysIn([-1, -0.5], -0.8, Infinity), false);
  assert.equal(staysIn([0, 1], 0.5, 0), false);
  assert.equal(staysIn([0, 1], 0, Infinity), true);
  assert.equal(staysIn([-1, Infinity], 0.5, 0), true);
  assert.equal(staysIn([-1, 0], 0.5, Infinity), false);
});

test("the examples' answers match staysIn at every ξ of S on a grid", () => {
  for (const ex of EXAMPLES) {
    const [a, b] = ex.S, hi = Math.min(b, 1.4);
    const xis = Array.from({ length: 21 }, (_, k) => a + ((hi - a) * k) / 20);
    const everywhere = xis.every(xi => [Infinity, 0, 1, 2].some(w => staysIn(ex.S, xi, w) && (xi <= 0 || w === 0 || b === Infinity)));
    assert.equal(everywhere, ex.yes, ex.id);
    assert.ok(ex.at >= a && ex.at <= b, ex.id);
  }
});
