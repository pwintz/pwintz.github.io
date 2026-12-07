import { test } from "node:test";
import assert from "node:assert/strict";
import { formatFraction } from "../src/matrix/fraction";
import {
  BranchSpec, allFractions, breakSums, branchSymbolTex, findBranch, independence, leafProbability, matchingLeaves, parseProbability, plainText,
  probabilityTex, queryLines, queryText, treeLeaves, unbalancedNodes,
} from "../src/figures/probability_tree";

// A test for a disease: A is having the disease, and B is testing positive.
const DISEASE: BranchSpec[] = [
  { event: "A", p: 0.3, children: [{ event: "B", p: 0.9 }, { event: "B^c", p: 0.1 }] },
  { event: "A^c", p: 0.7, children: [{ event: "B", p: 0.2 }, { event: "B^c", p: 0.8 }] },
];

// Two draws without replacement from a bag with 2 red and 3 blue marbles.
const MARBLES: BranchSpec[] = [
  { event: "R_1", p: "2/5", children: [{ event: "R_2", p: "1/4" }, { event: "B_2", p: "3/4" }] },
  { event: "B_1", p: "3/5", children: [{ event: "R_2", p: "2/4" }, { event: "B_2", p: "2/4" }] },
];

test("parseProbability reads decimals and fractions exactly, and rejects numbers outside [0, 1]", () => {
  assert.equal(formatFraction(parseProbability(0.3)), "3/10");
  assert.equal(formatFraction(parseProbability("2/4")), "1/2");
  assert.throws(() => parseProbability(1.5), /between 0 and 1/);
  assert.throws(() => parseProbability("-1/2"), /between 0 and 1/);
  assert.throws(() => parseProbability("half"), /not a number/);
});

test("treeLeaves lists the paths from the root, top to bottom", () => {
  const leaves = treeLeaves(DISEASE);
  assert.deepEqual(leaves.map(l => l.events), [["A", "B"], ["A", "B^c"], ["A^c", "B"], ["A^c", "B^c"]]);
  assert.deepEqual(leaves.map(l => formatFraction(leafProbability(l))), ["27/100", "3/100", "7/50", "14/25"]);
});

test("treeLeaves handles paths of different lengths", () => {
  const leaves = treeLeaves([{ event: "H", p: "1/2" }, { event: "T", p: "1/2", children: [{ event: "H", p: "1/2" }, { event: "T", p: "1/2" }] }]);
  assert.deepEqual(leaves.map(l => l.events), [["H"], ["T", "H"], ["T", "T"]]);
});

test("unbalancedNodes finds the branches that don't add up to 1", () => {
  assert.deepEqual(unbalancedNodes(DISEASE), []);
  assert.deepEqual(unbalancedNodes(MARBLES), []);
  const bad: BranchSpec[] = [{ event: "A", p: 0.5, children: [{ event: "B", p: 0.5 }, { event: "B^c", p: 0.4 }] }, { event: "A^c", p: 0.4 }];
  assert.deepEqual(unbalancedNodes(bad), [[], ["A"]]);
});

test("matchingLeaves finds the leaves whose paths contain every event", () => {
  const leaves = treeLeaves(DISEASE);
  assert.deepEqual(matchingLeaves(leaves, ["B"]), [0, 2]);
  assert.deepEqual(matchingLeaves(leaves, ["A", "B"]), [0]);
  assert.deepEqual(matchingLeaves(leaves, ["A", "A^c"]), []);
});

test("allFractions is true only when every probability is written as a fraction", () => {
  assert.equal(allFractions(treeLeaves(MARBLES)), true);
  assert.equal(allFractions(treeLeaves(DISEASE)), false);
});

test("probabilityTex writes terminating decimals exactly and rounds the others", () => {
  assert.deepEqual(probabilityTex(parseProbability(0.27), false), { tex: "0.27", exact: true });
  assert.deepEqual(probabilityTex(parseProbability("1/8"), false), { tex: "0.125", exact: true });
  assert.deepEqual(probabilityTex(parseProbability("1"), false), { tex: "1", exact: true });
  assert.deepEqual(probabilityTex(parseProbability("2/3"), false), { tex: "0.6667", exact: false });
  assert.deepEqual(probabilityTex(parseProbability("2/4"), true), { tex: "1/2", exact: true });
});

test("branchSymbolTex writes each branch's probability, given the path before it", () => {
  assert.equal(branchSymbolTex(["A"], 0), "P(A)");
  assert.equal(branchSymbolTex(["A", "B"], 1), "P(B \\mid A)");
  assert.equal(branchSymbolTex(["A", "B", "C"], 2), "P(C \\mid A \\cap B)");
});

