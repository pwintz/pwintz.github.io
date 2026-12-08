import { test } from "node:test";
import assert from "node:assert/strict";
import { definitionTex, diskSubset, disksDisjoint, inResult, membershipTex, runsOn } from "../src/figures/venn";

const names = { x: "X", a: "A", b: "B" };

test("membership in each operation's result follows from membership in A and B", () => {
  const cases: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
  const table = (show: Parameters<typeof inResult>[0]) => cases.map(([a, b]) => inResult(show, a, b));
  assert.deepEqual(table("union"), [true, true, true, false]);
  assert.deepEqual(table("intersection"), [true, false, false, false]);
  assert.deepEqual(table("difference"), [false, true, false, false]);
  assert.deepEqual(table("symmetric-difference"), [false, true, true, false]);
  assert.deepEqual(table("complement"), [false, false, true, true]);
});

test("disks are subsets or disjoint exactly when they fit inside or are apart", () => {
  assert.ok(diskSubset({ x: 0, y: 0, r: 1 }, { x: 0.5, y: 0, r: 1.5 }));
  assert.ok(!diskSubset({ x: 0, y: 0, r: 1 }, { x: 0.6, y: 0, r: 1.5 }));
  assert.ok(disksDisjoint({ x: 0, y: 0, r: 1 }, { x: 2.1, y: 0, r: 1 }));
  // Disks that touch share a point.
  assert.ok(!disksDisjoint({ x: 0, y: 0, r: 1 }, { x: 2, y: 0, r: 1 }));
});

test("the definitions and memberships are written in set-builder notation", () => {
  assert.equal(definitionTex("union", names), "A \\cup B = \\setdef{x \\suchthat x \\in A \\text{ or } x \\in B}");
  assert.equal(definitionTex("complement", names), "A^{c} = X \\setdiff A = \\setdef{x \\in X \\suchthat x \\notin A}");
  assert.equal(membershipTex("difference", true, false, names), "x \\in A \\text{ and } x \\notin B");
  assert.equal(membershipTex("complement", false, true, names), "x \\notin A");
});

test("runs of a closed curve where a condition holds, including one that wraps around", () => {
  assert.deepEqual(runsOn(8, () => true), [[0, 8]]);
  assert.deepEqual(runsOn(8, () => false), []);
  assert.deepEqual(runsOn(8, i => i >= 2 && i <= 4), [[2, 4]]);
  assert.deepEqual(runsOn(8, i => i >= 6 || i <= 1), [[6, 9]]);
});
