// ╭───────────────────────────────────────────────────────────────╮
// │      The truth table of a formula that the reader types        │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types a formula of propositional logic, such as "p and not q" or "p ∧ ¬q" (buttons
// beside the box type the symbols), and the figure writes its truth table: a column for each letter and a column for the
// formula, with a row for each way of making each letter true or false (true first, in the order of the examples). Above
// the table, the reader picks a value for each letter, and the figure finds the formula's value for them step by step.
// Optional conclusions below the table say whether the formula is a tautology or satisfiable, or whether the two sides
// of A ⟺ B are equivalent, and arrows mark the rows that show it.
//
// The connectives, from the most tightly binding to the least: ¬ (not, ~, !), ∧ (and, &), ∨ (or, |), ⟹ (implies, ->,
// =>), and ⟺ (iff, if and only if, <->, <=>). ⟹ groups to the right. TeX commands such as \land work too, and ⊤ and ⊥ (or true and
// false) are constants.
//
// Params:
//   formula:   the formula at the start (default "p ∧ ¬q").
//   pick:      false to leave out the menus above the table. Otherwise, a menu for the value of each letter ("Value of
//              p:") is above the table, each letter in its own color (blue, orange, violet, gray). Below a rule, the
//              steps find the formula's value for the picked values ("Value of p ∧ ¬q", "= true ∧ ¬false", "= true ∧
//              true", "= true"), with letters in their colors and truth values in green and
//              red. The table follows, below another rule, under the heading "Truth Table". In the row of the picked values, each letter's value is in a box
//              of the letter's color, with green or red text like in the menus, and the formula's value is in a box like the one that ends the steps; clicking a
//              row picks it too, and then the up and down arrow keys move through the rows (default true).
//   start:     the values of the letters at the start, such as { p: true, q: false } (default: every letter is true).
//   editable:  false to show only the table of `formula`, with no box to change it (default true).
//   fixed:     true to keep the letters at the values in `start`: they are shown in boxes in place of the menus, and
//              clicking a row does nothing (default false). For an example about one truth assignment.
//   formulas:  a list of formulas to choose from, with a button for each, in place of the box to type in. `formula` is the
//              one at the start, and the first one is if `formula` is not in the list (default none).
//   connective_choice: true for a button for each of the connectives ¬, ∧, ∨, ⟹, and ⟺, with its word and its symbol, in place of the box to type in.
//              The formula is the pressed one's, such as p ∧ q or ¬p, and can't be changed otherwise. `formula` gives the
//              connective at the start (default false).
//   connective_menu: true to let the reader change only the connectives ∧, ∨, ⟹, and ⟺ of `formula`, each in a menu
//              between its two sides, in place of the box to type in (default false).
//   statements: a sentence for each letter, such as { p: "Socrates is a man" }, shown in quotation marks beside the
//              letter's menu and, with `connective_menu`, in place of the letter in the line of menus (default none).
//   words:     true to write the connectives as words, "p and q", in place of symbols, "p ∧ q", also on the
//              buttons that type them (default false). The reader can type either.
//   checks:    conclusions, each in a box of its own below the box of the table, outlined in the color of true or false: any of tautology,
//              satisfiable, and equivalent (for a formula A ⟺ B: whether A and B are equivalent, marking the rows where they
//              differ). Arrows to the right of the table point to the rows that a conclusion is about, with
//              "satisfied", "counterexample" (not a tautology), or "values differ" beside it (default none).
//   max_vars:  the most letters the figure takes (default 4, for 16 rows).

import { mathHTML } from "../common/mathjax";
import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { Widget } from "./widget";
import { fillTex, headLabel, setHTML, texSpan, textField, workedBox } from "./worked";

// ⋘──────── Formulas ────────⋙

export type Connective = "and" | "or" | "implies" | "iff";
export type Formula =
  | { kind: "var"; name: string }
  | { kind: "const"; value: boolean }
  | { kind: "not"; arg: Formula }
  | { kind: Connective; left: Formula; right: Formula };

type Token = { type: "var"; name: string } | { type: "const"; value: boolean } | { type: "not" | Connective | "(" | ")"; text: string };

/** The ways to type each connective (words are matched without regard to case). */
const SPELLINGS: ["not" | Connective, string[]][] = [
  ["not", ["¬", "~", "!", "not", "\\neg", "\\lnot"]],
  ["and", ["∧", "&&", "&", "/\\", "and", "\\land", "\\wedge"]],
  ["or", ["∨", "||", "|", "\\/", "or", "\\lor", "\\vee"]],
  ["implies", ["⟹", "⇒", "→", "=>", "->", "implies", "\\implies", "\\Rightarrow", "\\rightarrow", "\\to"]],
  ["iff", ["⟺", "⇔", "↔", "<=>", "<->", "iff", "\\iff", "\\Leftrightarrow", "\\leftrightarrow"]],
];

/** The symbol of each connective, as the figure writes it. */
export const SYMBOL: Record<"not" | Connective, string> = { not: "¬", and: "∧", or: "∨", implies: "⟹", iff: "⟺" };
// ⟹ and ⟺ as \Longrightarrow and \Longleftrightarrow: the arrows of \implies and \iff, with less space around them,
// so that a table with several columns fits.
const TEX: Record<"not" | Connective, string> = { not: "\\neg", and: "\\land", or: "\\lor", implies: "\\Longrightarrow", iff: "\\Longleftrightarrow" };

