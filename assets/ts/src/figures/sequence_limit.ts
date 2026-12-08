// ╭───────────────────────────────────────────────────────────────╮
// │   The limit of a sequence: a band of width ε, and an N          │
// ╰───────────────────────────────────────────────────────────────╯
// The terms a₁, a₂, … of a sequence as dots, the limit L as a dashed line, and the band of the numbers within ε of L.
// The reader sets ε with a slider beside the canvas (and the sequence with a menu), and the figure finds the smallest
// N such that every term from a_N on is in the band, |a_n − L| < ε. The terms from a_N on are in color, and the
// earlier ones outside the band in gray; a box gives N and checks the term a_N.
//
// Params:
//   sequence:  one_over_n (default, 1/n → 0), alternating ((−1)ⁿ/n → 0), ratio (n/(n + 1) → 1), or
//              geometric ((2/3)ⁿ → 0). A menu beside the canvas changes it.
//   epsilon:   ε at the start (default 0.2). The slider sets ε = 10^d for d from −3 to 0, so that ε goes from 0.001 to
//              1 on a log scale, rounded to 2 significant digits.
//   terms:     how many terms to draw. By default, the n axis zooms to N as ε changes: it shows the smallest count in
//              TERM_COUNTS (10 to 2000 terms) that puts N at most two thirds of the way along the axis (see termsShown).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addSelect, addSlider, mathLabel, showCalc, texColor, texHTML, showReadout } from "./widget";

export interface Sequence { tex: string; text: string; limit: number; term: (n: number) => number }
export const SEQUENCES: Record<string, Sequence> = {
  one_over_n: { tex: "\\frac{1}{n}", text: "1/n", limit: 0, term: n => 1 / n },
  alternating: { tex: "\\frac{(-1)^n}{n}", text: "(−1)ⁿ/n", limit: 0, term: n => (-1) ** n / n },
  ratio: { tex: "\\frac{n}{n + 1}", text: "n/(n + 1)", limit: 1, term: n => n / (n + 1) },
  geometric: { tex: "\\left(\\frac{2}{3}\\right)^n", text: "(2/3)ⁿ", limit: 0, term: n => (2 / 3) ** n },
};

// Each quantity has one color, in the drawing, in its labels, and in the box: the terms a_n in the band are blue, the
// limit L is vermillion, and ε (the band and its edges L ± ε) is bluish green. N, which marks where the blue terms
// start, is dark gray, so that it isn't taken for a term.
const IN = OKABE_ITO.blue, OUT = "#9aa0a6", BAND = "rgba(0, 158, 115, 0.13)", BAND_EDGE = OKABE_ITO.bluishGreen, LIMIT = OKABE_ITO.vermillion;
const N_COLOR = "#2f3542";
const EPS = BAND_EDGE;

/**
 * The smallest N such that |a_n − L| < ε for every n ≥ N. (For these sequences, |a_n − L| shrinks as n grows, so
 * N is one more than the last term outside the band.)
 */
export function findN(seq: Sequence, epsilon: number): number {
  // Round-off counts against a term: 1 − 9/10 is 0.09999999999999998 in floating point, but |a₉ − 1| = 0.1 exactly.
  let n = 1;
  while (n < 1e6 && Math.abs(seq.term(n) - seq.limit) >= epsilon - 1e-12) n++;
  return n;
}

/** The numbers of terms that the n axis zooms between, so that it changes in a few steps, not at each step of ε. */
export const TERM_COUNTS = [10, 20, 30, 50, 100, 200, 300, 500, 1000, 2000];

/**
 * How many terms to draw for the smallest N: the smallest count in TERM_COUNTS that puts N at most two thirds of the
 * way along the n axis, so that N and some terms after it are in view. A fixed `terms` param overrides the zoom.
 */
export function termsShown(N: number, fixedTerms?: number): number {
  if (fixedTerms !== undefined) return fixedTerms;
  return TERM_COUNTS.find(c => 1.5 * N <= c) ?? TERM_COUNTS[TERM_COUNTS.length - 1];
}

/** The step between the numbered ticks of the n axis for `count` terms: about 10 ticks or fewer. */
export function nAxisStep(count: number): number {
  return count <= 10 ? 1 : count <= 20 ? 2 : count <= 50 ? 5 : count <= 100 ? 10 : count <= 200 ? 20 : count <= 500 ? 50 : count <= 1000 ? 100 : 200;
}

/** The range of the exponent d on the slider, which sets ε = 10^d. */
export const D_MIN = -3, D_MAX = 0;
/** The smallest ε on the slider. */
const EPSILON_MIN = 10 ** D_MIN;

/** ε = 10^d, rounded to 2 significant digits, so that the ε that is shown is the ε that is used. */
export function epsilonFromD(d: number): number {
  return Number((10 ** d).toPrecision(2));
}

/** ε with 2 significant digits, such as "0.20", "0.0043", or "1.0". */
export function epsilonText(epsilon: number): string {
  return epsilon.toFixed(Math.max(0, 1 - Math.floor(Math.log10(epsilon) + 1e-9)));
}

/** |a_N − L| with 3 significant digits, such as "0.167" or "0.000999". */
export function distanceText(v: number): string {
  if (v === 0) return "0";
  return v.toFixed(Math.max(0, 2 - Math.floor(Math.log10(v) + 1e-9)));
}

