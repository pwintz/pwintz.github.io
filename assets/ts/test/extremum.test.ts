import assert from "node:assert/strict";
import { test } from "node:test";
import { extremumKind, verdictText } from "../src/figures/extremum";
import { CRITICAL, f } from "../src/figures/local_extremum";

test("extremumKind names the extrema of x⁴ − 4x² + x, and nothing else", () => {
  assert.equal(extremumKind(CRITICAL[0]), "global-min");
  assert.equal(extremumKind(CRITICAL[1]), "local-max");
  assert.equal(extremumKind(CRITICAL[2]), "local-min");
  assert.equal(extremumKind(-0.8), "none");
  assert.equal(extremumKind(CRITICAL[2] + 0.01), "none");
  // The global minimum is the smallest of the three critical values; the local minimum is larger.
  assert.ok(f(CRITICAL[0]) < f(CRITICAL[2]) && f(CRITICAL[2]) < f(CRITICAL[1]));
});

test("verdictText says which kind of extremum f(c) is", () => {
  assert.match(verdictText("global-min"), /global minimum/);
  assert.match(verdictText("local-min"), /local minimum.*isn't the global minimum/);
  assert.match(verdictText("local-max"), /local maximum/);
  assert.match(verdictText("none"), /isn't an extremum/);
});