/** How each connective is read, for menus and buttons. */
const WORDS: Record<"not" | Connective, string> = { not: "not", and: "and", or: "or", implies: "implies", iff: "if and only if" };
const CONNECTIVES: Connective[] = ["and", "or", "implies", "iff"];

/** The formula that the figure shows for a connective, when the reader picks only the connective: ¬p, or p ∧ q. */
export function connectiveFormula(kind: "not" | Connective): Formula {
  const p: Formula = { kind: "var", name: "p" };
  return kind === "not" ? { kind, arg: p } : { kind, left: p, right: { kind: "var", name: "q" } };
}

/** The formulas that the reader can choose from (`formulas`), and the index of the one at the start: `formula`, or the first. */
export function formulaChoices(formulas: string[], formula: string): { choices: Formula[]; start: number } {
  const choices = formulas.map(text => {
    const f = parseFormula(text);
    if ("error" in f) throw new Error(`The formula "${text}" can't be read: ${f.error}`);
    return f;
  });
  const start = parseFormula(formula);
  return { choices, start: "error" in start ? 0 : Math.max(0, choices.findIndex(f => formulaTex(f) === formulaTex(start))) };
}

/** What to write instead of "if p, then q" or "p if q", where `tokens` come before the word "if" or "then". */
function ifError(word: "if" | "then", tokens: Token[]): string {
  const last = tokens[tokens.length - 1]?.type;
  // "p if" may be the start of "p if and only if q".
  if (word === "if" && (last === "var" || last === "const" || last === ")")) {
    return "Use “<i>q</i> implies <i>p</i>” instead of “<i>p</i> if <i>q</i>,” or finish typing “if and only if.”";
  }
  return "Use “<i>p</i> implies <i>q</i>” instead of “if <i>p</i>, then <i>q</i>.”";
}

/** The connective that a text starts with, if any. */
function connectiveAt(text: string): { type: "not" | Connective; text: string } | null {
  const phrase = /^if\s+and\s+only\s+if(?![A-Za-z])/i.exec(text)?.[0];
  if (phrase) return { type: "iff", text: phrase };
  const word = /^\\?[A-Za-z]+/.exec(text)?.[0];
  let found: { type: "not" | Connective; text: string } | null = null;
  for (const [type, ways] of SPELLINGS) {
    for (const way of ways) {
      // A word must be the whole word (in upper or lower case, but not for a TeX command); of the symbols, the longest.
      const match = /^\\?[a-z]+$/i.test(way) ? word !== undefined && (way.startsWith("\\") ? word : word.toLowerCase()) === way : text.startsWith(way);
      if (match && (!found || way.length > found.text.length)) found = { type, text: text.slice(0, way.length) };
    }
  }
  return found;
}

/** Where the connectives are in a typed text: the start and end of each. */
export function connectiveSpans(text: string): [number, number][] {
  const spans: [number, number][] = [];
  for (let i = 0; i < text.length;) {
    const connective = connectiveAt(text.slice(i));
    if (connective) spans.push([i, i + connective.text.length]);
    i += connective?.text.length ?? /^(\\?[A-Za-z]+|[^])/.exec(text.slice(i))![0].length;
  }
  return spans;
}

/**
 * What to delete so that no connective is deleted in part, or null if what the browser would delete is fine. With a
 * selection, it grows to take in the whole of each connective that it touches. With only a cursor, deleting a character
 * of a connective, or the space between it and the cursor, deletes the connective and that space.
 */
export function wholeDeletion(text: string, start: number, end: number, forward: boolean): [number, number] | null {
  const spans = connectiveSpans(text);
  if (start !== end) {
    const touched = spans.filter(([a, b]) => a < end && b > start);
    const whole: [number, number] = [Math.min(start, ...touched.map(([a]) => a)), Math.max(end, ...touched.map(([, b]) => b))];
    return whole[0] === start && whole[1] === end ? null : whole;
  }
  let at = start;
  if (forward) while (/\s/.test(text[at] ?? "")) at++;
  else while (/\s/.test(text[at - 1] ?? "")) at--;
  const span = spans.find(([a, b]) => (forward ? a <= at && at < b : a < at && at <= b));
  return span ? [Math.min(span[0], start), Math.max(span[1], start)] : null;
}

/** The tokens of a typed formula, or what is wrong with it. */
export function tokenize(text: string): Token[] | { error: string } {
  const tokens: Token[] = [];
  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i);
    const space = /^\s+/.exec(rest);
    if (space) { i += space[0].length; continue; }
    if (rest[0] === "(" || rest[0] === ")") { tokens.push({ type: rest[0], text: rest[0] }); i++; continue; }
    if (rest[0] === "⊤" || rest[0] === "⊥") { tokens.push({ type: "const", value: rest[0] === "⊤" }); i++; continue; }
    const connective = connectiveAt(rest);
    if (connective) { tokens.push(connective); i += connective.text.length; continue; }
    // Another word (letters, or a TeX command): a constant or a letter for a statement.
    const word = /^\\?[A-Za-z]+/.exec(rest)?.[0];
    if (word) {
      const lower = word.toLowerCase();
      if (lower === "true" || lower === "false" || word === "\\top" || word === "\\bot") tokens.push({ type: "const", value: lower === "true" || word === "\\top" });
      else if (lower === "if" || lower === "then") return { error: ifError(lower, tokens) };
      else if (word.length === 1) tokens.push({ type: "var", name: word });
      else return { error: word.startsWith("\\") ? `The figure doesn't know “${word}”.` : `Use a single letter for each statement, such as <i>p</i> or <i>q</i>, not “${word}”.` };
      i += word.length;
      continue;
    }
    return { error: `The figure doesn't know “${[...rest][0]}”.` };
  }
  return tokens;
}

