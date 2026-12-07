// ╭───────────────────────────────────────────────────────────────╮
// │        The number of permutations P(n, k), worked out          │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (countFigure, also used by binomial_coefficient.ts): the reader types n and k in boxes inside the parentheses of P(n, k), and the figure works out P(n, k)
// two ways, as the product n (n − 1) ⋯ (n − k + 1) of k factors and as n! / (n − k)!. The value of n is in one color
// and the value of k in another, in the boxes and wherever they appear in the calculation (k as the number of factors). For k > n, the box
// says that P(n, k) is undefined, and why.
//
// Params:
//   n, k:   the numbers at the start (default 7 and 3).
//   max_n:  the largest n the figure works out (default 30).

import { integerChars, keepNumberChars } from "../common/number_input";
import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { FigureEnv, Widget, texColor } from "./widget";

export const N_COLOR = OKABE_ITO.blue;
export const K_COLOR = OKABE_ITO.vermillion;

// ⋘──────── The calculation ────────⋙

/** n!, exactly. */
export function factorialBig(n: number): bigint {
  let f = 1n;
  for (let i = 2n; i <= BigInt(n); i++) f *= i;
  return f;
}

/** P(n, k) = n (n − 1) ⋯ (n − k + 1), exactly. */
export function permutationCount(n: number, k: number): bigint {
  let p = 1n;
  for (let i = 0; i < k; i++) p *= BigInt(n - i);
  return p;
}

/** TeX for a whole number, with thin spaces between groups of three digits once it has five or more digits. */
export function numberTex(v: bigint | number): string {
  const s = String(v);
  return s.length < 5 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
}

/** The factors n, n − 1, …, n − k + 1 as TeX, with "\cdots" in place of the middle ones when there are more than 4. */
export function factorsTex(n: number, k: number, first: (t: string) => string = t => t): string {
  const factors = Array.from({ length: k }, (_, i) => String(n - i));
  factors[0] = first(factors[0]);
  if (k <= 4) return factors.join(" \\cdot ");
  return `${factors.slice(0, 2).join(" \\cdot ")} \\cdots ${factors.slice(-2).join(" \\cdot ")}`;
}

/**
 * The factors of P(n, k) in the form of the definition, n (n − 1) ⋯ (n − k + 1), as TeX: the first factors as numbers,
 * and the last as (n − k + 1) with n and k colored by `color`. With more than 3 factors, the middle ones are "\cdots".
 * With 2 factors, there is no middle: n · (n − 2 + 1). With 1, the only factor is both the first and the last, and is
 * written (n − 1 + 1).
 */
export function definitionFactorsTex(n: number, k: number, color = { n: (t: string) => t, k: (t: string) => t }): string {
  const last = `(${color.n(String(n))} - ${color.k(String(k))} + 1)`;
  if (k === 1) return last;
  if (k === 2) return `${color.n(String(n))} \\cdot ${last}`;
  if (k === 3) return `${color.n(String(n))} \\cdot ${n - 1} \\cdot ${last}`;
  return `${color.n(String(n))} \\cdot ${n - 1} \\cdots ${last}`;
}

/** The largest n whose n! is written out as a number in the calculation (larger ones stay as n!). */
export const MAX_WRITTEN_FACTORIAL = 12;

/**
 * Lines of TeX that work out P(n, k), with n and k colored by `n` and `k`: the product of k factors, written first like
 * the definition, n (n − 1) ⋯ (n − k + 1), and then as numbers; and n! / (n − k)!. Each line is the right side of an
 * equation, starting with "=", to follow P(n, k) (which the figure writes once, with its menus).
 */
export function permutationCalc(n: number, k: number, color = { n: (t: string) => t, k: (t: string) => t }): string[] {
  const N = color.n, K = color.k;
  const value = numberTex(permutationCount(n, k));
  const lines: string[] = [];
  if (k > n) return ["= \\text{undefined}"];
  if (k === 0) lines.push(`= 1 \\quad \\text{(a product of } ${K("0")} \\text{ factors)}`);
  else {
    const product = `\\underbrace{${definitionFactorsTex(n, k, color)}}_{${K(String(k))} \\text{ factor${k === 1 ? "" : "s"}}}`;
    // The numbers go on a line of their own, so that the lines fit in the box. With one factor, they are just the value.
    lines.push(`= ${product}`, `= ${k === 1 ? "" : `${factorsTex(n, k, N)} = `}${value}`);
  }
  const fraction = `\\frac{${N(String(n))}!}{(${N(String(n))} - ${K(String(k))})!} = \\frac{${n}!}{${n - k}!}`;
  // The factorials written out as numbers go on a line of their own, so that the lines fit in the box.
  if (n <= MAX_WRITTEN_FACTORIAL) lines.push(`= ${fraction}`, `= \\frac{${numberTex(factorialBig(n))}}{${numberTex(factorialBig(n - k))}} = ${value}`);
  else lines.push(`= ${fraction} = ${value}`);
  return lines;
}

/** A typed whole number, or null for other text. */
export const parseWhole = (text: string): number | null => (/^\s*\d+\s*$/.test(text) ? Number(text) : null);

/** What is wrong with typed values of n and k (as HTML), or null when both are whole numbers and n ≤ maxN. */
export function inputProblem(nText: string, kText: string, maxN: number): string | null {
  const n = parseWhole(nText);
  if (n === null) return "Type a whole number for <i>n</i>.";
  if (parseWhole(kText) === null) return "Type a whole number for <i>k</i>.";
  if (n > maxN) return `This figure works out <i>n</i> up to ${maxN}.`;
  return null;
}

