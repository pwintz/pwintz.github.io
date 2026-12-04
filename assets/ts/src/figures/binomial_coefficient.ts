// ╭───────────────────────────────────────────────────────────────╮
// │        The binomial coefficient (n choose k), worked out      │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing, like permutation_count.ts: the reader types n and k in boxes stacked inside the parentheses of the
// binomial coefficient, n above k, and the figure works out the binomial coefficient two ways, as n! / (k! (n − k)!) and
// as P(n, k) / k!. The value of n is in one color and the value of k in another, in the boxes and wherever they appear
// in the calculation. For k > n, the box says that the binomial coefficient is undefined, and why.
//
// Params:
//   n, k:   the numbers at the start (default 7 and 3).
//   max_n:  the largest n the figure works out (default 30).

import { MAX_WRITTEN_FACTORIAL, NKColor, countFigure, factorialBig, factorsTex, numberTex, permutationCount } from "./permutation_count";
import { Widget } from "./widget";

const plain: NKColor = { n: t => t, k: t => t };

/** The binomial coefficient n! / (k! (n − k)!), exactly. */
export function binomialCoefficient(n: number, k: number): bigint {
  return permutationCount(n, k) / factorialBig(k);
}

/** The product k (k − 1) ⋯ 1 as TeX (k!, written out), or 1 for k = 0. */
function factorialFactorsTex(k: number): string {
  return k === 0 ? "1" : factorsTex(k, k);
}

/**
 * Lines of TeX that work out the binomial coefficient, with n and k colored by `n` and `k`: first as
 * n! / (k! (n − k)!), like the definition, and then as P(n, k) / k!. Each line is the right side of an equation, starting
 * with "=", to follow the binomial coefficient (which the figure writes once, with its boxes).
 */
export function binomialCalc(n: number, k: number, color: NKColor = plain): string[] {
  if (k > n) return ["= \\text{undefined}"];
  const N = color.n, K = color.k;
  const value = numberTex(binomialCoefficient(n, k));
  const lines: string[] = [];
  const fraction = `\\frac{${N(String(n))}!}{${K(String(k))}! \\, (${N(String(n))} - ${K(String(k))})!} = \\frac{${n}!}{${k}! \\, ${n - k}!}`;
  // The factorials written out as numbers go on a line of their own, so that the lines fit in the box.
  if (n <= MAX_WRITTEN_FACTORIAL) {
    lines.push(`= ${fraction}`, `= \\frac{${numberTex(factorialBig(n))}}{${numberTex(factorialBig(k))} \\cdot ${numberTex(factorialBig(n - k))}} = ${value}`);
  } else lines.push(`= ${fraction} = ${value}`);
  // P(n, k) / k!, with the factors of P(n, k) and of k! written out, and then their values.
  const p = `\\frac{P(${N(String(n))}, ${K(String(k))})}{${K(String(k))}!}`;
  const factors = k === 0 ? "\\frac{1}{1}" : `\\frac{${factorsTex(n, k)}}{${factorialFactorsTex(k)}}`;
  if (k <= 1) lines.push(`= ${p} = ${factors} = ${value}`);
  else lines.push(`= ${p} = ${factors}`, `= \\frac{${numberTex(permutationCount(n, k))}}{${numberTex(factorialBig(k))}} = ${value}`);
  return lines;
}

/**
 * Why the binomial coefficient is undefined for k > n, as pieces of text and TeX (in the order they are read, text
 * first), or null when it is defined.
 */
export function binomialUndefinedReason(n: number, k: number, color: NKColor = plain): { text: string[]; tex: string[] } | null {
  if (k <= n) return null;
  const N = color.n, K = color.k;
  return {
    text: ["The binomial coefficient ", " is defined only when ", ", because ", " different objects can't be chosen from only ", " objects."],
    tex: [`\\binom{${N(String(n))}}{${K(String(k))}}`, `${K("k")} \\leq ${N("n")}`, K(String(k)), N(String(n))],
  };
}

export const binomialCoefficientWidget: Widget = env =>
  countFigure(env, {
    headClass: "dict-figure__formula-inputs--binomial",
    head: (nField, kField, tex) => {
      // n above k, between tall parentheses.
      const stack = document.createElement("span");
      stack.className = "dict-figure__input-stack";
      stack.append(nField, kField);
      return [tex("\\left(\\vphantom{\\begin{matrix} 0 \\\\ 0 \\\\ 0 \\end{matrix}}\\right."), stack, tex("\\left.\\vphantom{\\begin{matrix} 0 \\\\ 0 \\\\ 0 \\end{matrix}}\\right)")];
    },
    calc: binomialCalc,
    reason: binomialUndefinedReason,
  });
