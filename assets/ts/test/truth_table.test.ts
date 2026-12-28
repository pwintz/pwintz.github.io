// The truth-table figure: parsing typed formulas, writing them in TeX, and the rows and sentences of the table.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Formula, assignments, checkSentence, connectiveFormula, connectiveSpans, derivation, equivalenceSentence, evaluate, fontPieces, formulaChoices, formulaTex, inSentence, nextSymbols, parseFormula, rowAfterKey, rowOf, variables, wholeDeletion,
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

test("connectives typed as TeX commands or words, also mixed", () => {
  for (const text of ["p \\wedge q", "p\\land q", "p and q", "p AND q"]) assert.deepEqual(parse(text), parse("p ∧ q"), text);
  for (const text of ["p \\vee q", "p \\lor q", "p or q"]) assert.deepEqual(parse(text), parse("p ∨ q"), text);
  assert.deepEqual(parse("not p if and only if (q \\wedge r)"), parse("¬p ⟺ (q ∧ r)"));
  for (const text of ["if p then q", "If p, then q", "(if p then q) and r", "p then q"]) {
    assert.equal(error(text), "Use “<i>p</i> implies <i>q</i>” instead of “if <i>p</i>, then <i>q</i>.”", text);
  }
  assert.match(error("p if q"), /<i>q<\/i> implies <i>p<\/i>/);
});

test("fontPieces finds the letters that stand for statements, and keeps the whole text", () => {
  const letters = (text: string) => fontPieces(text).filter(piece => piece.letter).map(piece => piece.text).join("");
  assert.equal(letters("not p and (q \\wedge R)"), "pqR");
  assert.equal(letters("p⟹q"), "pq");
  for (const text of ["", " p  ∧ ¬q ", "p \\wed", "p \\ q", "\\\\p # 2x"]) assert.equal(fontPieces(text).map(piece => piece.text).join(""), text);
});

test("connectiveSpans finds whole connectives", () => {
  const found = (text: string) => connectiveSpans(text).map(([a, b]) => text.slice(a, b));
  assert.deepEqual(found("not p if and only if (q \\wedge r) => s"), ["not", "if and only if", "\\wedge", "=>"]);
  assert.deepEqual(found("p∧¬q <=> r"), ["∧", "¬", "<=>"]);
  assert.deepEqual(found("p andy \\wed q # norm"), []);
});

test("wholeDeletion deletes connectives as a whole", () => {
  // "|" is the cursor, or two are the ends of the selection; the result is the text after the deletion.
  const del = (marked: string, forward = false) => {
    const start = marked.indexOf("|"), end = Math.max(start, marked.lastIndexOf("|") - 1), text = marked.replaceAll("|", "");
    const range = wholeDeletion(text, start, end, forward);
    return range && text.slice(0, range[0]) + "|" + text.slice(range[1]);
  };
  assert.equal(del("p if and only if| q"), "p | q");
  assert.equal(del("p if and only if |q"), "p |q");
  assert.equal(del("p |if and only if q", true), "p | q");
  assert.equal(del("p| if and only if q", true), "p| q");
  assert.equal(del("p if an|d only if q"), "p | q");
  assert.equal(del("p if |and| only if q"), "p | q");
  assert.equal(del("|p an|d q"), "| q");
  assert.equal(del("p \\wedge| q"), "p | q");
  // Letters, and whole connectives in a selection, are left to the browser.
  assert.equal(del("p and q|"), null);
  assert.equal(del("p and q |"), null);
  assert.equal(del("p| and q"), null);
  assert.equal(del("p |and| q"), null);
});

test("messages use words where the figure does", () => {
  const message = (text: string) => (parseFormula(text, true) as { error: string }).error;
  assert.equal(message("p a"), "A connective such as “and” should come before “a”.");
  assert.doesNotMatch(message(""), /[∧¬]/);
});