/** The pieces of a typed formula, to write in the math font: `letter` for a letter that stands for a statement. */
export function fontPieces(text: string): { text: string; letter: boolean }[] {
  return (text.match(/\\?[A-Za-z]+|[^A-Za-z\\]+|\\/g) ?? []).map(piece => ({ text: piece, letter: /^[A-Za-z]$/.test(piece) }));
}

/**
 * Shows the text of a box for formulas in MathJax's fonts, with letters for statements in italics and words upright. A
 * text box has only one font, so its own text (in the upright font) is transparent, and a copy lies on top of it, where
 * each italic letter takes the width of the upright one, which keeps the text in line with the cursor. The copy
 * also sets the width of the box, which grows with the text up to the width of the figure. Returns the box to put in the page, and a function to call when the text changes.
 */
function mathFont(field: HTMLInputElement): { wrapper: HTMLElement; update: () => void } {
  const wrapper = document.createElement("span");
  wrapper.className = "dict-figure__formula-field";
  const layer = document.createElement("span");
  layer.className = "dict-figure__formula-text";
  layer.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  layer.append(text);
  wrapper.append(field, layer);
  const scroll = () => { text.style.transform = `translateX(${-field.scrollLeft}px)`; };
  field.addEventListener("scroll", scroll);
  const update = () => {
    text.replaceChildren(...fontPieces(field.value).map(piece => {
      if (!piece.letter) return document.createTextNode(piece.text);
      const letter = document.createElement("span");
      letter.className = "dict-figure__formula-letter";
      letter.dataset.letter = piece.text;
      letter.textContent = piece.text;
      return letter;
    }));
    scroll();
  };
  return { wrapper, update };
}

/** Makes each connective in a box for formulas a block: it is deleted or typed over as a whole, and the cursor skips it. */
function connectiveBlocks(field: HTMLInputElement): void {
  field.addEventListener("beforeinput", e => {
    const start = field.selectionStart ?? 0, end = field.selectionEnd ?? start;
    const deletes = /^delete(Content|Word|ByCut)/.test(e.inputType);
    const typesOver = e.inputType === "insertText" && start !== end;
    if (!e.cancelable || !(deletes || typesOver)) return;
    const range = wholeDeletion(field.value, start, end, e.inputType.endsWith("Forward"));
    if (!range) return;
    e.preventDefault();
    field.setSelectionRange(...range);
    // execCommand keeps the browser's undo history (and sends the input event), which setRangeText doesn't.
    if (typesOver) document.execCommand("insertText", false, e.data ?? "");
    else document.execCommand("delete");
  });
  const inside = (at: number) => connectiveSpans(field.value).find(([a, b]) => a < at && at < b);
  field.addEventListener("keydown", e => {
    const at = field.selectionStart ?? 0;
    if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || at !== field.selectionEnd) return;
    const span = e.key === "ArrowLeft" ? inside(at - 1) : e.key === "ArrowRight" ? inside(at + 1) : undefined;
    if (!span) return;
    e.preventDefault();
    const to = e.key === "ArrowLeft" ? span[0] : span[1];
    field.setSelectionRange(to, to);
  });
  field.addEventListener("click", () => {
    const at = field.selectionStart ?? 0;
    const span = at === field.selectionEnd ? inside(at) : undefined;
    if (!span) return;
    const to = at - span[0] < span[1] - at ? span[0] : span[1];
    field.setSelectionRange(to, to);
  });
}

export type SymbolKey = "not" | Connective | "(" | ")";

/**
 * The connectives and parentheses that can come next where the cursor is, between the texts `before` and `after`: after
 * a letter or ")", a connective between two sides, or ")" if a "(" has no match; elsewhere, "not" or "(". Nothing can
 * come after a text that can't be read, such as part of a word.
 */
export function nextSymbols(before: string, after: string): Set<SymbolKey> {
  const tokens = tokenize(before);
  if ("error" in tokens) return new Set();
  const last = tokens[tokens.length - 1]?.type;
  if (last !== "var" && last !== "const" && last !== ")") return new Set<SymbolKey>(["not", "("]);
  const unmatched = (text: string) => text.split("(").length - text.split(")").length;
  return new Set<SymbolKey>([...CONNECTIVES, ...(unmatched(before) > 0 && unmatched(before + after) > 0 ? [")" as const] : [])]);
}

