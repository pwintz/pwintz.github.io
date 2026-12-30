import { test } from "node:test";
import assert from "node:assert/strict";
import { FUNCTIONS, Kind, PROPERTIES, Property, STEP, hasProperty, startingPoints } from "../src/figures/monotonicity";

const properties = Object.keys(PROPERTIES) as Property[], kinds = Object.keys(FUNCTIONS) as Kind[];

test("each function has its own property, and a strict one also the property that is not strict", () => {
  const has = (k: Kind) => properties.filter(p => hasProperty(FUNCTIONS[k], p)).sort();
  assert.deepEqual(has("nondecreasing"), ["nondecreasing"]);
  assert.deepEqual(has("strictly increasing"), ["nondecreasing", "strictly increasing"]);
  assert.deepEqual(has("nonincreasing"), ["nonincreasing"]);
  assert.deepEqual(has("strictly decreasing"), ["nonincreasing", "strictly decreasing"]);
  assert.deepEqual(has("not monotonic"), []);
});

test("the points start in order, in view, where the comparison agrees with the conclusion", () => {
  for (const k of kinds) for (const p of properties) {
    const f = FUNCTIONS[k], [a, b] = startingPoints(f, p);
    assert.ok(a < b);
    for (const y of [f(a), f(b)]) assert.ok(y > -2 && y < 2.5);
    assert.equal(PROPERTIES[p].holds(f(a), f(b)), hasProperty(f, p), `${k}, ${p}`);
  }
});

test("values one step apart that differ also differ when rounded to two decimals", () => {
  for (const k of kinds) for (let i = -30; i < 30; i++) {
    const y = FUNCTIONS[k](i * STEP), z = FUNCTIONS[k]((i + 1) * STEP);
    if (Math.abs(y - z) > 1e-9) assert.notEqual(y.toFixed(2), z.toFixed(2), `${k} at ${i * STEP}`);
  }
});
