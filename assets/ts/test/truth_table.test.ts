// The truth-table figure: parsing typed formulas, writing them in TeX, and the rows and sentences of the table.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Formula, assignments, checkSentence, evaluate, formulaTex, parseFormula, parts, rowOf, rowWords, variables,
} from "../src/figures/truth_table";

const parse = (text: string) => {
  const f = parseFormula(text);
  assert.ok(!("error" in f), `"${text}" should parse`);
  return f as Formula;
};
const tex = (text: string) => formulaTex(parse(text));
const error = (text: string) => {
  const f = parseFormula(text);
  assert.ok("error" in f, `"${text}" should not parse`);
  return f.error;
};

test("formulas typed in symbols, words, ASCII, or TeX", () => {
  for (const text of ["p ∧ ¬q", "p and not q", "p & ~q", "p && !q", "p /\\ ~q", "p \\land \\neg q", "P AND NOT q".replace("P", "p")]) {
    assert.equal(tex(text), "p \\land \\neg q", text);
  }
  assert.equal(tex("p -> q"), "p \\Longrightarrow q");
  assert.equal(tex("p => q <=> ~p | q"), "(p \\Longrightarrow q) \\Longleftrightarrow (\\neg p \\lor q)");
  assert.equal(tex("true or ⊥"), "\\top \\lor \\bot");
});

test("precedence, grouping, and parentheses", () => {
  // ¬ binds tightest, then ∧, ∨, ⟹, ⟺.
  assert.equal(tex("p ∨ q ∧ r"), "p \\lor (q \\land r)");
  assert.equal(tex("(p ∨ q) ∧ r"), "(p \\lor q) \\land r");
  assert.equal(tex("¬(p ∧ q)"), "\\neg (p \\land q)");
  assert.equal(tex("¬¬p"), "\\neg \\neg p");
  assert.equal(tex("p ∧ q ∧ r"), "p \\land q \\land r");
  // ⟹ groups to the right, and gets parentheses inside another ⟹.
  assert.equal(tex("p -> q -> r"), "p \\Longrightarrow (q \\Longrightarrow r)");
  assert.equal(tex("(p -> q) -> r"), "(p \\Longrightarrow q) \\Longrightarrow r");
  assert.equal(evaluate(parse("p -> q -> r"), { p: true, q: false, r: false }), true);
  assert.equal(evaluate(parse("(p -> q) -> r"), { p: false, q: false, r: false }), false);
});

test("what is wrong with a formula", () => {
  assert.match(error(""), /Type a formula/);
  assert.match(error("p ∧"), /after “∧”, not the end/);
  assert.match(error("p q"), /connective such as ∧ should come before “q”/);
  assert.match(error("(p ∧ q"), /no matching “\)”/);
  assert.match(error("p ∧ q)"), /no matching “\(”/);
  assert.match(error("pq"), /single letter/);
  assert.match(error("p # q"), /doesn't know “#”/);
  assert.match(error("∧ p"), /can't start with “∧”/);
});

test("letters, parts, and rows", () => {
  const f = parse("(q ∧ p) ∨ ¬q");
  assert.deepEqual(variables(f), ["p", "q"]);
  assert.deepEqual(parts(f).map(formulaTex), ["q \\land p", "\\neg q", "(q \\land p) \\lor \\neg q"]);
  // A part that appears twice gets one column.
  assert.deepEqual(parts(parse("¬p ∧ ¬p")).map(formulaTex), ["\\neg p", "\\neg p \\land \\neg p"]);
  assert.deepEqual(assignments(["p", "q"]), [
    { p: true, q: true }, { p: true, q: false }, { p: false, q: true }, { p: false, q: false },
  ]);
  assert.equal(assignments(["p", "q", "r"]).length, 8);
  // The truth table of p ∧ ¬q, as in the examples.
  assert.deepEqual(assignments(["p", "q"]).map(v => evaluate(parse("p ∧ ¬q"), v)), [false, true, false, false]);
  assert.deepEqual(assignments(["p", "q"]).map(v => evaluate(parse("p <-> q"), v)), [true, false, false, true]);
  assert.equal(rowWords(["p", "q", "r"], { p: true, q: false, r: true }), "<i>p</i> is true, <i>q</i> is false, and <i>r</i> is true");
});

test("sentences about tautologies and satisfiable formulas", () => {
  const rows = assignments(["p", "q"]);
  const results = rows.map(v => evaluate(parse("p ∧ ¬q"), v));
  assert.deepEqual(checkSentence("satisfiable", results, rows, ["p", "q"], "φ"), {
    html: "The row where <i>p</i> is true and <i>q</i> is false gives true, so φ is satisfiable.", row: 1,
  });
  assert.deepEqual(checkSentence("tautology", results, rows, ["p", "q"], "φ"), {
    html: "The row where <i>p</i> is true and <i>q</i> is true gives false, so φ is not a tautology.", row: 0,
  });
  const always = assignments(["p"]).map(v => evaluate(parse("p ∨ ¬p"), v));
  assert.deepEqual(checkSentence("tautology", always, assignments(["p"]), ["p"], "φ"), { html: "Every row gives true, so φ is a tautology.", row: null });
  const never = assignments(["p"]).map(v => evaluate(parse("p ∧ ¬p"), v));
  assert.deepEqual(checkSentence("satisfiable", never, assignments(["p"]), ["p"], "φ"), { html: "Every row gives false, so φ is not satisfiable.", row: null });
});

test("rowOf finds the row of assignments that gives the letters their values", () => {
  for (const vars of [[], ["p"], ["p", "q"], ["p", "q", "r"]]) {
    assignments(vars).forEach((values, row) => assert.equal(rowOf(vars, values), row));
  }
  assert.equal(rowOf(["p", "q"], { p: false, q: true }), 2);
});
