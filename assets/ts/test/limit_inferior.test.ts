// The limit-inferior and limit-superior figures: the infimum (or supremum) of the terms from a_n on, and its limit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { SEQUENCES, Side, Tail, calcLines } from "../src/figures/limit_inferior";

/** Each sequence of each figure. `up` is 1 for infima and −1 for suprema, so that up * value works as for an infimum. */
const cases = (["inf", "sup"] as Side[]).flatMap(side => Object.entries(SEQUENCES).filter(([, q]) => q[side])
  .map(([key, q]) => ({ name: `${side} of ${key}`, up: side === "inf" ? 1 : -1, term: q.term, tail: q[side] as Tail })));

test("the infimum or supremum of each tail is a bound that the terms reach or approach", () => {
  for (const { name, up, term, tail } of cases) for (let n = 1; n <= 30; n++) {
    const terms = Array.from({ length: 5000 }, (_, i) => up * term(n + i)), bound = up * tail.value(n), least = Math.min(...terms);
    if (Number.isFinite(bound)) assert.ok(least >= bound && least - bound < 1e-3, `${name}, n = ${n}`);
    else assert.ok(least <= -5000, `${name}, n = ${n}: unbounded`);
    const at = tail.attainedAt(n);
    if (at === null) assert.ok(terms.every(v => v > bound), `${name}, n = ${n}: not attained`);
    else assert.ok(at >= n && up * term(at) === bound, `${name}, n = ${n}: attained`);
  }
});

test("the infima never decrease, the suprema never increase, and both approach their limits", () => {
  for (const { name, up, tail } of cases) {
    for (let n = 1; n < 100; n++) assert.ok(up * tail.value(n + 1) >= up * tail.value(n), `${name}, n = ${n}`);
    if (tail.limit === Infinity) assert.ok(tail.value(1e6) >= 1e6, name);
    else assert.ok(Math.abs(tail.value(1e6) - tail.limit) < 1e-5, name);
  }
});

test("the box names the term that is the infimum or supremum, if there is one", () => {
  const { oscillating, reciprocals, integers } = SEQUENCES;
  assert.equal(calcLines("inf", oscillating.inf!, 4)[0], "\\displaystyle \\inf_{k \\geq 4} a_k = a_{5} = -1.2");
  assert.equal(calcLines("inf", oscillating.inf!, 3)[0], "\\displaystyle \\inf_{k \\geq 3} a_k = a_{3} \\approx -1.333");
  assert.equal(calcLines("inf", reciprocals.inf!, 4)[0], "\\displaystyle \\inf_{k \\geq 4} a_k = 0");
  assert.equal(calcLines("inf", integers.inf!, 4)[1], "\\displaystyle \\liminf_{n \\to \\infty} a_n = \\infty");
  assert.deepEqual(calcLines("sup", oscillating.sup!, 3), ["\\displaystyle \\sup_{k \\geq 3} a_k = a_{4} = 1.25", "\\displaystyle \\limsup_{n \\to \\infty} a_n = 1"]);
  assert.equal(calcLines("sup", integers.sup!, 4)[0], "\\displaystyle \\sup_{k \\geq 4} a_k = \\infty");
});
