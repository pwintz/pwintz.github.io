// ╭───────────────────────────────────────────────────────────────╮
// │        Simple functions below a function, and their integrals   │
// ╰───────────────────────────────────────────────────────────────╯
// The math of the lebesgue-integral figure (lebesgue_integral.ts), with no drawing. A simple function s has the values
// c_1 < c_2 < … < c_n, and s(x) is the largest of them that is at most f(x), or 0 if f(x) is less than all of them. The
// set A_k, where s has the value c_k, is a union of intervals.

import { OKABE_ITO } from "../common/scene3d";
import { signPieces } from "./functions";
import { fixed, texColor } from "./widget";

/** The color of the chosen value c_k and its set A_k. */
export const CHOSEN = OKABE_ITO.vermillion;

export interface LebesgueFn {
  f(x: number): number;
  tex: string;
  /** The interval on which f is defined (without 0 if f is unbounded there), and its condition on x in TeX. */
  from: number; to: number; domain: string;
  /** The integral of f. */
  total: number; totalTex: string;
  /** n values for s, spread out so that the integral of s approaches that of f as n grows. */
  values(n: number): number[];
  /** The top of the plot, and the steps between the ticks of its axes. */
  top: number; xStep: number; yStep: number;
}

const even = (max: number) => (n: number) => Array.from({ length: n }, (_, k) => (max * k) / n);

export const LEBESGUE = {
  "square": {
    f: x => x * x, tex: "x^2", from: 0, to: 1, domain: "0 \\leq x \\leq 1", total: 1 / 3, totalTex: "\\frac{1}{3}",
    values: even(1), top: 1.12, xStep: 0.2, yStep: 0.5,
  },
  "sine-squared": {
    f: x => Math.sin(x) ** 2, tex: "\\sin^2(x)", from: 0, to: 2 * Math.PI, domain: "0 \\leq x \\leq 2\\pi", total: Math.PI, totalTex: "\\pi",
    values: even(1), top: 1.12, xStep: 1, yStep: 0.5,
  },
  // Values in a constant ratio reach the high part of the graph, near 0, with few of them.
  "one-over-sqrt-x": {
    f: x => 1 / Math.sqrt(x), tex: "\\frac{1}{\\sqrt{x}}", from: 0, to: 1, domain: "0 < x \\leq 1", total: 2, totalTex: "2",
    values: n => Array.from({ length: n }, (_, k) => (1 + Math.max(Math.log(n), 0.7) / n) ** k), top: 5, xStep: 0.2, yStep: 1,
  },
} satisfies Record<string, LebesgueFn>;
export type LebesgueName = keyof typeof LEBESGUE;

/** The functions that the reader can choose: those that `keys` (the figure's `functions` param) lists, or all of them. */
export function lebesgueNames(keys: unknown): LebesgueName[] {
  const listed = Array.isArray(keys) ? keys.map(String).filter((k): k is LebesgueName => k in LEBESGUE) : [];
  return listed.length ? listed : Object.keys(LEBESGUE) as LebesgueName[];
}

/** A part of the domain where s has the value c[k], or 0 if k is −1. */
export interface Piece { x0: number; x1: number; k: number }

/** The pieces of the domain, from left to right, for the values `c` in increasing order. */
export function pieces(g: LebesgueFn, c: number[]): Piece[] {
  const cuts = new Set([g.from, g.to]);
  for (const value of c) for (const piece of signPieces(x => g.f(x) - value, g.from, g.to, 600)) cuts.add(piece.x0).add(piece.x1);
  const at = [...cuts].sort((a, b) => a - b), out: Piece[] = [];
  for (let i = 0; i + 1 < at.length; i++) {
    const y = g.f((at[i] + at[i + 1]) / 2), k = c.filter(value => value <= y).length - 1, last = out[out.length - 1];
    if (last?.k === k) last.x1 = at[i + 1]; else out.push({ x0: at[i], x1: at[i + 1], k });
  }
  return out;
}

/** The measures of A_1, …, A_n: the total lengths of their pieces. */
export const measures = (c: number[], parts: Piece[]): number[] =>
  c.map((_, k) => parts.reduce((sum, p) => sum + (p.k === k ? p.x1 - p.x0 : 0), 0));

/** The integral of s. */
export const integralOf = (c: number[], mu: number[]): number => c.reduce((sum, value, k) => sum + value * mu[k], 0);

/** The value c[k] moved to `to`, or as near to it as its neighbors, 0, and `max` allow. */
export function moveValue(c: number[], k: number, to: number, max: number): number[] {
  const gap = 0.01, lo = k > 0 ? c[k - 1] + gap : 0, hi = k < c.length - 1 ? c[k + 1] - gap : max;
  return c.map((value, i) => (i === k ? Math.max(lo, Math.min(hi, to)) : value));
}

/** The integral of s as a sum, its value, and the integral of f above it. The term of the chosen value is in its color. */
export function lebesgueLines(g: LebesgueFn, c: number[], mu: number[], chosen: number): string[] {
  const n = c.length, shown = n <= 4 ? c.map((_, k) => k) : [...new Set([0, chosen, n - 1])].sort((a, b) => a - b);
  let sum = "";
  shown.forEach((k, i) => {
    const term = `${fixed(c[k])}(${fixed(mu[k])})`;
    if (i > 0) sum += k > shown[i - 1] + 1 ? " + \\cdots + " : " + ";
    sum += k === chosen ? texColor(CHOSEN, term) : term;
  });
  return [
    `\\displaystyle \\int s \\, \\diff{\\mu} = \\sum_{k=1}^{${n}} c_k \\, \\mu(A_k)`,
    `\\displaystyle \\quad \\approx ${sum} \\approx ${fixed(integralOf(c, mu))}`,
    `\\displaystyle \\int f \\, \\diff{\\mu} = ${g.totalTex}${g.total === Math.round(g.total) ? "" : ` \\approx ${fixed(g.total)}`}`,
  ];
}
