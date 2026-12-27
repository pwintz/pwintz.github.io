import { test } from "node:test";
import assert from "node:assert/strict";
import { definitionTex, diskSubset, disksDisjoint, inDisk, inResult, membershipTex, regionOf, runsOn, setTex, spotsInRegions, spreadSpots, sentenceList } from "../src/figures/venn";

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

test("sets of numbers are written in increasing order, and the empty set as the empty-set symbol", () => {
  assert.equal(setTex([5, 1, 3]), "\\setdef{1, 3, 5}");
  assert.equal(setTex([]), "\\varnothing");
  // Words keep their order, as text.
  assert.equal(setTex(["orange", "apple"]), "\\setdef{\\text{orange}, \\text{apple}}");
  assert.equal(setTex([3, 2], v => (v === 2 ? "#0072B2" : undefined)), "\\setdef{{\\color[RGB]{0,114,178}{2}}, 3}");
});

test("the numbers are spread over the regions in turn, inside the rectangle and apart", () => {
  const a = { x: -0.7, y: 0, r: 1.15 }, b = { x: 0.7, y: 0, r: 1.15 };
  const spots = spreadSpots(8, a, b, 2.4, 2);
  assert.equal(spots.length, 8);
  const region = (q: [number, number]) => (inDisk(a, q) ? (inDisk(b, q) ? 1 : 0) : inDisk(b, q) ? 2 : 3);
  assert.deepEqual(spots.map(region), [0, 1, 2, 3, 0, 1, 2, 3]);
  for (const [x, y] of spots) assert.ok(Math.abs(x) <= 2.15 && Math.abs(y) <= 1.75);
  for (let i = 0; i < spots.length; i++) {
    for (let j = 0; j < i; j++) {
      const d = Math.hypot(spots[i][0] - spots[j][0], spots[i][1] - spots[j][1]);
      assert.ok(d >= 0.5, `spots ${i} and ${j} are ${d} apart`);
    }
  }
  // Disjoint disks have no region "in both", so it is skipped.
  const apart = spreadSpots(4, { x: -1.2, y: 0, r: 0.9 }, { x: 1.2, y: 0, r: 0.9 }, 2.4, 2);
  const inBoth = apart.filter(q => inDisk({ x: -1.2, y: 0, r: 0.9 }, q) && inDisk({ x: 1.2, y: 0, r: 0.9 }, q));
  assert.equal(inBoth.length, 0);
});

test("numbers of given sets go in their regions", () => {
  const a = { x: -0.7, y: 0, r: 1.15 }, b = { x: 0.7, y: 0, r: 1.15 };
  const regions = [0, 1, 1, 2, 3];
  const spots = spotsInRegions(regions, a, b, 2.4, 2);
  assert.deepEqual(spots.map(q => regionOf(a, b, q)), regions);
  // B inside A: nothing is in B only, so a number there goes in the next region, outside both.
  const inner = { x: 0.3, y: 0, r: 0.6 }, outer = { x: -0.3, y: 0, r: 1.4 };
  assert.deepEqual(spotsInRegions([2], outer, inner, 2.4, 2).map(q => regionOf(outer, inner, q)), [3]);
});

test("a list in a sentence", () => {
  assert.equal(sentenceList(["1"]), "1");
  assert.equal(sentenceList(["1", "2"]), "1 and 2");
  assert.equal(sentenceList(["1", "2", "3"]), "1, 2, and 3");
});