test("queryLines writes the multiplication rule for one leaf", () => {
  assert.deepEqual(queryLines(treeLeaves(DISEASE), { find: ["A", "B"] }, false), [
    "P(A \\cap B)",
    "= P(A) \\, P(B \\mid A)",
    "= (0.3)(0.9) = 0.27",
  ]);
});

test("queryLines writes the law of total probability for an event made of several leaves", () => {
  assert.deepEqual(queryLines(treeLeaves(DISEASE), { find: ["B"] }, false), [
    "P(B) = P(A \\cap B) + P(A^c \\cap B)",
    "= P(A) \\, P(B \\mid A) + P(A^c) \\, P(B \\mid A^c)",
    "= (0.3)(0.9) + (0.7)(0.2)",
    "= 0.27 + 0.14 = 0.41",
  ]);
});

test("queryLines keeps fractions when every probability is a fraction", () => {
  const leaves = treeLeaves(MARBLES);
  assert.deepEqual(queryLines(leaves, { find: ["R_2"] }, allFractions(leaves)), [
    "P(R_2) = P(R_1 \\cap R_2) + P(B_1 \\cap R_2)",
    "= P(R_1) \\, P(R_2 \\mid R_1) + P(B_1) \\, P(R_2 \\mid B_1)",
    "= (2/5)(1/4) + (3/5)(1/2)",
    "= 1/10 + 3/10 = 2/5",
  ]);
});

test("queryLines writes a conditional probability as a quotient (Bayes' rule)", () => {
  assert.deepEqual(queryLines(treeLeaves(DISEASE), { find: ["A"], given: ["B"] }, false), [
    "P(B) = 0.27 + 0.14 = 0.41",
    "P(A \\cap B) = 0.27",
    "P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}",
    "= \\dfrac{0.27}{0.41} \\approx 0.6585",
  ]);
});

test("queryLines says when the condition has probability 0", () => {
  const leaves = treeLeaves([{ event: "A", p: 1 }, { event: "A^c", p: 0 }]);
  const lines = queryLines(leaves, { find: ["A"], given: ["A^c"] }, false);
  assert.match(lines[lines.length - 1], /undefined/);
});

test("plainText and queryText write menu text from TeX", () => {
  assert.equal(plainText("A^c \\cap B"), "Aᶜ ∩ B");
  assert.equal(plainText("R_1 \\cap B_{12}"), "R₁ ∩ B₁₂");
  assert.equal(queryText({ find: ["A"], given: ["B"] }), "P(A | B)");
  assert.equal(queryText({ find: ["A", "B"] }), "P(A ∩ B)");
  assert.equal(queryText({ find: ["B"], label: "Testing positive" }), "Testing positive");
});

test("queryLines paints each leaf's numbers, to tie them to the leaf's path in the figure", () => {
  const paint = (leaf: number, tex: string) => `[${leaf}:${tex}]`;
  assert.deepEqual(queryLines(treeLeaves(DISEASE), { find: ["B"] }, false, paint).slice(2), [
    "= [0:(0.3)(0.9)] + [2:(0.7)(0.2)]",
    "= [0:0.27] + [2:0.14] = 0.41",
  ]);
  assert.deepEqual(queryLines(treeLeaves(DISEASE), { find: ["A"], given: ["B"] }, false, paint).slice(0, 2), [
    "P(B) = [0:0.27] + [2:0.14] = 0.41",
    "P(A \\cap B) = [0:0.27]",
  ]);
});

test("breakSums puts each term of a sum after the first on its own line", () => {
  assert.deepEqual(breakSums(["P(B)", "= 0.27 + 0.14 = 0.41"]), ["P(B)", "= 0.27", "\\quad {} + 0.14 = 0.41"]);
});

test("findBranch finds a branch by the events on its path, with its siblings", () => {
  const found = findBranch(DISEASE, ["A^c", "B"]);
  assert.equal(found?.branch.p, 0.2);
  assert.deepEqual(found?.siblings.map(b => b.event), ["B^c"]);
  assert.equal(findBranch(DISEASE, ["A", "C"]), null);
});

test("independence compares P(B | A) with P(B | A^c)", () => {
  const dependent = independence(treeLeaves(DISEASE), "A", "B");
  assert.equal(dependent.independent, false);
  assert.equal(formatFraction(dependent.givenA!), "9/10");
  assert.equal(formatFraction(dependent.givenNotA!), "1/5");
  const same: BranchSpec[] = [
    { event: "A", p: 0.3, children: [{ event: "B", p: 0.6 }, { event: "B^c", p: 0.4 }] },
    { event: "A^c", p: 0.7, children: [{ event: "B", p: 0.6 }, { event: "B^c", p: 0.4 }] },
  ];
  assert.equal(independence(treeLeaves(same), "A", "B").independent, true);
});
