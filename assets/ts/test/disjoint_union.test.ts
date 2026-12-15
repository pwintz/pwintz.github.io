import { test } from "node:test";
import assert from "node:assert/strict";
import { disjointUnion, elementTex, listTex, pairTex, stackHeights } from "../src/figures/disjoint_union";

test("the disjoint union tags each element of A and each element of B, so a shared element appears twice", () => {
  assert.deepEqual(disjointUnion(["a", "b"], ["b", "c"]), [
    { tag: "1", value: "a" }, { tag: "1", value: "b" }, { tag: "2", value: "b" }, { tag: "2", value: "c" },
  ]);
  assert.deepEqual(disjointUnion([], ["x"], ["L", "R"]), [{ tag: "R", value: "x" }]);
});

test("elements, pairs, and sets are written in TeX", () => {
  assert.equal(elementTex("a"), "a");
  assert.equal(elementTex("12"), "12");
  assert.equal(elementTex("apple"), "\\text{apple}");
  assert.equal(pairTex("1", "a"), "(1, a)");
  assert.equal(listTex([]), "\\varnothing");
  assert.equal(listTex(["a", "b"]), "\\setdef{a, b}");
});

test("tagged pairs are stacked around the disk's center, within the disk", () => {
  assert.deepEqual(stackHeights(1, 1.35), [0]);
  assert.deepEqual(stackHeights(3, 1.35), [0.5, 0, -0.5]);
  const many = stackHeights(8, 1.35);
  assert.ok(Math.abs(many[0] - many[7]) <= 1.4 * 1.35 + 1e-9);
});