test("nextSymbols gives the symbols that can come where the cursor is", () => {
  const next = (before: string, after = "") => [...nextSymbols(before, after)].join(" ");
  const binary = "and or implies iff";
  assert.equal(next(""), "not (");
  assert.equal(next("", "p and q"), "not (");
  assert.equal(next("p and q"), binary);
  assert.equal(next("p and "), "not (");
  assert.equal(next("p \\wedge ¬"), "not (");
  assert.equal(next("("), "not (");
  assert.equal(next("(p or q"), `${binary} )`);
  assert.equal(next("(p or q)"), binary);
  // The "(" before the cursor already has its ")" after it.
  assert.equal(next("(p", " or q)"), binary);
  assert.equal(next("p \\wed"), "");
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

test("letters and rows", () => {
  const f = parse("(q ∧ p) ∨ ¬q");
  assert.deepEqual(variables(f), ["p", "q"]);
  assert.deepEqual(assignments(["p", "q"]), [
    { p: true, q: true }, { p: true, q: false }, { p: false, q: true }, { p: false, q: false },
  ]);
  assert.equal(assignments(["p", "q", "r"]).length, 8);
  // The truth table of p ∧ ¬q, as in the examples.
  assert.deepEqual(assignments(["p", "q"]).map(v => evaluate(parse("p ∧ ¬q"), v)), [false, true, false, false]);
  assert.deepEqual(assignments(["p", "q"]).map(v => evaluate(parse("p <-> q"), v)), [true, false, false, true]);
});

test("sentences about tautologies and satisfiable formulas, with the rows that show it", () => {
  const values = (text: string, letters: string[]) => assignments(letters).map(v => evaluate(parse(text), v));
  const andNot = values("p ∧ ¬q", ["p", "q"]);
  assert.deepEqual(checkSentence("satisfiable", andNot, "φ"), { html: "The row marked “satisfied” gives true, so φ is satisfiable.", rows: [1], holds: true });
  assert.deepEqual(checkSentence("tautology", andNot, "φ"), { html: "The rows marked “counterexample” give false, so φ is not a tautology.", rows: [0, 2, 3], holds: false });
  const or = values("p ∨ q", ["p", "q"]);
  assert.deepEqual(checkSentence("satisfiable", or, "φ"), { html: "The rows marked “satisfied” give true, so φ is satisfiable.", rows: [0, 1, 2], holds: true });
  assert.deepEqual(checkSentence("tautology", or, "φ"), { html: "The row marked “counterexample” gives false, so φ is not a tautology.", rows: [3], holds: false });
  assert.deepEqual(checkSentence("tautology", values("p ∨ ¬p", ["p"]), "φ"), { html: "Every row gives true, so φ is a tautology.", rows: [], holds: true });
  assert.deepEqual(checkSentence("satisfiable", values("p ∧ ¬p", ["p"]), "φ"), { html: "Every row gives false, so φ is not satisfiable.", rows: [], holds: false });
  assert.equal(checkSentence("tautology", values("⊤", []), "⊤").html, "⊤ is true, so ⊤ is a tautology.");
  assert.equal(checkSentence("satisfiable", values("⊥", []), "⊥").html, "⊥ is false, so ⊥ is not satisfiable.");
});

test("formulaTex writes the connectives as words", () => {
  assert.equal(formulaTex(parse("p ∧ q"), { words: true }), "p \\text{ and } q");
  assert.equal(formulaTex(parse("¬p ⟺ (q ∨ r)"), { words: true }), "\\text{not }p \\text{ if and only if } (q \\text{ or } r)");
});

test("formulaTex colors the letters and the truth values, but not the connectives", () => {
  const f = parse("p ∧ ¬q"), colors = { p: "#111111", q: "#222222", true: "#333333", false: "#444444" };
  // \color applies to the rest of its group, so each colored part is in braces of its own.
  assert.equal(formulaTex(f, { colors }), "{\\color{#111111} p} \\land \\neg {\\color{#222222} q}");
  const [first] = derivation(f, { p: true, q: false });
  assert.equal(formulaTex(first, { values: true, colors }), "{\\color{#333333} \\text{true}} \\land \\neg {\\color{#444444} \\text{false}}");
});

test("derivation finds the value of a formula one layer of connectives at a time", () => {
  const steps = (text: string, values: Record<string, boolean>) => derivation(parse(text), values).map(g => formulaTex(g, { words: true, values: true }).replace(/\\text\{([^}]*)\}/g, "$1").replace(/ +/g, " "));
  assert.deepEqual(steps("p ∧ ¬q", { p: true, q: false }), ["true and not false", "true and true", "true"]);
  assert.deepEqual(steps("(p ⟹ q) ⟺ (¬q ⟹ ¬p)", { p: true, q: false }), [
    "(true implies false) if and only if (not false implies not true)",
    "false if and only if (true implies false)",
    "false if and only if false",
    "true",
  ]);
  assert.deepEqual(steps("p", { p: false }), ["false"]);
  // The last step is the formula's value, and the number of steps is the same for every row.
  const f = parse("(p ∨ q) ∧ ¬(r ⟹ p)");
  for (const values of assignments(["p", "q", "r"])) {
    const all = derivation(f, values);
    assert.equal(all.length, 4);
    assert.deepEqual(all[3], { kind: "const", value: evaluate(f, values) });
  }
});

test("rowOf finds the row of assignments that gives the letters their values", () => {
  for (const vars of [[], ["p"], ["p", "q"], ["p", "q", "r"]]) {
    assignments(vars).forEach((values, row) => assert.equal(rowOf(vars, values), row));
  }
  assert.equal(rowOf(["p", "q"], { p: false, q: true }), 2);
});

test("rowAfterKey moves up and down, and stops at the first and last rows", () => {
  assert.equal(rowAfterKey(1, "ArrowDown", 4), 2);
  assert.equal(rowAfterKey(3, "ArrowDown", 4), 3);
  assert.equal(rowAfterKey(1, "ArrowUp", 4), 0);
  assert.equal(rowAfterKey(0, "ArrowUp", 4), 0);
  assert.equal(rowAfterKey(2, "Home", 4), 0);
  assert.equal(rowAfterKey(0, "End", 4), 3);
  assert.equal(rowAfterKey(0, "Enter", 4), null);
});

test("equivalenceSentence gives the rows where the two sides of ⟺ differ", () => {
  const name = (g: Formula) => `[${formulaTex(g)}]`;
  const converse = parse("(p ⟹ q) ⟺ (q ⟹ p)");
  assert.deepEqual(equivalenceSentence(converse, assignments(["p", "q"]), name), {
    html: "[p \\Longrightarrow q] and [q \\Longrightarrow p] have different values in the rows marked “values differ”, so they are not equivalent.",
    rows: [1, 2], holds: false,
  });
});

test("equivalenceSentence says when the two sides of ⟺ agree in every row", () => {
  const name = (g: Formula) => `[${formulaTex(g)}]`;
  const contrapositive = parse("(p ⟹ q) ⟺ (¬q ⟹ ¬p)");
  assert.deepEqual(equivalenceSentence(contrapositive, assignments(["p", "q"]), name), {
    html: "[p \\Longrightarrow q] and [\\neg q \\Longrightarrow \\neg p] have the same value in every row, so they are equivalent.",
    rows: [], holds: true,
  });
});

test("in a sentence, only formulas written with words are in quotation marks", () => {
  assert.equal(inSentence(parse("p or q"), "p or q", true), "“p or q”");
  assert.equal(inSentence(parse("p or q"), "p ∨ q", false), "p ∨ q");
  assert.equal(inSentence(parse("p"), "p", true), "p");
});

test("connectiveFormula gives each connective's formula, and not takes one letter", () => {
  assert.deepEqual((["not", "and", "or", "implies", "iff"] as const).map(connectiveFormula), ["¬p", "p ∧ q", "p ∨ q", "p ⟹ q", "p ⟺ q"].map(parse));
});

test("formulaChoices reads the formulas, and starts at the given one however it is typed", () => {
  const { choices, start } = formulaChoices(["p and q", "p and not q", "p implies q"], "p ∧ ¬q");
  assert.deepEqual(choices, ["p ∧ q", "p ∧ ¬q", "p ⟹ q"].map(parse));
  assert.equal(start, 1);
  assert.equal(formulaChoices(["p and q", "p or q"], "q").start, 0);
  assert.throws(() => formulaChoices(["p and"], "p"), /"p and" can't be read/);
});

test("equivalenceSentence without letters, and for a formula that is not built by ⟺", () => {
  const name = (g: Formula) => `[${formulaTex(g)}]`;
  assert.deepEqual(equivalenceSentence(parse("⊤ ⟺ ⊥"), assignments([]), name), {
    html: "[\\top] and [\\bot] have different values, so they are not equivalent.", rows: [0], holds: false,
  });
  assert.equal(equivalenceSentence(parse("p ∧ q"), assignments(["p", "q"]), name), null);
});