/** The formula that a typed text stands for, or what is wrong with it (HTML), with connectives as words if `words`. */
export function parseFormula(text: string, words = false): Formula | { error: string } {
  const tokens = tokenize(text);
  if ("error" in tokens) return tokens;
  if (tokens.length === 0) return { error: `Type a formula, such as ${words ? "“<i>p</i> and not <i>q</i>.”" : "<i>p</i> ∧ ¬<i>q</i>."}` };
  let pos = 0;
  const peek = () => tokens[pos]?.type;
  const describe = (t: Token | undefined) => (!t ? "the end" : t.type === "var" ? `“${t.name}”` : t.type === "const" ? `“${t.value ? "⊤" : "⊥"}”` : `“${t.text}”`);
  class ParseError extends Error {}
  const fail = (message: string): never => { throw new ParseError(message); };

  const binary = (kind: Connective, next: () => Formula, right: boolean): Formula => {
    let left = next();
    while (peek() === kind) {
      pos++;
      // ⟹ groups to the right: p ⟹ q ⟹ r is p ⟹ (q ⟹ r).
      const r = right ? binary(kind, next, true) : next();
      left = { kind, left, right: r };
      if (right) return left;
    }
    return left;
  };
  const atom = (): Formula => {
    const t = tokens[pos];
    if (t?.type === "not") { pos++; return { kind: "not", arg: atom() }; }
    if (t?.type === "var") { pos++; return { kind: "var", name: t.name }; }
    if (t?.type === "const") { pos++; return { kind: "const", value: t.value }; }
    if (t?.type === "(") {
      pos++;
      const inner = iff();
      if (peek() !== ")") fail(`A “(” has no matching “)”.`);
      pos++;
      return inner;
    }
    const before = tokens[pos - 1];
    return fail(before ? `A letter or “(” should come after ${describe(before)}, not ${describe(t)}.` : `A formula can't start with ${describe(t)}.`);
  };
  const and = () => binary("and", atom, false);
  const or = () => binary("or", and, false);
  const implies = () => binary("implies", or, true);
  const iff = () => binary("iff", implies, false);
  try {
    const formula = iff();
    if (pos < tokens.length) {
      const t = tokens[pos];
      return { error: t.type === ")" ? "A “)” has no matching “(”." : `A connective such as ${words ? "“and”" : "∧"} should come before ${describe(t)}.` };
    }
    return formula;
  } catch (e) {
    if (e instanceof ParseError) return { error: e.message };
    throw e;
  }
}

/**
 * The formula in TeX, with parentheses around each part built by a different connective. With `words`, the connectives
 * are words, such as "p and q". With `values`, ⊤ and ⊥ are the words "true" and "false". With
 * `colors`, each letter (p, q, …) and each value (true, false) that has a color is in it; the connectives are not.
 */
export function formulaTex(f: Formula, style: { words?: boolean; values?: boolean; colors?: Record<string, string> } = {}): string {
  const part = (g: Formula, parent: Connective | "not") => {
    const t = formulaTex(g, style);
    if (g.kind === "var" || g.kind === "const" || g.kind === "not") return t;
    // p ∧ q ∧ r and p ∨ q ∨ r need no parentheses; every other part built by a connective gets them.
    return g.kind === parent && (parent === "and" || parent === "or") ? t : `(${t})`;
  };
  // \color applies to everything after it in its group, so the braces go around both, to leave out the connectives.
  const colored = (key: string, t: string) => style.colors?.[key] ? `{\\color{${style.colors[key]}} ${t}}` : t;
  if (f.kind === "var") return colored(f.name, f.name);
  if (f.kind === "const") return colored(String(f.value), style.values ? `\\text{${f.value}}` : f.value ? "\\top" : "\\bot");
  if (f.kind === "not") return `${style.words ? "\\text{not }" : "\\neg "}${part(f.arg, "not")}`;
  return `${part(f.left, f.kind)} ${style.words ? `\\text{ ${WORDS[f.kind]} }` : TEX[f.kind]} ${part(f.right, f.kind)}`;
}

/**
 * The steps that find the value of a formula: the formula with the value of each letter in its place, then, in each
 * step, every connective whose parts are all values is replaced by its value, until one value is left. The number of
 * steps depends only on the formula, not on the letters' values.
 */
export function derivation(f: Formula, values: Record<string, boolean>): Formula[] {
  const substitute = (g: Formula): Formula => {
    if (g.kind === "var") return { kind: "const", value: values[g.name] };
    if (g.kind === "const") return g;
    if (g.kind === "not") return { kind: "not", arg: substitute(g.arg) };
    return { kind: g.kind, left: substitute(g.left), right: substitute(g.right) };
  };
  const reduce = (g: Formula): Formula => {
    if (g.kind === "var" || g.kind === "const") return g;
    if (g.kind === "not") return g.arg.kind === "const" ? { kind: "const", value: evaluate(g, {}) } : { kind: "not", arg: reduce(g.arg) };
    if (g.left.kind === "const" && g.right.kind === "const") return { kind: "const", value: evaluate(g, {}) };
    return { kind: g.kind, left: reduce(g.left), right: reduce(g.right) };
  };
  const steps = [substitute(f)];
  while (steps[steps.length - 1].kind !== "const") steps.push(reduce(steps[steps.length - 1]));
  return steps;
}

/** The letters of a formula, in alphabetical order. */
export function variables(f: Formula): string[] {
  const names = new Set<string>();
  const walk = (g: Formula) => {
    if (g.kind === "var") names.add(g.name);
    else if (g.kind === "not") walk(g.arg);
    else if (g.kind !== "const") { walk(g.left); walk(g.right); }
  };
  walk(f);
  return [...names].sort((a, b) => a.localeCompare(b) || (a < b ? -1 : 1));
}

export function evaluate(f: Formula, values: Record<string, boolean>): boolean {
  switch (f.kind) {
    case "var": return values[f.name];
    case "const": return f.value;
    case "not": return !evaluate(f.arg, values);
    case "and": return evaluate(f.left, values) && evaluate(f.right, values);
    case "or": return evaluate(f.left, values) || evaluate(f.right, values);
    case "implies": return !evaluate(f.left, values) || evaluate(f.right, values);
    case "iff": return evaluate(f.left, values) === evaluate(f.right, values);
  }
}

