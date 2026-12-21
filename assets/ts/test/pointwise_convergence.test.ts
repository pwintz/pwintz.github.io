import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMPLES, firstN } from "../src/figures/pointwise_convergence";

const example = (id: string) => {
  const ex = EXAMPLES.find(e => e.id === id);
  assert.ok(ex, id);
  return ex;
};

test("firstN is the N of the definition: the first n after which |f_n(x) − f(x)| < ε", () => {
  // x/n < 0.1 exactly when n > 10x.
  assert.equal(firstN(example("over-n"), 1.5, 0.1), 16);
  assert.equal(firstN(example("over-n"), 0, 0.1), 1);
  // xⁿ < ε exactly when n > ln ε / ln x.
  assert.equal(firstN(example("power"), 0.8, 0.1), Math.floor(Math.log(0.1) / Math.log(0.8)) + 1);
  assert.equal(firstN(example("power"), 1, 0.1), 1);
});

test("N grows as x nears the points where the convergence is slow", () => {
  const power = example("power");
  assert.ok(firstN(power, 0.99, 0.05)! > firstN(power, 0.9, 0.05)!);
  const bump = example("bump");
  assert.ok(firstN(bump, 0.01, 0.05)! > firstN(bump, 0.5, 0.05)!);
});

test("the sequences that don't converge to f have no N at some x", () => {
  assert.equal(firstN(example("power-zero"), 1, 0.1), null);
  assert.equal(firstN(example("power-zero"), 0.5, 0.1), 4);
  assert.equal(firstN(example("sin"), 1, 0.1), null);
  for (const ex of EXAMPLES.filter(e => !e.yes)) assert.equal(firstN(ex, ex.at, 0.1), null, ex.id);
});

test("every converging example has an N at every x of a grid, for ε from 0.02", () => {
  for (const ex of EXAMPLES.filter(e => e.yes)) {
    for (let k = 0; k <= 20; k++) {
      const x = ex.x[0] + ((ex.x[1] - ex.x[0]) * k) / 20;
      assert.notEqual(firstN(ex, Math.round(x * 100) / 100, 0.02), null, `${ex.id} at ${x}`);
    }
  }
});
