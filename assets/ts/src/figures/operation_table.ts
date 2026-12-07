// ╭───────────────────────────────────────────────────────────────╮
// │   The table of an operation modulo n, and its properties       │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): menus in a sentence choose a set ({0, 1, …, n − 1}, or its nonzero elements), an operation
// (addition, subtraction, or multiplication modulo n), and n, and the figure writes the operation's table, with a row
// for each a and a column for each b holding a ∗ b. Sentences below the table check properties of the operation, each
// with the entries of the table that show it: closure (whether it is a binary operation on the set), associativity,
// commutativity, an identity element (whose cells are tinted), inverses, and whether the set is a group.
//
// Params:
//   n:       the modulus at the start (default 5; the menu goes from 2 to 12).
//   op:      add (default), subtract, or multiply.
//   set:     all (default), the numbers 0, 1, …, n − 1, or nonzero, the numbers 1, …, n − 1.
//   checks:  the properties to check, in this order: any of closed, associative, commutative, identity, inverses, group
//            (default [identity, inverses]).
//   fixed:   the menus to leave out, so the reader can't change them, such as [op] for an example about one operation:
//            any of set, op, n, or true for all three (default []). A fixed operation is named in words ("with
//            multiplication modulo 6").
//   ops:     the operations in the operation menu (default [add, subtract, multiply]), such as [add, multiply] for an
//            example about a ring.

import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { Widget } from "./widget";
import { fillTex, setHTML, workedBox } from "./worked";

export type Op = "add" | "subtract" | "multiply";
export type Check = "closed" | "associative" | "commutative" | "identity" | "inverses" | "group";
export const CHECKS: readonly Check[] = ["closed", "associative", "commutative", "identity", "inverses", "group"];

/** The operation's symbol in TeX. */
export const OP_TEX: Record<Op, string> = { add: "+", subtract: "-", multiply: "\\cdot" };
const OP_WORDS: Record<Op, string> = { add: "addition", subtract: "subtraction", multiply: "multiplication" };

/** a ∗ b modulo n, from 0 to n − 1. */
export function operate(op: Op, a: number, b: number, n: number): number {
  const v = op === "add" ? a + b : op === "subtract" ? a - b : a * b;
  return ((v % n) + n) % n;
}

/**
 * The calculation of a ∗ b modulo n, as plain text for a cell's hover text: "3 · 4 = 12 mod 6 = 0", or "2 · 2 = 4" when
 * the result is already from 0 to n − 1.
 */
export function cellCalculation(op: Op, a: number, b: number, n: number): string {
  const symbol = { add: "+", subtract: "−", multiply: "·" }[op];
  const raw = op === "add" ? a + b : op === "subtract" ? a - b : a * b;
  const num = (v: number) => (v < 0 ? `−${-v}` : String(v));
  const value = operate(op, a, b, n);
  return raw === value ? `${a} ${symbol} ${b} = ${num(raw)}` : `${a} ${symbol} ${b} = ${num(raw)} mod ${n} = ${value}`;
}

/** The elements of the set. */
export const elementsOf = (n: number, set: "all" | "nonzero") => Array.from({ length: n }, (_, i) => i).filter(x => set === "all" || x !== 0);

/** The set in TeX: {0, 1, 2, 3, 4}, or {0, 1, …, 11} when it is long. */
export function setTex(elements: number[]): string {
  const shown = elements.length <= 7 ? elements.join(", ") : `${elements[0]}, ${elements[1]}, \\dots, ${elements[elements.length - 1]}`;
  return `\\{${shown}\\}`;
}

export interface Facts {
  /** A pair whose result is outside the set, or null when the operation is closed. */
  outside: [number, number] | null;
  /** A triple with (a ∗ b) ∗ c ≠ a ∗ (b ∗ c), or null. */
  notAssociative: [number, number, number] | null;
  /** A pair with a ∗ b ≠ b ∗ a, or null. */
  notCommutative: [number, number] | null;
  /** The identity element, or null. */
  identity: number | null;
  /** The inverse of each element (null for an element without one), when there is an identity. */
  inverses: Map<number, number | null>;
}

