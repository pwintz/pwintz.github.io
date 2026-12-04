import { test } from "node:test";
import assert from "node:assert/strict";
import { domainTex, fitOutputs, repeatNote, setRing } from "../src/figures/k_selection";

test("tokens on the ring of S are 1 apart", () => {
  assert.equal(setRing(1), 0);
  assert.ok(Math.abs(setRing(2) - 0.5) < 1e-12);
  for (const n of [3, 4, 5]) {
    const r = setRing(n);
    assert.ok(Math.abs(2 * r * Math.sin(Math.PI / n) - 1) < 1e-12);
  }
});

test("outputs fit a new set or a new k, preferring unused objects", () => {
  const set = ["A", "B", "C", "D"];
  assert.deepEqual(fitOutputs([], 2, set), ["A", "B"]);
  assert.deepEqual(fitOutputs(["B", "D"], 3, set), ["B", "D", "A"]);
  assert.deepEqual(fitOutputs(["B", "D", "A"], 2, set), ["B", "D"]);
  // An output outside a smaller set is replaced by an unused object.
  assert.deepEqual(fitOutputs(["D", "A"], 2, ["A", "B", "C"]), ["B", "A"]);
  // A repeated output is replaced too.
  assert.deepEqual(fitOutputs(["A", "A"], 2, set), ["A", "B"]);
});

test("the domain {1, …, k} is written out for k < 5", () => {
  assert.equal(domainTex(1), "\\setdef{1}");
  assert.equal(domainTex(3), "\\setdef{1, 2, 3}");
  assert.equal(domainTex(4, t => `[${t}]`), "\\setdef{1, 2, 3, [4]}");
  assert.equal(domainTex(5), "\\setdef{1, \\dots, 5}");
});

test("a list that repeats elements gets a note naming each repeated element once", () => {
  assert.equal(repeatNote(2, 4, ["B", "D"]), null);
  assert.deepEqual(repeatNote(4, 4, ["A", "C", "A", "C"]), { heading: "Not a permutation", lines: ["A is repeated", "C is repeated"] });
  assert.deepEqual(repeatNote(3, 4, ["B", "B", "B"]), { heading: "Not a 3-permutation", lines: ["B is repeated"] });
});
