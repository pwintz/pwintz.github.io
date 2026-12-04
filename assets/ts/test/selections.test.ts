import { test } from "node:test";
import assert from "node:assert/strict";
import { binomial, choiceWords, countWords, ordinal, permutationRowLayout, combinations, countPermutations, factorial, gridLayout, kChoices, permutations, sameItems } from "../src/figures/selections";

test("the permutations and combinations of k of n objects, in dictionary order", () => {
  assert.deepEqual(permutations(["A", "B", "C"], 2), [["A", "B"], ["A", "C"], ["B", "A"], ["B", "C"], ["C", "A"], ["C", "B"]]);
  assert.deepEqual(combinations(["A", "B", "C"], 2), [["A", "B"], ["A", "C"], ["B", "C"]]);
  assert.deepEqual(combinations(["A", "B"], 0), [[]]);
  assert.equal(permutations(["A", "B", "C", "D", "E"], 3).length, 60);
  assert.equal(combinations(["A", "B", "C", "D", "E"], 3).length, 10);
});

test("the counts match the lists, and P(n, k) = (n choose k) k!", () => {
  assert.equal(factorial(0), 1);
  assert.equal(factorial(4), 24);
  assert.equal(countPermutations(10, 2), 90);
  assert.equal(binomial(10, 2), 45);
  assert.equal(binomial(49, 6), 13983816);
  assert.equal(binomial(3, 4), 0);
  for (let n = 1; n <= 5; n++) {
    for (let k = 1; k <= n; k++) {
      const items = ["A", "B", "C", "D", "E"].slice(0, n);
      assert.equal(permutations(items, k).length, countPermutations(n, k));
      assert.equal(combinations(items, k).length, binomial(n, k));
      assert.equal(countPermutations(n, k), binomial(n, k) * factorial(k));
    }
  }
});

test("only choices of k with few enough permutations are offered", () => {
  assert.deepEqual(kChoices(3), [1, 2, 3]);
  assert.deepEqual(kChoices(4), [1, 2, 3, 4]);
  assert.deepEqual(kChoices(5), [1, 2]);
});

test("with only combinations, every k from 1 to n is offered for n up to 5", () => {
  assert.deepEqual(kChoices(5, true), [1, 2, 3, 4, 5]);
  assert.deepEqual(kChoices(3, true), [1, 2, 3]);
});

test("same items in any order", () => {
  assert.ok(sameItems(["A", "B"], ["B", "A"]));
  assert.ok(!sameItems(["A", "B"], ["A", "C"]));
  assert.ok(!sameItems(["A"], ["A", "B"]));
});

test("the grid of cells that fills a region at the largest scale", () => {
  // Six square cells in a wide region go in one row; in a tall region, in one column.
  assert.deepEqual(gridLayout(6, 1, 1, 0, 0, 600, 100), { cols: 6, rows: 1, scale: 100 });
  assert.deepEqual(gridLayout(6, 1, 1, 0, 0, 100, 600), { cols: 1, rows: 6, scale: 100 });
  // In a square region, a 3 × 2 grid.
  const g = gridLayout(6, 1, 1, 0, 0, 300, 300);
  assert.equal(g.cols * g.rows >= 6, true);
  assert.equal(g.scale, 100);
});

test("a count and its noun", () => {
  assert.equal(countWords(1, "permutation"), "1 permutation");
  assert.equal(countWords(6, "combination"), "6 combinations");
});

test("ordinals and the choices for each position", () => {
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22].map(ordinal), ["1st", "2nd", "3rd", "4th", "11th", "12th", "13th", "21st", "22nd"]);
  assert.deepEqual(choiceWords(4, 3), ["4 choices for the 1st object", "3 for the 2nd", "2 for the 3rd"]);
  assert.deepEqual(choiceWords(1, 1), ["1 choice for the 1st object"]);
});

test("permutations in rows by first object", () => {
  // P(3, 2): 3 rows of 2 lists, no extra gaps.
  const two = permutationRowLayout(3, 2, 2, 0.5, 1);
  assert.equal(two.rows, 3);
  assert.deepEqual(two.at.slice(0, 3), [{ row: 0, x: 0 }, { row: 0, x: 2.5 }, { row: 1, x: 0 }]);
  assert.equal(two.rowW, 4.5);
  // P(4, 3): 4 rows of 6 lists, in 3 groups of 2 by second object.
  const three = permutationRowLayout(4, 3, 3, 0.5, 1);
  assert.equal(three.at.length, 24);
  assert.deepEqual(three.at.slice(0, 3).map(a => a.x), [0, 3.5, 8]);
  // The lists in a row share their first object.
  const perms = permutations(["A", "B", "C", "D"], 3);
  perms.forEach((q, i) => assert.equal(q[0], ["A", "B", "C", "D"][three.at[i].row]));
});
