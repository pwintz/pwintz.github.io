// ╭───────────────────────────────────────────────────────────────╮
// │      The truth table of a formula that the reader types        │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types a formula of propositional logic, such as "p and not q" or "p ∧ ¬q" (buttons
// beside the box type the symbols), and the figure writes its truth table: a column for each letter, a column for each
// part of the formula built by a connective (with `steps`), and a column for the formula, with a row for each way of
// making each letter true or false (true first, in the order of the examples). Optional conclusions below the table say
// whether the formula is a tautology or satisfiable, or whether the two sides of A ⟺ B are equivalent, naming a row
// that shows it.
//
// The connectives, from the most tightly binding to the least: ¬ (not, ~, !), ∧ (and, &), ∨ (or, |), ⟹ (implies, ->,
// =>), and ⟺ (iff, <->, <=>). ⟹ groups to the right. TeX commands such as \land work too, and ⊤ and ⊥ (or true and
// false) are constants.
//
// Params:
//   formula:   the formula at the start (default "p ∧ ¬q").
//   pick:      false to leave out the menus above the table. Otherwise, a menu for the value of each letter ("Value of
//              p:", in blue) is above the table, followed by the formula's value for them ("Value of ¬p: false"); the
//              table follows, below a rule, under the heading "Truth Table". The row of the picked values is highlighted
//              in the menus' blue, and clicking a row picks it too (default true).
//   editable:  false to show only the table of `formula`, with no box to change it (default true).
//   steps:     false to leave out the columns for the parts of the formula (default true).
//   checks:    conclusions below the table, each in a box outlined in the color of true or false: any of tautology,
//              satisfiable, and equivalent (for a formula A ⟺ B: whether A and B are equivalent, naming a row where they
//              differ) (default none).
//   noun:      what to call the formula in the figure's text: "formula" or "statement" (default "formula").
//   max_vars:  the most letters the figure takes (default 4, for 16 rows).

import { mathHTML } from "../common/mathjax";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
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
const SPELLINGS: [Token["type"], string[]][] = [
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
    // A word (letters, or a TeX command): a connective, a constant, or a letter for a statement.
    const word = /^\\?[A-Za-z]+/.exec(rest)?.[0];
    if (word) {
      const lower = word.toLowerCase();
      const connective = SPELLINGS.find(([, ways]) => ways.some(w => /^\\?[a-z]+$/i.test(w) && (w.startsWith("\\") ? w === word : w === lower)));
      if (connective) tokens.push({ type: connective[0], text: word } as Token);
      else if (lower === "true" || lower === "false" || word === "\\top" || word === "\\bot") tokens.push({ type: "const", value: lower === "true" || word === "\\top" });
      else if (word.length === 1) tokens.push({ type: "var", name: word });
      else return { error: word.startsWith("\\") ? `The figure doesn't know “${word}”.` : `Use a single letter for each statement, such as <i>p</i> or <i>q</i>, not “${word}”.` };
      i += word.length;
      continue;
    }
    const symbol = SPELLINGS.flatMap(([type, ways]) => ways.filter(w => !/^\\?[a-z]+$/i.test(w)).map(w => [type, w] as const))
      .sort((a, b) => b[1].length - a[1].length)
      .find(([, w]) => rest.startsWith(w));
    if (!symbol) return { error: `The figure doesn't know “${[...rest][0]}”.` };
    tokens.push({ type: symbol[0], text: symbol[1] } as Token);
    i += symbol[1].length;
  }
  return tokens;
}

/** The formula that a typed text stands for, or what is wrong with it (HTML). */
export function parseFormula(text: string): Formula | { error: string } {
  const tokens = tokenize(text);
  if ("error" in tokens) return tokens;
  if (tokens.length === 0) return { error: "Type a formula, such as <i>p</i> ∧ ¬<i>q</i>." };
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
      return { error: t.type === ")" ? "A “)” has no matching “(”." : `A connective such as ∧ should come before ${describe(t)}.` };
    }
    return formula;
  } catch (e) {
    if (e instanceof ParseError) return { error: e.message };
    throw e;
  }
}