/** The properties of the operation on the set (the first counterexample found, in the order of the table). */
export function factsOf(op: Op, n: number, elements: number[]): Facts {
  const f = (a: number, b: number) => operate(op, a, b, n);
  const inSet = new Set(elements);
  let outside: [number, number] | null = null;
  let notCommutative: [number, number] | null = null;
  let notAssociative: [number, number, number] | null = null;
  for (const a of elements) for (const b of elements) {
    if (!outside && !inSet.has(f(a, b))) outside = [a, b];
    if (!notCommutative && f(a, b) !== f(b, a)) notCommutative = [a, b];
    for (const c of elements) if (!notAssociative && f(f(a, b), c) !== f(a, f(b, c))) notAssociative = [a, b, c];
  }
  const identity = elements.find(e => elements.every(a => f(e, a) === a && f(a, e) === a)) ?? null;
  const inverses = new Map<number, number | null>();
  if (identity !== null) for (const a of elements) inverses.set(a, elements.find(b => f(a, b) === identity && f(b, a) === identity) ?? null);
  return { outside, notAssociative, notCommutative, identity, inverses };
}

/** A sentence (HTML, with TeX typeset by `tex`) about one property, with the entries of the table that show it. */
export function checkSentence(check: Check, op: Op, n: number, elements: number[], facts: Facts, tex: (t: string) => string): string {
  const s = OP_TEX[op];
  const f = (a: number, b: number) => operate(op, a, b, n);
  const name = tex(s);
  const set = tex(setTex(elements));
  const { outside, notAssociative, notCommutative, identity, inverses } = facts;
  switch (check) {
    case "closed":
      if (!outside) return `Every entry of the table is in ${set}, so ${name} is a binary operation on ${set}.`;
      return `The entry ${tex(`${outside[0]} ${s} ${outside[1]} = ${f(...outside)}`)} is not in ${set}, so ${name} is not a binary operation on ${set}.`;
    case "associative": {
      if (!notAssociative) return `${tex(`(a ${s} b) ${s} c = a ${s} (b ${s} c)`)} for each of the ${elements.length ** 3} choices of ${tex("a")}, ${tex("b")}, and ${tex("c")}, so ${name} is associative.`;
      const [a, b, c] = notAssociative;
      return `${tex(`(${a} ${s} ${b}) ${s} ${c} = ${f(a, b)} ${s} ${c} = ${f(f(a, b), c)}`)}, but ${tex(`${a} ${s} (${b} ${s} ${c}) = ${a} ${s} ${f(b, c)} = ${f(a, f(b, c))}`)}, so ${name} is not associative.`;
    }
    case "commutative": {
      if (!notCommutative) return `The table is symmetric across its diagonal: ${tex(`a ${s} b = b ${s} a`)} for every ${tex("a")} and ${tex("b")}, so ${name} is commutative.`;
      const [a, b] = notCommutative;
      return `${tex(`${a} ${s} ${b} = ${f(a, b)}`)}, but ${tex(`${b} ${s} ${a} = ${f(b, a)}`)}, so ${name} is not commutative.`;
    }
    case "identity":
      if (identity !== null) return `The row and the column of ${tex(String(identity))} repeat the elements in order: ${tex(`${identity} ${s} a = a ${s} ${identity} = a`)} for every ${tex("a")}, so ${tex(String(identity))} is an identity element.`;
      return `No row and column both repeat the elements in order, so ${name} has no identity element.`;
    case "inverses": {
      if (identity === null) return `With no identity element, no element has an inverse.`;
      const missing = elements.find(a => inverses.get(a) === null);
      if (missing !== undefined) return `The row of ${tex(String(missing))} has no ${tex(String(identity))} in it, so ${tex(String(missing))} has no inverse.`;
      const pairs = elements.map(a => tex(`${a} ${s} ${inverses.get(a)} = ${identity}`));
      return `Each row has the identity ${tex(String(identity))} in it, so every element has an inverse: ${pairs.join(", ")}.`;
    }
    case "group": {
      const reasons = [
        outside ? `${name} is not a binary operation on it` : "",
        notAssociative ? `${name} is not associative` : "",
        identity === null ? "there is no identity element" : "",
        identity !== null && [...inverses.values()].includes(null) ? "some element has no inverse" : "",
      ].filter(Boolean);
      if (reasons.length === 0) return `So ${set} with ${OP_WORDS[op]} modulo ${tex(String(n))} is a group.`;
      return `So ${set} with ${OP_WORDS[op]} modulo ${tex(String(n))} is not a group, because ${reasons.join(" and ")}.`;
    }
  }
}

// ⋘──────── The figure ────────⋙

const IDENTITY_COLOR = OKABE_ITO.bluishGreen;
const OUTSIDE_COLOR = OKABE_ITO.vermillion;

