// ╭───────────────────────────────────────────────────────────────╮
// │           Improper integrals as limits of integrals             │
// ╰───────────────────────────────────────────────────────────────╯
// The math of the improper-integral figure (improper_integral.ts), with no drawing: the functions, their integrals up to
// t (or from t), the limits of those integrals, and the calculation in TeX.

import { DARK_RED, SUM_VIOLET } from "../common/scene3d";
import { integrate } from "./functions";
import { clamp } from "./kit";
import { fixed, texColor, texNumber } from "./widget";

export const T_COLOR = SUM_VIOLET;

export interface Improper {
  /** f(x), and its TeX, in display style. */
  f(x: number): number;
  tex: string;
  /** The interval, as a condition on x in TeX. */
  domain: string;
  /** The endpoint a that stays, and whether f is defined there. The other endpoint is ∞, or 0 where f is unbounded. */
  a: number; closed: boolean;
  toward: "infinity" | "zero";
  /** The integral of f between a and t. */
  integral(t: number): number;
  /** The limit of the integral: a number, ∞, or null if there is none. */
  limit: number | null;
  limitTex: string;
  /** Where a sweep toward ∞ ends, far past the end of the axis, which grows with t. */
  far?: number;
  /** The parts of the axes that the plots show at first, with the steps between ticks: x (or t), f(x), and the integral. */
  x: [number, number, number]; y: [number, number, number]; out: [number, number, number];
}

const sinc = (x: number) => (x === 0 ? 1 : Math.sin(x) / x);

/** The integral of sin(x)/x from 0 to t: from a table with the step 0.05, plus the rest of the way to t. */
const SI = [0];
function sincIntegral(t: number): number {
  const k = Math.floor(t / 0.05);
  while (SI.length <= k) SI.push(SI[SI.length - 1] + integrate(sinc, (SI.length - 1) * 0.05, SI.length * 0.05, 4));
  return SI[k] + integrate(sinc, k * 0.05, t, 4);
}

export const IMPROPER = {
  "one-over-x-squared": {
    f: x => 1 / (x * x), tex: "\\frac{1}{x^2}", domain: "x \\geq 1", a: 1, closed: true, toward: "infinity",
    far: 1000, integral: t => 1 - 1 / t, limit: 1, limitTex: "1", x: [0, 20, 5], y: [0, 1.2, 0.5], out: [0, 1.3, 0.5],
  },
  "one-over-x": {
    f: x => 1 / x, tex: "\\frac{1}{x}", domain: "x \\geq 1", a: 1, closed: true, toward: "infinity",
    far: 1000, integral: Math.log, limit: Infinity, limitTex: "\\infty", x: [0, 20, 5], y: [0, 1.2, 0.5], out: [0, 3.4, 1],
  },
  "sinc": {
    f: sinc, tex: "\\frac{\\sin x}{x}", domain: "x > 0", a: 0, closed: false, toward: "infinity",
    far: 200, integral: sincIntegral, limit: Math.PI / 2, limitTex: "\\frac{\\pi}{2}", x: [0, 30, 5], y: [-0.4, 1.2, 0.5], out: [0, 2.1, 0.5],
  },
  "sine": {
    f: Math.sin, tex: "\\sin x", domain: "x \\geq 0", a: 0, closed: true, toward: "infinity",
    far: 200, integral: t => 1 - Math.cos(t), limit: null, limitTex: "", x: [0, 30, 5], y: [-1.25, 1.25, 1], out: [0, 2.3, 1],
  },
  "one-over-sqrt-x": {
    f: x => 1 / Math.sqrt(x), tex: "\\frac{1}{\\sqrt{x}}", domain: "0 < x \\leq 1", a: 1, closed: true, toward: "zero",
    integral: t => 2 - 2 * Math.sqrt(t), limit: 2, limitTex: "2", x: [-0.16, 1.06, 0.2], y: [0, 6, 2], out: [0, 2.6, 1],
  },
  "one-over-x-near-0": {
    f: x => 1 / x, tex: "\\frac{1}{x}", domain: "0 < x \\leq 1", a: 1, closed: true, toward: "zero",
    integral: t => -Math.log(t), limit: Infinity, limitTex: "\\infty", x: [-0.16, 1.06, 0.2], y: [0, 6, 2], out: [0, 7.5, 2],
  },
} satisfies Record<string, Improper>;
export type ImproperName = keyof typeof IMPROPER;

// ⋘──────── The endpoint t ────────⋙

/** The nearest that t comes to 0. */
export const T_MIN = 0.001;

/** Past this part of the axis, t pushes the end of the axis to the right. */
export const PUSH = 0.85;
/** The part of a sweep toward ∞ in which the axis stands still. */
const STILL = 0.5;