/**
 * Why P(n, k) is undefined for k > n, as pieces of text and TeX (in the order they are read, text first), or null when
 * P(n, k) is defined.
 */
export function undefinedReason(n: number, k: number, color = { n: (t: string) => t, k: (t: string) => t }): { text: string[]; tex: string[] } | null {
  if (k <= n) return null;
  const N = color.n, K = color.k;
  return {
    text: ["The number of permutations ", " is defined only when ", ", because a list of ", " different objects can't be chosen from only ", " objects."],
    tex: [`P(${N(String(n))}, ${K(String(k))})`, `${K("k")} \\leq ${N("n")}`, K(String(k)), N(String(n))],
  };
}

// ⋘──────── The figure ────────⋙

/** Colors for n and k in TeX. */
export type NKColor = { n: (t: string) => string; k: (t: string) => string };

/** What a figure that works out a count of n and k needs (see countFigure). */
export interface CountFigureSpec {
  /** The formula around the boxes for n and k, as elements, given the boxes and a maker of TeX spans. */
  head: (nField: HTMLInputElement, kField: HTMLInputElement, tex: (t: string) => HTMLElement) => HTMLElement[];
  /** Lines of TeX that work out the count, each the right side of an equation, starting with "=". */
  calc: (n: number, k: number, color: NKColor) => string[];
  /** Why the count is undefined, as in undefinedReason, or null when it is defined. */
  reason: (n: number, k: number, color: NKColor) => { text: string[]; tex: string[] } | null;
  /** An extra class name for the line of boxes, for its own layout. */
  headClass?: string;
}

/**
 * A figure with no drawing that works out a count of n and k, such as P(n, k) or the binomial coefficient: the reader
 * types n and k in boxes inside the formula, and the figure works out the count below it. Params: n, k, max_n.
 */
export function countFigure(env: FigureEnv, spec: CountFigureSpec): () => void {
  const p = env.params;
  const maxN = Number(p.max_n ?? 30);
  // Nothing is drawn, so the canvas is left out.
  env.canvas.style.display = "none";
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__worked";
  env.figure.querySelector(".dict-figure__stage")!.append(box);

  // Boxes to type n and k, inside the formula, on the first line of the box. The box is a grid: the formula on the
  // left of the first line, and the right sides of the equations, each starting with "=", lined up on the right.
  // An explanation (why the count is undefined, or what is wrong with a typed number) goes below the grid, so that its
  // width doesn't spread the columns apart.
  const head = document.createElement("div");
  head.className = "dict-figure__formula-inputs" + (spec.headClass ? ` ${spec.headClass}` : "");
  const tex = (t: string) => {
    const span = document.createElement("span");
    span.dataset.tex = t;
    return span;
  };
  const field = (label: string, color: string, value: number) => {
    const input = document.createElement("input");
    Object.assign(input, { type: "text", inputMode: "numeric", value: String(value), autocomplete: "off" });
    input.setAttribute("aria-label", label);
    input.style.setProperty("--number-color", color);
    keepNumberChars(input, integerChars);
    input.addEventListener("input", render);
    return input;
  };
  // k can be larger than n, to show that the count is undefined then.
  const nField = field("n, the number of objects", N_COLOR, Number(p.n ?? 7));
  const kField = field("k, the number of objects chosen", K_COLOR, Number(p.k ?? 3));
  head.append(...spec.head(nField, kField, tex));
  const lines = document.createElement("div");
  lines.className = "dict-figure__worked-lines";
  lines.setAttribute("aria-live", "polite");
  const grid = document.createElement("div");
  grid.className = "dict-figure__worked-grid";
  grid.append(head, lines);
  const note = document.createElement("p");
  note.className = "dict-figure__note";
  note.setAttribute("aria-live", "polite");
  box.append(grid, note);

  // The last calculation shown, kept (hidden) while a box is blank or holds no number, so that the formula with the
  // boxes keeps its place instead of jumping to the middle of the figure.
  let lastCalc: string[] = [];

  function render() {
    // Until MathJax is ready, mathHTML gives hidden placeholders, and calls render again once it is.
    for (const span of head.querySelectorAll<HTMLElement>("[data-tex]")) span.innerHTML = mathHTML(span.dataset.tex!, render);
    const color = { n: (t: string) => texColor(N_COLOR, t), k: (t: string) => texColor(K_COLOR, t) };
    const problem = inputProblem(nField.value, kField.value, maxN);
    const n = parseWhole(nField.value) ?? 0, k = parseWhole(kField.value) ?? 0;
    if (!problem) lastCalc = spec.calc(n, k, color);
    // Below the first line, the left column is empty.
    const hide = problem ? ' style="visibility: hidden" aria-hidden="true"' : "";
    const html = lastCalc.map((line, i) => `${i ? "<div></div>" : ""}<div${hide}>${mathHTML(`\\displaystyle ${line}`, render)}</div>`).join("");
    if (lines.dataset.html !== html) {
      lines.dataset.html = html;
      lines.innerHTML = html;
    }
    const reason = problem ? null : spec.reason(n, k, color);
    const words = problem ?? (reason ? reason.text.map((t, i) => t + (i < reason.tex.length ? mathHTML(reason.tex[i], render) : "")).join("") : "");
    note.hidden = !words;
    if (note.dataset.html !== words) {
      note.dataset.html = words;
      note.innerHTML = words;
    }
  }
  render();
  // Nothing is drawn on the canvas.
  return () => {};
}

export const permutationCountWidget: Widget = env =>
  countFigure(env, {
    head: (nField, kField, tex) => [tex("P"), tex("("), nField, tex(","), kField, tex(")")],
    calc: permutationCalc,
    reason: undefinedReason,
  });