export const operationTable: Widget = env => {
  const p = env.params;
  let n = Math.min(12, Math.max(2, Number(p.n ?? 5)));
  let op: Op = p.op === "subtract" || p.op === "multiply" ? p.op : "add";
  let set: "all" | "nonzero" = p.set === "nonzero" ? "nonzero" : "all";
  const checks = (Array.isArray(p.checks) ? p.checks : ["identity", "inverses"]).filter((c): c is Check => CHECKS.includes(c as Check));
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  box.style.setProperty("--identity-color", IDENTITY_COLOR);
  box.style.setProperty("--outside-color", OUTSIDE_COLOR);

  // The sentence with the menus: "The set [{0, 1, …, 4}] with [+] modulo [5]."
  const menu = (label: string, options: [string, string][], value: string, change: (v: string) => void) => {
    const select = document.createElement("select");
    select.className = "dict-figure__field";
    select.setAttribute("aria-label", label);
    for (const [v, text] of options) select.add(new Option(text, v, v === value, v === value));
    select.addEventListener("change", () => { change(select.value); render(); });
    return select;
  };
  const setMenu = menu("The set", [["all", ""], ["nonzero", ""]], set, v => { set = v as "all" | "nonzero"; });
  const allOps: [Op, string][] = [["add", "+"], ["subtract", "−"], ["multiply", "·"]];
  const ops = Array.isArray(p.ops) ? allOps.filter(([o]) => (p.ops as unknown[]).includes(o)) : allOps;
  const opMenu = menu("The operation", ops, op, v => { op = v as Op; });
  const nMenu = menu("The modulus n", Array.from({ length: 11 }, (_, i) => [String(i + 2), String(i + 2)]), String(n), v => { n = Number(v); });
  const sentence = document.createElement("span");
  sentence.className = "dict-figure__worked-sentence";
  // A fixed choice is plain text in place of its menu.
  const fixed = p.fixed === true ? ["set", "op", "n"] : Array.isArray(p.fixed) ? p.fixed.map(String) : [];
  const setPart: Node = fixed.includes("set") ? document.createTextNode("") : setMenu;
  const opPart: Node = fixed.includes("op") ? document.createTextNode(OP_WORDS[op]) : opMenu;
  const nPart: Node = fixed.includes("n") ? document.createTextNode(String(n)) : nMenu;
  sentence.append("The set ", setPart, " with ", opPart, " modulo ", nPart);
  head.append(sentence);

  function render() {
    fillTex(head, render);
    // The set menu names the sets for this n.
    const sets = { all: elementsOf(n, "all"), nonzero: elementsOf(n, "nonzero") };
    setMenu.options[0].text = `{${sets.all.length <= 4 ? sets.all.join(", ") : `0, 1, …, ${n - 1}`}}`;
    setMenu.options[1].text = `{${sets.nonzero.length <= 3 ? sets.nonzero.join(", ") : `1, 2, …, ${n - 1}`}}`;
    if (setPart !== setMenu) setPart.textContent = setMenu.options[setMenu.selectedIndex].text;
    const elements = sets[set];
    const facts = factsOf(op, n, elements);
    const tex = (t: string) => mathHTML(t, render);
    const inSet = new Set(elements);
    const head_ = `<th scope="col" class="is-corner">${tex(OP_TEX[op])}</th>${elements.map(b => `<th scope="col">${tex(String(b))}</th>`).join("")}`;
    const rows = elements.map(a => {
      const cells = elements.map(b => {
        const v = operate(op, a, b, n);
        const cls = !inSet.has(v) ? "is-outside" : v === facts.identity ? "is-identity" : "";
        // Hovering over a cell shows its calculation, such as "3 · 4 = 12 mod 6 = 0".
        return `<td${cls ? ` class="${cls}"` : ""} title="${cellCalculation(op, a, b, n)}">${v}</td>`;
      }).join("");
      return `<tr><th scope="row">${tex(String(a))}</th>${cells}</tr>`;
    }).join("");
    setHTML(body, `<div class="dict-figure__table-scroll"><table class="dict-figure__op-table" aria-label="The table of the operation: the entry in the row of a and the column of b is a ${OP_WORDS[op]} b modulo ${n}"><thead><tr>${head_}</tr></thead><tbody>${rows}</tbody></table></div>`);
    setHTML(note, checks.map(c => `<span class="dict-figure__line">${checkSentence(c, op, n, elements, facts, tex)}</span>`).join(""));
  }
  render();
  return () => {};
};