/** For a sweep toward ∞: t when the axis starts to grow, how many times larger (as a logarithm) t is at the end, and the first part of that growth, which begins at the speed of the still axis. */
function growth(g: Improper): { edge: number; log: number; m: number } {
  const edge = PUSH * g.x[1], log = Math.log(g.far! / edge);
  return { edge, log, m: ((1 - STILL) / STILL) * ((edge - g.a) / edge) / log };
}

/**
 * t after the part q (from 0 to 1) of the sweep. Toward ∞, t crosses the axis, and then grows faster and faster, with the
 * axis. Toward 0, it slows down, since the integral changes fastest there.
 */
export function tAt(g: Improper, q: number): number {
  if (g.toward === "zero") return Math.max(T_MIN, g.a * (1 - q) ** 2);
  const { edge, log, m } = growth(g), late = (q - STILL) / (1 - STILL);
  return late <= 0 ? g.a + ((edge - g.a) * q) / STILL : late >= 1 ? g.far! : edge * Math.exp(log * (m * late + (1 - m) * late * late));
}

/** The part of the sweep after which t has the given value, or the nearest value that it can have. */
export function placeOf(g: Improper, t: number): number {
  if (g.toward === "zero") return clamp(1 - Math.sqrt(Math.max(0, t) / g.a), 0, 1);
  const { edge, log, m } = growth(g);
  if (t <= edge) return clamp(((t - g.a) / (edge - g.a)) * STILL, 0, 1);
  const grown = Math.log(t / edge) / log;
  return clamp(STILL + ((1 - STILL) * (Math.sqrt(m * m + 4 * (1 - m) * grown) - m)) / (2 * (1 - m)), 0, 1);
}

/** The end of the axis that a sweep has pushed to `end`, once t is at the part q of the sweep: t reaches the end as q reaches 1. */
export const pushedEnd = (g: Improper, q: number, end: number): number =>
  g.toward === "zero" ? g.x[1] : Math.max(end, tAt(g, q) / (PUSH + (1 - PUSH) * clamp((q - 0.9) / 0.1, 0, 1)));

/** The step between ticks on an axis from 0 to `end`: 1, 2, or 5 times a power of 10, with at most 6 ticks past 0. */
export function tickStep(end: number): number {
  const power = 10 ** Math.floor(Math.log10(end / 6));
  return [1, 2, 5, 10].map(k => k * power).find(step => end / step <= 6 + 1e-9)!;
}

/** The top of the integral's axis, which grows with an integral that goes to ∞. */
export const integralTop = (g: Improper, end: number): number =>
  g.toward === "infinity" && g.limit === Infinity ? Math.max(g.out[1], 1.1 * g.integral(end)) : g.out[1];

/** t with as many decimals as it needs, and fewer as it grows. */
export const tText = (g: Improper, t: number) => fixed(t, g.toward === "zero" ? 3 : t < 100 ? 2 : t < 1000 ? 1 : 0);

// ⋘──────── The calculation ────────⋙

/** The integral of `integrand` between a and `t`, both in TeX. */
export const integralTex = (g: Improper, t: string, integrand: string) =>
  g.toward === "infinity" ? `\\int_{${g.a}}^{${t}} ${integrand} \\, \\dx` : `\\int_{${t}}^{${g.a}} ${integrand} \\, \\dx`;

/**
 * The integral up to t, the limit of such integrals, and the improper integral, as the definition relates them. With
 * `atEnd`, t has no value, since it goes to ∞ (or 0).
 */
export function improperLines(g: Improper, t: number, atEnd = false): string[] {
  const line = "\\displaystyle \\rule[-1.5em]{0pt}{3.3em}", none = texColor(DARK_RED, "\\text{ does not exist}");
  // t keeps the room of its widest value, so that the text after it holds still during the sweep.
  const value = `\\rlap{${texColor(T_COLOR, texNumber(tText(g, t)))}}\\phantom{${g.toward === "zero" ? "0.000" : "00.00"}}`;
  const to = g.toward === "infinity" ? "\\infty" : "0^{+}", end = g.toward === "infinity" ? "\\infty" : "0";
  const converges = g.limit !== null && Number.isFinite(g.limit);
  const first = atEnd
    ? `${integralTex(g, `\\rlap{${texColor(T_COLOR, "t")}}\\phantom{00.00}`, g.tex)} ${g.limit === null ? texColor(DARK_RED, "\\text{ has no limit}") : `\\to ${g.limitTex}`}`
    : `${integralTex(g, value, g.tex)} \\approx ${texNumber(fixed(g.integral(t)))}`;
  return [
    `${line} ${first}`,
    `${line} \\lim_{${texColor(T_COLOR, "t")} \\to ${to}} ${integralTex(g, texColor(T_COLOR, "t"), g.tex)} ${g.limit === null ? none : `= ${g.limitTex}`}`,
    `${line} ${integralTex(g, end, g.tex)} ${converges ? `= ${g.limitTex}` : none}`,
  ];
}