/** The truth assignments on the letters, one per row: the first letter changes slowest, and true comes before false. */
export function assignments(vars: string[]): Record<string, boolean>[] {
  return Array.from({ length: 2 ** vars.length }, (_, row) =>
    Object.fromEntries(vars.map((v, j) => [v, ((row >> (vars.length - 1 - j)) & 1) === 0])));
}

/** The row of `assignments(vars)` that gives the letters these values. */
export function rowOf(vars: string[], values: Record<string, boolean>): number {
  return vars.reduce((row, v) => 2 * row + (values[v] ? 0 : 1), 0);
}

/** The row that a key moves to from `row`: the arrow keys stop at the first and last rows. Null for other keys. */
export function rowAfterKey(row: number, key: string, rows: number): number | null {
  switch (key) {
    case "ArrowUp": return Math.max(row - 1, 0);
    case "ArrowDown": return Math.min(row + 1, rows - 1);
    case "Home": return 0;
    case "End": return rows - 1;
    default: return null;
  }
}

export type Check = "tautology" | "satisfiable" | "equivalent";

/** What the rows that a conclusion is about show, beside the arrows to them. */
export const ROW_LABELS: Record<Check, string> = { satisfiable: "satisfied", tautology: "counterexample", equivalent: "values differ" };

/** A formula in a sentence: in quotation marks if it is written with words, so that "p or q" isn't read as part of the sentence. */
export const inSentence = (f: Formula, html: string, words: boolean) => (words && f.kind !== "var" && f.kind !== "const" ? `“${html}”` : html);

/** A sentence below the table (HTML), the rows it is about, marked with the check's label, and whether the property holds. */
export interface Conclusion { html: string; rows: number[]; holds: boolean }

/** "The row marked “satisfied” gives true", or "The rows … give true" for more than one row. */
const markedRows = (check: Check, count: number) => `${count === 1 ? "row" : "rows"} marked “${ROW_LABELS[check]}”`;

const indicesOf = (list: boolean[], wanted: boolean) => list.flatMap((v, i) => (v === wanted ? [i] : []));

/**
 * A sentence (HTML, with the formula as `name`) that says whether the formula is a tautology or satisfiable, from its
 * value in each row, and the rows that show it: every true row for a satisfiable formula, every false row for one that is
 * not a tautology, and none when all of the rows are needed. A formula without letters has one row.
 */
export function checkSentence(check: "tautology" | "satisfiable", results: boolean[], name: string): Conclusion {
  const wanted = check === "satisfiable";
  const rows = indicesOf(results, wanted);
  const found = rows.length > 0;
  const holds = found === wanted;
  const value = String(found ? wanted : !wanted);
  const why = results.length === 1 ? `${name} is ${value}`
    : found ? `The ${markedRows(check, rows.length)} ${rows.length === 1 ? "gives" : "give"} ${value}`
    : `Every row gives ${value}`;
  return { html: `${why}, so ${name} is ${holds ? "" : "not "}${check === "tautology" ? "a tautology" : "satisfiable"}.`, rows, holds };
}

/**
 * For a formula A ⟺ B, a sentence that says whether A and B are equivalent (with `name` giving each side's HTML), and
 * the rows where they differ. Null for other formulas.
 */
export function equivalenceSentence(f: Formula, rows: Record<string, boolean>[], name: (g: Formula) => string): Conclusion | null {
  if (f.kind !== "iff") return null;
  const both = `${name(f.left)} and ${name(f.right)}`;
  const differ = indicesOf(rows.map(values => evaluate(f, values)), false);
  const where = rows.length === 1 ? "" : differ.length ? ` in the ${markedRows("equivalent", differ.length)}` : " in every row";
  return differ.length
    ? { html: `${both} have different values${where}, so they are not equivalent.`, rows: differ, holds: false }
    : { html: `${both} have the same value${where}, so they are equivalent.`, rows: [], holds: true };
}

// ⋘──────── The figure ────────⋙

/** The colors of "true" and "false" in the formula's column: equally dark, so neither looks more important. Red beside
 * green is fine here: the words say which value it is, so readers who can't tell the colors apart lose nothing. */
// Okabe–Ito bluish green (#009E73) darkened to the relative luminance of DARK_RED (about 0.10), keeping its hue.
const TRUE_COLOR = '#00674A';
const FALSE_COLOR = DARK_RED;
/** The colors of the letters' values, in alphabetical order of the letters: `box` tints and outlines the menus and the
 * boxes in the table, and `text` is for the letters above the table (orange is darkened, to be easy to read). */
const LETTER_COLORS = [
  { box: OKABE_ITO.blue, text: OKABE_ITO.blue },
  { box: OKABE_ITO.vermillion, text: "#B34F00" },
  { box: SUM_VIOLET, text: SUM_VIOLET },
  { box: "#5a6e8c", text: "#4a5b75" },
];
const letterColor = (i: number) => LETTER_COLORS[i % LETTER_COLORS.length];

/** The HTML of a truth value, in the color of true or false, in a box of the color `box`, or, without it, of the value's color. */
function valueBox(value: boolean, box?: string): string {
  const style = box ? ` style="--value-color: ${box}; --value-text: ${value ? TRUE_COLOR : FALSE_COLOR}"` : "";
  return `<span class="dict-figure__pick-value${box ? "" : ` is-${value}`}"${style}>${value}</span>`;
}