/** The formula in TeX, with parentheses around each part built by a different connective. */
export function formulaTex(f: Formula): string {
  const part = (g: Formula, parent: Connective | "not") => {
    const t = formulaTex(g);
    if (g.kind === "var" || g.kind === "const" || g.kind === "not") return t;
    // p ∧ q ∧ r and p ∨ q ∨ r need no parentheses; every other part built by a connective gets them.
    return g.kind === parent && (parent === "and" || parent === "or") ? t : `(${t})`;
  };
  if (f.kind === "var") return f.name;
  if (f.kind === "const") return f.value ? "\\top" : "\\bot";
  if (f.kind === "not") return `\\neg ${part(f.arg, "not")}`;
  return `${part(f.left, f.kind)} ${TEX[f.kind]} ${part(f.right, f.kind)}`;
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

/** The parts of a formula built by a connective, each once, with each part after its own parts, ending with the formula. */
export function parts(f: Formula): Formula[] {
  const out: Formula[] = [];
  const seen = new Set<string>();
  const walk = (g: Formula) => {
    if (g.kind === "var" || g.kind === "const") return;
    if (g.kind === "not") walk(g.arg);
    else { walk(g.left); walk(g.right); }
    const key = formulaTex(g);
    if (!seen.has(key)) { seen.add(key); out.push(g); }
  };
  walk(f);
  return out;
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

/** "p is true and q is false", or "p is true, q is false, and r is true", in HTML. */
export function rowWords(vars: string[], values: Record<string, boolean>): string {
  const items = vars.map(v => `<i>${v}</i> is ${values[v] ? "true" : "false"}`);
  if (items.length <= 2) return items.join(" and ");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export type Check = "tautology" | "satisfiable" | "equivalent";

/** A sentence below the table (HTML), the row it names (or null), and whether the property it checks holds. */
export interface Conclusion { html: string; row: number | null; holds: boolean }

/**
 * A sentence (HTML, with the formula as `name`) that says whether the formula is a tautology or satisfiable, naming the
 * first row that shows it, and that row (or null, when every row shows it).
 */
export function checkSentence(check: "tautology" | "satisfiable", results: boolean[], rows: Record<string, boolean>[], vars: string[], name: string): Conclusion {
  const wanted = check === "satisfiable";
  const row = results.indexOf(wanted);
  const word = wanted ? "true" : "false";
  const noRow = vars.length === 0 ? `The ${name} is ${!wanted ? "true" : "false"}` : `Every row gives ${!wanted ? "true" : "false"}`;
  if (check === "tautology") {
    if (row < 0) return { html: `${noRow}, so ${name} is a tautology.`, row: null, holds: true };
    return { html: `${describeRow(rows[row], vars)} gives ${word}, so ${name} is not a tautology.`, row, holds: false };
  }
  if (row < 0) return { html: `${noRow}, so ${name} is not satisfiable.`, row: null, holds: false };
  return { html: `${describeRow(rows[row], vars)} gives ${word}, so ${name} is satisfiable.`, row, holds: true };
}

/**
 * For a formula A ⟺ B, a sentence that says whether A and B are equivalent (with `name` giving each side's HTML): the
 * first row where they differ, with their values there, or that they agree in every row. Null for other formulas.
 */
export function equivalenceSentence(f: Formula, rows: Record<string, boolean>[], vars: string[], name: (g: Formula) => string): Conclusion | null {
  if (f.kind !== "iff") return null;
  const a = name(f.left), b = name(f.right);
  const row = rows.findIndex(values => evaluate(f.left, values) !== evaluate(f.right, values));
  if (row < 0) {
    const where = vars.length === 0 ? "" : " in every row";
    return { html: `${a} and ${b} have the same value${where}, so they are equivalent.`, row: null, holds: true };
  }
  const word = (g: Formula) => (evaluate(g, rows[row]) ? "true" : "false");
  const values = `${a} is ${word(f.left)} and ${b} is ${word(f.right)}`;
  const where = vars.length === 0 ? values : `In the row where ${rowWords(vars, rows[row])}, ${values}`;
  return { html: `${where}, so ${a} and ${b} are not equivalent.`, row, holds: false };
}

function describeRow(values: Record<string, boolean>, vars: string[]): string {
  return vars.length === 0 ? "The formula" : `The row where ${rowWords(vars, values)}`;
}

// ⋘──────── The figure ────────⋙

/** The colors of "true" and "false" in the formula's column: equally dark, so neither looks more important. Red beside
 * green is fine here: the words say which value it is, so readers who can't tell the colors apart lose nothing. */
// Okabe–Ito bluish green (#009E73) darkened to the relative luminance of DARK_RED (about 0.10), keeping its hue.
const TRUE_COLOR = '#00674A';
const FALSE_COLOR = DARK_RED;
/** The color of the letters' values: the menus that pick them and the highlight of the table's row for them. */
const LETTER_COLOR = OKABE_ITO.blue;

export const truthTable: Widget = env => {
  const p = env.params;
  const maxVars = Number(p.max_vars ?? 4);
  const steps = p.steps !== false;
  const checks = (Array.isArray(p.checks) ? p.checks : p.checks ? [p.checks] : []).filter((c): c is Check => c === "tautology" || c === "satisfiable" || c === "equivalent");
  const noun = p.noun === "statement" ? "statement" : "formula";
  const formula = String(p.formula ?? "p ∧ ¬q");
  const pick = p.pick !== false;
  // The values the reader picked, kept for each letter while the formula changes.
  const picked: Record<string, boolean> = {};
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  box.style.setProperty("--true-color", TRUE_COLOR);
  box.style.setProperty("--false-color", FALSE_COLOR);
  box.style.setProperty("--letter-color", LETTER_COLOR);
  // With `pick`: above the table, a menu for the value of each letter, then the formula's value for those values.
  const picker = document.createElement("div");
  picker.className = "dict-figure__pick";
  picker.hidden = true;
  const menus = document.createElement("div");
  menus.className = "dict-figure__pick-menus";
  const result = document.createElement("p");
  result.className = "dict-figure__pick-result";
  result.setAttribute("aria-live", "polite");
  picker.append(menus, result);
  head.after(picker);
  let rerender = () => {};
  // Clicking a row of the table picks its values.
  box.addEventListener("click", e => {
    const row = pick ? (e.target as HTMLElement).closest<HTMLElement>("tr[data-values]") : null;
    if (!row) return;
    Object.assign(picked, JSON.parse(row.dataset.values!));
    rerender();
  });
  if (p.editable === false) {
    // The table's last column is headed by the formula, so the figure needs no row above the table.
    head.remove();
    render(() => formula);
    return () => {};
  }
  const field = textField(`The ${noun}`, formula, () => render(() => field.value), { width: "min(13em, 50vw)" });
  // Buttons that type the symbols of the connectives where the cursor is.
  const keys = document.createElement("span");
  keys.className = "dict-figure__keys";
  const insert = (text: string) => {
    const start = field.selectionStart ?? field.value.length, end = field.selectionEnd ?? start;
    field.setRangeText(text, start, end, "end");
    field.focus();
    render(() => field.value);
  };
  for (const [kind, words] of [["not", "not"], ["and", "and"], ["or", "or"], ["implies", "implies"], ["iff", "if and only if"]] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dict-figure__key-button";
    button.textContent = SYMBOL[kind];
    button.title = `Type ${SYMBOL[kind]} (${words})`;
    button.setAttribute("aria-label", `Type ${words}`);
    button.addEventListener("click", () => insert(kind === "not" ? SYMBOL.not : ` ${SYMBOL[kind]} `));
    keys.append(button);
  }
  for (const paren of ["(", ")"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dict-figure__key-button";
    button.textContent = paren;
    button.setAttribute("aria-label", `Type ${paren === "(" ? "an opening" : "a closing"} parenthesis`);
    button.addEventListener("click", () => insert(paren));
    keys.append(button);
  }
  head.append(headLabel(`${noun[0].toUpperCase()}${noun.slice(1)}:`), field, keys);

  /** Writes the table of the formula that `text` gives; `text` is read again when MathJax is ready. */
  function render(text: () => string) {
    const again = () => render(text);
    rerender = again;
    fillTex(head, again);
    const f = parseFormula(text());
    if ("error" in f) {
      setHTML(body, "");
      setHTML(note, f.error);
      picker.hidden = true;
      return;
    }
    const vars = variables(f);
    if (vars.length > maxVars) {
      setHTML(body, "");
      setHTML(note, `This figure writes truth tables with up to ${maxVars} letters (${2 ** maxVars} rows).`);
      picker.hidden = true;
      return;
    }
    const rows = assignments(vars);
    const columns: Formula[] = [...vars.map(name => ({ kind: "var", name }) as Formula), ...(steps ? parts(f) : [f]).filter(g => g.kind !== "var")];
    const results = rows.map(values => evaluate(f, values));
    const name = mathHTML(formulaTex(f), again);
    const sideName = (g: Formula) => mathHTML(formulaTex(g), again);
    const sentences = checks.flatMap(c => {
      const s = c === "equivalent" ? equivalenceSentence(f, rows, vars, sideName) : checkSentence(c, results, rows, vars, name);
      return s ? [s] : [];
    });
    const named = new Set(sentences.map(s => s.row).filter(r => r !== null));
    for (const v of vars) picked[v] ??= true;
    const chosen = pick && vars.length > 0 ? rowOf(vars, picked) : -1;
    const letterClass = (j: number) => j === vars.length - 1 ? "is-last-letter" : "";
    const th = columns.map((g, j) => {
      const classes = letterClass(j);
      return `<th scope="col"${classes ? ` class="${classes}"` : ""}>${mathHTML(formulaTex(g), again)}</th>`;
    }).join("");
    const tr = rows.map((values, r) => {
      const cells = columns.map((g, j) => {
        const v = evaluate(g, values);
        const classes = [letterClass(j), j === columns.length - 1 ? `is-result is-${v}` : ""].filter(Boolean).join(" ");
        return `<td${classes ? ` class="${classes}"` : ""}>${v ? "true" : "false"}</td>`;
      }).join("");
      const classes = [named.has(r) ? "is-named" : "", r === chosen ? "is-picked" : ""].filter(Boolean).join(" ");
      const data = pick ? ` data-values='${JSON.stringify(values)}'` : "";
      return `<tr${classes ? ` class="${classes}"` : ""}${data}>${cells}</tr>`;
    }).join("");
    // Below the menus, the table gets a heading, so that the two parts are clearly apart.
    const title = chosen < 0 ? "" : "<caption>Truth Table</caption>";
    setHTML(body, `<div class="dict-figure__table-scroll"><table class="dict-figure__truth-table">${title}<thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`);
    setHTML(note, sentences.map(s => `<span class="dict-figure__conclusion is-${s.holds}">${s.html}</span>`).join(""));
    if (chosen < 0) picker.hidden = true;
    else showPicker(vars, f, again);
  }

  /** Shows a menu for the value of each letter, set to its picked value, then the formula's value for those values. */
  function showPicker(vars: string[], f: Formula, again: () => void) {
    // The menus are made again only when the letters change, so that a menu keeps the keyboard's focus.
    if (menus.dataset.letters !== vars.join(" ")) {
      menus.dataset.letters = vars.join(" ");
      menus.replaceChildren(...vars.map(v => {
        const label = document.createElement("label");
        label.className = "dict-figure__pick-letter";
        const words = document.createElement("span");
        words.append("Value of ", texSpan(v), ":");
        const select = document.createElement("select");
        select.className = "dict-figure__field dict-figure__pick-menu";
        select.style.setProperty("--number-color", LETTER_COLOR);
        select.dataset.letter = v;
        select.setAttribute("aria-label", `Value of ${v}`);
        select.add(new Option("true", "true"));
        select.add(new Option("false", "false"));
        select.addEventListener("change", () => { picked[v] = select.value === "true"; rerender(); });
        label.append(words, select);
        return label;
      }));
    }
    fillTex(menus, again);
    for (const select of menus.querySelectorAll<HTMLSelectElement>("select[data-letter]")) select.value = String(picked[select.dataset.letter!]);
    const value = evaluate(f, picked);
    // In the format of the menus' lines: "Value of ¬p: false", with the value in a box like a menu's, which can't change.
    setHTML(result, `Value of ${mathHTML(formulaTex(f), again)}: <span class="dict-figure__pick-value is-${value}">${value ? "true" : "false"}</span>`);
    picker.hidden = false;
  }
  render(() => field.value);
  return () => {};
};