/** A number in TeX, left-aligned in the room of `widest`, so that the text after it holds still as the number changes. */
const steadyLeft = (text: string, widest: string) => `\\rlap{${text}}\\phantom{${widest}}`;

export const sequenceLimit: Widget = env => {
  const p = env.params;
  let key = String(p.sequence ?? "one_over_n") in SEQUENCES ? String(p.sequence ?? "one_over_n") : "one_over_n";
  let epsilon = Number(p.epsilon ?? 0.2);
  const fixedTerms = p.terms === undefined ? undefined : Number(p.terms);
  // Square, unless the page sets the shape: the box of calculations takes the top of the canvas, beside the controls.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  addSelect(env, mathLabel(`${texColor(IN, "a_n")} =`), Object.entries(SEQUENCES).map(([k, s]) => [k, s.text] as [string, string]), key, v => { key = v; });
  const input = addSlider(env, "", { min: D_MIN, max: D_MAX, step: 0.01, value: Math.log10(epsilon) }, v => { epsilon = epsilonFromD(v); label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `${texColor(EPS, "\\varepsilon")} = ${texColor(EPS, epsilonText(epsilon))}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  return () => {
    const s = env.scene;
    const seq = SEQUENCES[key];
    const N = findN(seq, epsilon);
    const aN = seq.term(N);
    const count = termsShown(N, fixedTerms);
    const an = texColor(IN, "a_n"), Lt = texColor(LIMIT, "L"), eps = texColor(EPS, steadyLeft(epsilonText(epsilon), "0.0000"));
    showCalc(env, [
      `${an} = ${seq.tex} \\to ${Lt} = ${texColor(LIMIT, String(seq.limit))}`,
      `\\abs{${an} - ${Lt}} < ${eps} \\text{ for all } n \\geq N = ${N}`,
      // The subscript N keeps the room of the largest N (at the smallest ε), left-aligned beside the a, so that the rest
      // of the line holds still as ε changes.
      `\\abs{${texColor(IN, `a_{\\rlap{${N}}\\phantom{${Math.max(N, findN(seq, EPSILON_MIN))}}}`)} - ${Lt}} = ${steadyLeft(distanceText(Math.abs(aN - seq.limit)), "0.000000")} < ${eps}`,
    ], "top-right");
    const tex = (t: string) => texHTML(env, t);
    showReadout(env, N > count ? `The terms from ${tex(`a_{${N}}`)} on are in the band, beyond the terms drawn.` : "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const values = Array.from({ length: count }, (_, i) => seq.term(i + 1));
    // Room for the widest band (ε = 1), so that the a_n axis holds still as ε changes.
    const room = 10 ** D_MAX + 0.15; // With room for the L − ε label below the band.
    const lo = Math.min(seq.limit - room, ...values), hi = Math.max(seq.limit + room, ...values);
    const plot = new Plot2D(s, rect, [-0.5, count + 1], [lo - 0.05, hi + 0.18]); // Room above a₁ for the a_n label of the axis.
    plot.axes({ xStep: nAxisStep(count), names: [{ text: "n", tex: "n" }, { text: "a_n", tex: "a_n" }] });
    const L = seq.limit;
    plot.polygon([[0, L - epsilon], [count + 1, L - epsilon], [count + 1, L + epsilon], [0, L + epsilon]], BAND);
    plot.segment([0, L + epsilon], [count + 1, L + epsilon], BAND_EDGE, 1.25);
    plot.segment([0, L - epsilon], [count + 1, L - epsilon], BAND_EDGE, 1.25);
    plot.segment([0, L], [count + 1, L], LIMIT, 1.5, [6, 4]);
    // N, as a line from the axis up to a_N.
    if (N <= count) plot.segment([N, Math.min(0, lo)], [N, hi], "rgba(47, 53, 66, 0.5)", 1.25, [3, 3]);
    // Smaller dots when more terms are drawn, so that neighbors don't run together.
    const radius = Math.min(5, Math.max(2, 4 * Math.sqrt(30 / count)));
    values.forEach((v, i) => plot.dot(i + 1, v, radius, i + 1 >= N ? IN : OUT));
    const [ex, ey] = plot.px(count + 1, L + epsilon);
    s.labelAway({ text: "L + ε", tex: `${texColor(LIMIT, "L")} + ${texColor(EPS, "\\varepsilon")}` }, [[ex, ey, -1, -0.6]], BAND_EDGE, `${s.px(14)}px serif`, 3);
    const [fx, fy] = plot.px(count + 1, L - epsilon);
    s.labelAway({ text: "L − ε", tex: `${texColor(LIMIT, "L")} - ${texColor(EPS, "\\varepsilon")}` }, [[fx, fy, -1, 0.6]], BAND_EDGE, `${s.px(14)}px serif`, 3);
    if (N <= count) {
      const [nx, ny] = plot.px(N, hi);
      s.labelAway({ text: "N", tex: "N" }, [[nx, ny, 1, 0.3]], N_COLOR, `${s.px(15)}px serif`, 3);
    }
    // L, at the left end of its line (above or below it, whichever is clear), or else at the right end.
    const [lx, ly] = plot.px(0.6, L), [rx, ry] = plot.px(count + 1, L);
    s.labelAway({ text: "L", tex: "L" }, [[lx, ly, 0.4, -1], [lx, ly, 0.4, 1], [rx, ry, -1, 0]], LIMIT, `${s.px(15)}px serif`, 3);
    s.finish();
  };
};
