// The operation-table figure: operations modulo n, their properties, and the sentences that check them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cellCalculation, checkSentence, elementsOf, factsOf, operate, setTex } from "../src/figures/operation_table";

const plain = (t: string) => `$${t}$`;

test("operations modulo n", () => {
  assert.equal(operate("add", 3, 4, 5), 2);
  assert.equal(operate("subtract", 1, 3, 5), 3);
  assert.equal(operate("multiply", 2, 3, 6), 0);
  assert.deepEqual(elementsOf(4, "all"), [0, 1, 2, 3]);
  assert.deepEqual(elementsOf(4, "nonzero"), [1, 2, 3]);
  assert.equal(setTex([0, 1, 2]), "\\{0, 1, 2\\}");
  assert.equal(setTex(elementsOf(12, "all")), "\\{0, 1, \\dots, 11\\}");
});

test("the properties of operations modulo n", () => {
  const add5 = factsOf("add", 5, elementsOf(5, "all"));
  assert.equal(add5.outside, null);
  assert.equal(add5.notAssociative, null);
  assert.equal(add5.notCommutative, null);
  assert.equal(add5.identity, 0);
  assert.deepEqual([...add5.inverses], [[0, 0], [1, 4], [2, 3], [3, 2], [4, 1]]);
  const sub4 = factsOf("subtract", 4, elementsOf(4, "all"));
  assert.ok(sub4.notAssociative);
  assert.ok(sub4.notCommutative);
  assert.equal(sub4.identity, null, "0 is only a right identity for subtraction");
  const mul6 = factsOf("multiply", 6, elementsOf(6, "all"));
  assert.equal(mul6.identity, 1);
  assert.equal(mul6.inverses.get(2), null);
  assert.equal(mul6.inverses.get(5), 5);
  // The nonzero numbers modulo 6 are not closed under multiplication; modulo 5 they are, and form a group.
  assert.deepEqual(factsOf("multiply", 6, elementsOf(6, "nonzero")).outside, [2, 3]);
  const mul5 = factsOf("multiply", 5, elementsOf(5, "nonzero"));
  assert.equal(mul5.outside, null);
  assert.ok([...mul5.inverses.values()].every(v => v !== null));
});

test("the sentences that check the properties", () => {
  const els = elementsOf(5, "all");
  const add5 = factsOf("add", 5, els);
  assert.match(checkSentence("associative", "add", 5, els, add5, plain), /each of the 125 choices/);
  assert.match(checkSentence("identity", "add", 5, els, add5, plain), /so \$0\$ is an identity element/);
  assert.match(checkSentence("inverses", "add", 5, els, add5, plain), /\$1 \+ 4 = 0\$/);
  assert.equal(checkSentence("group", "add", 5, els, add5, plain), "So $\\{0, 1, 2, 3, 4\\}$ with addition modulo $5$ is a group.");
  const els4 = elementsOf(4, "all");
  const sub4 = factsOf("subtract", 4, els4);
  assert.equal(checkSentence("commutative", "subtract", 4, els4, sub4, plain), "$0 - 1 = 3$, but $1 - 0 = 1$, so $-$ is not commutative.");
  assert.equal(checkSentence("associative", "subtract", 4, els4, sub4, plain), "$(0 - 0) - 1 = 0 - 1 = 3$, but $0 - (0 - 1) = 0 - 3 = 1$, so $-$ is not associative.");
  const els6 = elementsOf(6, "all");
  const mul6 = factsOf("multiply", 6, els6);
  assert.equal(checkSentence("inverses", "multiply", 6, els6, mul6, plain), "The row of $0$ has no $1$ in it, so $0$ has no inverse.");
  assert.match(checkSentence("group", "multiply", 6, els6, mul6, plain), /not a group, because some element has no inverse/);
  const nz6 = elementsOf(6, "nonzero");
  assert.equal(checkSentence("closed", "multiply", 6, nz6, factsOf("multiply", 6, nz6), plain), "The entry $2 \\cdot 3 = 0$ is not in $\\{1, 2, 3, 4, 5\\}$, so $\\cdot$ is not a binary operation on $\\{1, 2, 3, 4, 5\\}$.");
});

test("cellCalculation: the hover text of a cell, reduced modulo n only when needed", () => {
  assert.equal(cellCalculation("multiply", 3, 4, 6), "3 · 4 = 12 mod 6 = 0");
  assert.equal(cellCalculation("multiply", 2, 2, 6), "2 · 2 = 4");
  assert.equal(cellCalculation("add", 3, 4, 5), "3 + 4 = 7 mod 5 = 2");
  assert.equal(cellCalculation("subtract", 2, 4, 6), "2 − 4 = −2 mod 6 = 4");
});