/** An arrow that points left, to a row of the table that a conclusion is about. */
const POINTER = '<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M9 1 2 8l7 7M2 8h21" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const truthTable: Widget = env => {
  const p = env.params;
  const maxVars = Number(p.max_vars ?? 4);
  const checks = (Array.isArray(p.checks) ? p.checks : p.checks ? [p.checks] : []).filter((c): c is Check => c === "tautology" || c === "satisfiable" || c === "equivalent");
  const formula = String(p.formula ?? "p ∧ ¬q");
  const pick = p.pick !== false;
  const fixed = p.fixed === true;
  const words = p.words === true;
  const tex = (g: Formula) => formulaTex(g, { words });
  const statements = (p.statements ?? {}) as Record<string, string>;
  const quoted = (letter: string) => `“${statements[letter]}”`;
  // The values the reader picked, kept for each letter while the formula changes.
  const picked: Record<string, boolean> = Object.fromEntries(Object.entries((p.start ?? {}) as Record<string, unknown>).map(([letter, value]) => [letter, value === true]));
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  // The conclusions (`checks`), each in a box of its own below the box of the table.
  const conclusions = document.createElement("div");
  conclusions.className = "dict-figure__conclusions";
  conclusions.setAttribute("aria-live", "polite");
  box.after(conclusions);
  for (const el of [box, conclusions]) {
    el.style.setProperty("--true-color", TRUE_COLOR);
    el.style.setProperty("--false-color", FALSE_COLOR);
  }
  // With `pick`: above the table, a menu for the value of each letter, then the formula's value for those values.
  const picker = document.createElement("div");
  picker.className = "dict-figure__pick";
  picker.hidden = true;
  const menus = document.createElement("div");
  menus.className = `dict-figure__pick-menus${Object.keys(statements).length ? " is-statements" : ""}`;
  const result = document.createElement("p");
  result.className = "dict-figure__pick-result";
  result.setAttribute("aria-live", "polite");
  const rule = document.createElement("div");
  rule.className = "dict-figure__pick-rule";
  picker.append(menus, rule, result);
  head.after(picker);
  let rerender = () => {};
  // Clicking a row of the table picks its values, and then the arrow keys move to the rows above and below it. The table
  // is written again for each pick, so the keyboard's focus is put on the new picked row.
  const pickRow = (row: HTMLElement, o?: FocusOptions) => {
    Object.assign(picked, JSON.parse(row.dataset.values!));
    rerender();
    body.querySelector<HTMLElement>("tr.is-picked")?.focus(o);
  };
  const rowAt = (e: Event) => pick && !fixed ? (e.target as HTMLElement).closest<HTMLElement>("tr[data-values]") : null;
  box.addEventListener("click", e => {
    const row = rowAt(e);
    if (row) pickRow(row, { preventScroll: true });
  });
  box.addEventListener("keydown", e => {
    const row = rowAt(e);
    if (!row || e.ctrlKey || e.metaKey || e.altKey) return;
    const all = [...body.querySelectorAll<HTMLElement>("tr[data-values]")];
    const next = rowAfterKey(all.indexOf(row), e.key, all.length);
    if (next === null) return;
    // Also at the first and last rows, so that the page doesn't start to scroll there.
    e.preventDefault();
    pickRow(all[next]);
  });
  if (p.editable === false) {
    // The table's last column is headed by the formula, so the figure needs no row above the table.
    head.remove();
    render(() => parseFormula(formula));
    return () => {};
  }
  if (Array.isArray(p.formulas) && p.formulas.length > 0) {
    // A button for each formula, on the lines below the label.
    const { choices, start } = formulaChoices(p.formulas.map(String), formula);
    const row = document.createElement("div");
    row.className = "dict-figure__choices dict-figure__choices--full-size";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Formula");
    const buttons = choices.map((f, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dict-figure__choice";
      button.append(texSpan(tex(f)));
      button.setAttribute("aria-pressed", String(i === start));
      button.addEventListener("click", () => {
        for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
        render(() => f);
      });
      return button;
    });
    const label = document.createElement("span");
    label.className = "dict-figure__choices-label";
    label.textContent = "Formula:";
    row.append(label, ...buttons);
    head.append(row);
    render(() => choices[start]);
    return () => {};
  }
  const start = parseFormula(formula);
  if (p.connective_choice === true && !("error" in start)) {
    // A button for each connective, in one row, and below them, on one line, the formula of the pressed one and the menus
    // for the letters' values.
    let current = connectiveFormula(start.kind === "var" || start.kind === "const" ? "and" : start.kind);
    const line = document.createElement("span");
    line.className = "dict-figure__chosen-formula";
    const showFormula = () => setHTML(line, `<span class="dict-figure__worked-label">Formula:</span> ${mathHTML(tex(current), showFormula)}`);
    const row = document.createElement("span");
    row.className = "dict-figure__connective-choices";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Logical connective");
    const buttons = (["not", ...CONNECTIVES] as const).map(kind => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dict-figure__connective-choice";
      // The symbol above the word, whichever of them the formula is written with.
      button.innerHTML = `<span class="dict-figure__connective-symbol" aria-hidden="true">${SYMBOL[kind]}</span><span>${WORDS[kind]}</span>`;
      button.setAttribute("aria-pressed", String(kind === current.kind));
      button.addEventListener("click", () => {
        current = connectiveFormula(kind);
        for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
        showFormula();
        render(() => current);
      });
      return button;
    });
    row.append(...buttons);
    const values = document.createElement("div");
    values.className = "dict-figure__connective-values";
    values.append(line, menus);
    head.classList.add("dict-figure__connective-settings");
    head.append(headLabel("Connective:"), row, values);
    showFormula();
    render(() => current);
    return () => {};
  }
  if (p.connective_menu === true && !("error" in start)) {
    // p [∧ (and)] q: only the connectives can change, each in a menu between its two sides.
    const menuList: HTMLSelectElement[] = [];
    const write = (g: Formula, nested: boolean): (Node | string)[] => {
      if (g.kind === "var") return [statements[g.name] ? quoted(g.name) : texSpan(g.name)];
      if (g.kind === "const") return [texSpan(tex(g))];
      if (g.kind === "not") return [words ? "not " : `${SYMBOL.not} `, ...write(g.arg, true)];
      const menu = document.createElement("select");
      menu.className = "dict-figure__field";
      for (const kind of CONNECTIVES) menu.add(new Option(words ? WORDS[kind] : `${SYMBOL[kind]} (${WORDS[kind]})`, kind));
      menu.value = g.kind;
      menu.addEventListener("change", () => { g.kind = menu.value as Connective; render(() => start); });
      const left = write(g.left, true);
      menuList.push(menu);
      const all = [...left, " ", menu, " ", ...write(g.right, true)];
      return nested ? ["(", ...all, ")"] : all;
    };
    const line = document.createElement("span");
    line.className = "dict-figure__connective-line";
    line.append(...write(start, false));
    menuList.forEach((menu, i) => menu.setAttribute("aria-label", menuList.length > 1 ? `Logical connective ${i + 1}` : "Logical connective"));
    head.append(headLabel("Formula:"), line);
    render(() => start);
    return () => {};
  }
  const field = textField("The formula", formula, () => render(() => parseFormula(field.value, words)));
  const { wrapper, update: updateFont } = mathFont(field);
  field.addEventListener("input", updateFont);
  connectiveBlocks(field);
  updateFont();
  // Buttons that type the symbols of the connectives where the cursor is.
  const keys = document.createElement("span");
  keys.className = "dict-figure__keys";
  // The buttons for symbols that can't come next where the cursor is are disabled.
  const buttons = new Map<SymbolKey, HTMLButtonElement>();
  const updateKeys = () => {
    const start = field.selectionStart ?? field.value.length, end = field.selectionEnd ?? start;
    const allowed = nextSymbols(field.value.slice(0, start), field.value.slice(end));
    for (const [key, button] of buttons) button.disabled = !allowed.has(key);
  };
  for (const event of ["input", "keyup", "click", "select", "focus"]) field.addEventListener(event, updateKeys);
  const insert = (text: string) => {
    const start = field.selectionStart ?? field.value.length, end = field.selectionEnd ?? start;
    field.setRangeText(text, start, end, "end");
    field.focus();
    updateFont();
    updateKeys();
    render(() => parseFormula(field.value, words));
  };
  for (const kind of ["not", ...CONNECTIVES] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `dict-figure__key-button${words ? "" : " is-symbol"}`;
    const label = words ? WORDS[kind] : SYMBOL[kind];
    button.textContent = label;
    if (!words) button.title = `Type ${label} (${WORDS[kind]})`;
    button.setAttribute("aria-label", `Type ${WORDS[kind]}`);
    button.addEventListener("click", () => insert(kind !== "not" ? ` ${label} ` : words ? "not " : SYMBOL.not));
    buttons.set(kind, button);
    keys.append(button);
  }
  for (const paren of ["(", ")"] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dict-figure__key-button is-symbol";
    button.textContent = paren;
    button.setAttribute("aria-label", `Type ${paren === "(" ? "an opening" : "a closing"} parenthesis`);
    button.addEventListener("click", () => insert(paren));
    buttons.set(paren, button);
    keys.append(button);
  }
  head.append(headLabel("Formula:"), wrapper, keys);
  // The cursor starts at the end of the formula.
  field.setSelectionRange(field.value.length, field.value.length);
  updateKeys();

  /** Writes the table of the formula that `read` gives; `read` is called again when MathJax is ready. */
  function render(read: () => Formula | { error: string }) {
    const again = () => render(read);
    rerender = again;
    fillTex(head, again);
    const f = read();
    if ("error" in f) {
      setHTML(body, "");
      setHTML(note, f.error);
      setHTML(conclusions, "");
      picker.hidden = true;
      return;
    }
    const vars = variables(f);
    if (vars.length > maxVars) {
      setHTML(body, "");
      setHTML(note, `This figure writes truth tables with up to ${maxVars} letters (${2 ** maxVars} rows).`);
      setHTML(conclusions, "");
      picker.hidden = true;
      return;
    }
    const rows = assignments(vars);
    const columns: Formula[] = [...vars.map(name => ({ kind: "var", name }) as Formula), ...(f.kind === "var" ? [] : [f])];
    const results = rows.map(values => evaluate(f, values));
    const name = inSentence(f, mathHTML(tex(f), again), words);
    const sideName = (g: Formula) => inSentence(g, mathHTML(tex(g), again), words);
    const sentences = checks.flatMap(c => {
      const s = c === "equivalent" ? equivalenceSentence(f, rows, sideName) : checkSentence(c, results, name);
      return s ? [{ ...s, label: ROW_LABELS[c] }] : [];
    });
    // With `checks`, a last column has an arrow that points to each row that a conclusion is about, and a word that says what the
    // row shows, in the conclusion's color.
    const pointerCell = (r: number) => {
      const s = sentences.find(s => s.rows.includes(r));
      return !checks.length ? "" : `<td class="dict-figure__row-pointer${s ? ` is-${s.holds}` : ""}">${s ? `<span>${POINTER}${s.label}</span>` : ""}</td>`;
    };
    for (const v of vars) picked[v] ??= true;
    const chosen = pick && vars.length > 0 ? rowOf(vars, picked) : -1;
    const letterClass = (j: number) => j === vars.length - 1 ? "is-last-letter" : "";
    const th = columns.map((g, j) => {
      const classes = letterClass(j);
      return `<th scope="col"${classes ? ` class="${classes}"` : ""}>${mathHTML(tex(g), again)}</th>`;
    }).join("") + (checks.length ? '<td class="dict-figure__row-pointer"></td>' : "");
    const tr = rows.map((values, r) => {
      const cells = columns.map((g, j) => {
        const v = evaluate(g, values);
        const classes = [letterClass(j), j === columns.length - 1 ? `is-result is-${v}` : ""].filter(Boolean).join(" ");
        return `<td${classes ? ` class="${classes}"` : ""}>${r === chosen ? valueBox(v, j < vars.length ? letterColor(j).box : undefined) : `<span class="dict-figure__plain-value">${v}</span>`}</td>`;
      }).join("");
      // The Tab key stops at the picked row only.
      const data = pick && !fixed ? ` data-values='${JSON.stringify(values)}' tabindex="${r === chosen ? 0 : -1}"${r === chosen ? ' aria-current="true"' : ""}` : "";
      return `<tr${r === chosen ? ' class="is-picked"' : ""}${data}>${cells}${pointerCell(r)}</tr>`;
    }).join("");
    // The column with the arrow keeps its width when no row is marked, so that the table doesn't move.
    const pointerWidth = checks.length ? ` style="--pointer-width: ${(3 + 0.55 * Math.max(...checks.map(c => ROW_LABELS[c].length))).toFixed(1)}em"` : "";
    // Below the menus, the table gets a heading, so that the two parts are clearly apart.
    const title = chosen < 0 ? "" : "<caption>Truth Table</caption>";
    setHTML(body, `<div class="dict-figure__table-scroll${checks.length ? " has-pointer" : ""}"${pointerWidth}><table class="dict-figure__truth-table">${title}<thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`);
    setHTML(note, "");
    setHTML(conclusions, sentences.map(s => `<div class="dict-figure__conclusion is-${s.holds}">${s.html}</div>`).join(""));
    if (chosen < 0) picker.hidden = true;
    else showPicker(vars, f, again);
  }

  /** Shows a menu for the value of each letter, set to its picked value (or, with `fixed`, only the value), then the steps that find the formula's value. */
  function showPicker(vars: string[], f: Formula, again: () => void) {
    const colors = Object.fromEntries([...vars.map((v, i) => [v, letterColor(i).text]), ["true", TRUE_COLOR], ["false", FALSE_COLOR]]);
    // The menus are made again only when the letters change, so that a menu keeps the keyboard's focus.
    if (menus.dataset.letters !== vars.join(" ")) {
      menus.dataset.letters = vars.join(" ");
      menus.replaceChildren(...vars.map((v, i) => {
        const label = document.createElement(fixed ? "span" : "label");
        label.className = "dict-figure__pick-letter";
        const text = document.createElement("span");
        if (statements[v]) text.append(texSpan(formulaTex({ kind: "var", name: v }, { colors })), `: ${quoted(v)} is`);
        else text.append("Value of ", texSpan(formulaTex({ kind: "var", name: v }, { colors })), ":");
        if (fixed) {
          const value = document.createElement("span");
          value.innerHTML = valueBox(picked[v], letterColor(i).box);
          label.append(text, value);
          return label;
        }
        const select = document.createElement("select");
        select.className = "dict-figure__field dict-figure__pick-menu";
        select.style.setProperty("--number-color", letterColor(i).box);
        select.dataset.letter = v;
        select.setAttribute("aria-label", `Value of ${v}`);
        for (const value of [true, false]) {
          const option = new Option(String(value), String(value));
          option.style.color = value ? TRUE_COLOR : FALSE_COLOR;
          select.add(option);
        }
        select.addEventListener("change", () => { picked[v] = select.value === "true"; rerender(); });
        label.append(text, select);
        return label;
      }));
    }
    fillTex(menus, again);
    for (const select of menus.querySelectorAll<HTMLSelectElement>("select[data-letter]")) {
      const value = picked[select.dataset.letter!];
      select.value = String(value);
      select.style.setProperty("--value-text", value ? TRUE_COLOR : FALSE_COLOR);
    }
    const value = evaluate(f, picked);
    const lines = derivation(f, picked).slice(0, -1).map(g => `<span>= ${mathHTML(formulaTex(g, { words, values: true, colors }), again)}</span>`).join("");
    // The last value is in a box like a menu's, which can't change.
    setHTML(result, `<span>Value of ${inSentence(f, mathHTML(formulaTex(f, { words, colors }), again), words)}</span>${lines}<span>= ${valueBox(value)}</span>`);
    picker.hidden = false;
  }
  render(() => parseFormula(field.value, words));
  return () => {};
};
