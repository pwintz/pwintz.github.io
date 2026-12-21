// ╭───────────────────────────────────────────────────────────────╮
// │                   The factorial n!, worked out                 │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing, like permutation_count.ts: the reader types n in a box in front of the "!" of n!, and the figure works out
// n! as the product 1 · 2 · 3 ⋯ n (with "\cdots" in place of the middle factors when there are many) and its value.
// The value of n is in one color, in the box and wherever it appears in the calculation (as the last factor and as the
// number of factors). For n = 0, the box gives 0! = 1, a product with no factors.
//
// Params:
//   n:      the number at the start (default 4).
//   max_n:  the largest n the figure works out (default 20).

import { integerChars, keepNumberChars } from "../common/number_input";
import { mathHTML } from "../common/mathjax";
import { FigureEnv, Widget, texColor } from "./widget";
import { N_COLOR, factorialBig, numberTex, parseWhole } from "./permutation_count";

// ⋘──────── The calculation ────────⋙

/** The largest n whose factors are all written out; larger ones have "\cdots" in place of the middle factors. */
export const MAX_ALL_FACTORS = 6;

/** The factors 1, 2, 3, …, n of n! as TeX, with the last one (n) given to `last` (to color it). */
export function factorialFactorsTex(n: number, last: (t: string) => string = t => t): string {
  const factor = (i: number) => (i === n ? last(String(i)) : String(i));
  if (n <= MAX_ALL_FACTORS) return Array.from({ length: n }, (_, i) => factor(i + 1)).join(" \\cdot ");
  return `1 \\cdot 2 \\cdot 3 \\cdots ${factor(n - 1)} \\cdot ${factor(n)}`;
}

/**
 * Lines of TeX that work out n!, with n colored by `color`: the product of the n factors (under a brace that counts
 * them, once there are "\cdots"), then the value. Each line is the right side of an equation, starting with "=", to
 * follow n! (which the figure writes once, with its box).
 */
export function factorialCalc(n: number, color: (t: string) => string = t => t): string[] {
  const value = numberTex(factorialBig(n));
  if (n === 0) return [`= 1 \\quad \\text{(a product with no factors)}`];
  if (n === 1) return ["= 1"];
  const factors = factorialFactorsTex(n, color);
  if (n <= MAX_ALL_FACTORS) return [`= ${factors} = ${value}`];
  // The value goes on a line of its own, so that the lines fit in the box.
  return [`= \\underbrace{${factors}}_{${color(String(n))} \\text{ factors}}`, `= ${value}`];
}

/** What is wrong with a typed value of n (as HTML), or null when it is a whole number at most maxN. */
export function factorialInputProblem(nText: string, maxN: number): string | null {
  const n = parseWhole(nText);
  if (n === null) return "Type a whole number for <i>n</i>.";
  if (n > maxN) return `This figure works out <i>n</i> up to ${maxN}.`;
  return null;
}

// ⋘──────── The figure ────────⋙

export const factorialWidget: Widget = (env: FigureEnv) => {
  const p = env.params;
  const maxN = Number(p.max_n ?? 20);
  // Nothing is drawn, so the canvas is left out.
  env.canvas.style.display = "none";
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__worked";
  env.figure.querySelector(".dict-figure__stage")!.append(box);

  // The box to type n, in front of the "!", on the first line; the right sides of the equations, each starting with
  // "=", lined up on the right (the same grid as permutation_count.ts).
  const head = document.createElement("div");
  head.className = "dict-figure__formula-inputs";
  const bang = document.createElement("span");
  const nField = document.createElement("input");
  Object.assign(nField, { type: "text", inputMode: "numeric", value: String(p.n ?? 4), autocomplete: "off" });
  nField.setAttribute("aria-label", "n, the number whose factorial is worked out");
  nField.style.setProperty("--number-color", N_COLOR);
  keepNumberChars(nField, integerChars);
  nField.addEventListener("input", render);
  head.append(nField, bang);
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

  // The last calculation shown, kept (hidden) while the box is blank or holds no number, so that n! keeps its place.
  let lastCalc: string[] = [];

  function render() {
    // Until MathJax is ready, mathHTML gives hidden placeholders, and calls render again once it is.
    bang.innerHTML = mathHTML("!", render);
    const problem = factorialInputProblem(nField.value, maxN);
    if (!problem) lastCalc = factorialCalc(parseWhole(nField.value)!, t => texColor(N_COLOR, t));
    // Below the first line, the left column is empty.
    const hide = problem ? ' style="visibility: hidden" aria-hidden="true"' : "";
    const html = lastCalc.map((line, i) => `${i ? "<div></div>" : ""}<div${hide}>${mathHTML(`\\displaystyle ${line}`, render)}</div>`).join("");
    if (lines.dataset.html !== html) {
      lines.dataset.html = html;
      lines.innerHTML = html;
    }
    const words = problem ?? "";
    note.hidden = !words;
    if (note.dataset.html !== words) {
      note.dataset.html = words;
      note.innerHTML = words;
    }
  }
  render();
  // Nothing is drawn on the canvas.
  return () => {};
};
