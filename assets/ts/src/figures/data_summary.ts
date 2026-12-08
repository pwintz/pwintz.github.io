// ╭───────────────────────────────────────────────────────────────╮
// │     Statistics of a list of numbers (mean, median, …), worked out │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types a list of numbers, and the figure works out the statistics named in `show`,
// each in its own block (under a heading that names it, when there are several), exactly (with fractions), from the formula to the value. The median, the mode, and the range
// sort the list first, and mark the numbers they use (the middle ones, the most frequent ones, or the largest and the
// smallest) in color.
//
// Params:
//   data:   the numbers at the start (default [2, 4, 9]).
//   show:   the statistics to work out, in this order: any of mean, median, mode, range, variance, sample_variance,
//           standard_deviation, geometric_mean (default [mean]). The variance, the sample variance, and the standard
//           deviation use the mean x̄, so show the mean before them.
//   words:  true to write the mean as mean(2, 4, 9) instead of x̄, without the formula with x₁, x₂, …, for the
//           elementary level (default false).
//   label:  the word before the box for the numbers (default "Data").
//   max:    the most numbers the figure takes (default 10).
//   colors: true to write the data in blue and the mean in vermillion (as mean-points does), in the box for the numbers
//           and in the mean, the variance, and the sample variance (default false). Don't use it with the median, the
//           mode, or the range, which mark numbers in vermillion.

import { numberListChars } from "../common/number_input";
import { OKABE_ITO } from "../common/scene3d";
import { Fraction, add, div, fraction, mul, sub } from "../matrix/fraction";
import { compare, exactRoot, exactTex, isShort, listTex, parenTex, parseList, productTex, roundedTex, sumTex, toNumber, valueTex } from "./exact";
import { Widget, texColor } from "./widget";
import { Block, blocksHTML, fillTex, headLabel, setHTML, textField, workedBox } from "./worked";

export type Stat = "mean" | "median" | "mode" | "range" | "variance" | "sample_variance" | "standard_deviation" | "geometric_mean";
export const STATS: readonly Stat[] = ["mean", "median", "mode", "range", "variance", "sample_variance", "standard_deviation", "geometric_mean"];

/** The heading of each statistic's block, when the figure works out more than one. */
export const STAT_TITLES: Record<Stat, string> = {
  mean: "Mean", median: "Median", mode: "Mode", range: "Range", variance: "Variance", sample_variance: "Sample variance",
  standard_deviation: "Standard deviation", geometric_mean: "Geometric mean",
};

/** The color of the numbers that a statistic uses, in the sorted list. */
export const MARK_COLOR = OKABE_ITO.vermillion;
/** With `colors`, the colors of the data and of the mean, in the order of the color guide (/style-guide/color/). */
export const DATA_COLOR = OKABE_ITO.blue, MEAN_COLOR = OKABE_ITO.vermillion;

// ⋘──────── The statistics ────────⋙

export const sum = (xs: Fraction[]) => xs.reduce(add, fraction(0));
export const meanOf = (xs: Fraction[]) => div(sum(xs), fraction(xs.length));

/** The list sorted from smallest to largest. */
export function sorted(xs: Fraction[]): Fraction[] {
  return [...xs].sort(compare);
}

/** The positions (in the sorted list) of the middle number, or of the two middle numbers. */
export function middleIndices(n: number): number[] {
  return n % 2 === 1 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
}

export function medianOf(xs: Fraction[]): Fraction {
  const s = sorted(xs);
  const mid = middleIndices(s.length).map(i => s[i]);
  return mid.length === 1 ? mid[0] : div(add(mid[0], mid[1]), fraction(2));
}

/** The values that appear most often (each once, from smallest to largest), and how many times each appears. */
export function modesOf(xs: Fraction[]): { values: Fraction[]; count: number } {
  const s = sorted(xs);
  const groups: { value: Fraction; count: number }[] = [];
  for (const x of s) {
    const last = groups[groups.length - 1];
    if (last && compare(last.value, x) === 0) last.count++;
    else groups.push({ value: x, count: 1 });
  }
  const count = Math.max(...groups.map(g => g.count));
  return { values: groups.filter(g => g.count === count).map(g => g.value), count };
}

/** The sum of the squared distances from the mean. */
export function sumOfSquares(xs: Fraction[]): Fraction {
  const m = meanOf(xs);
  return sum(xs.map(x => mul(sub(x, m), sub(x, m))));
}

export const varianceOf = (xs: Fraction[]) => div(sumOfSquares(xs), fraction(xs.length));
/** The sample variance, which is undefined (null) for a single number. */
export const sampleVarianceOf = (xs: Fraction[]) => (xs.length < 2 ? null : div(sumOfSquares(xs), fraction(xs.length - 1)));

// ⋘──────── The calculations, in TeX ────────⋙

/** Terms of a sum in TeX, with the middle ones as \cdots when there are more than `max`. */
function shortSum(terms: string[], max: number): string {
  const t = terms.length > max ? [terms[0], terms[1], "\\cdots", terms[terms.length - 1]] : terms;
  return t.join(" + ").replace(/\+ -/g, "- ");
}

/** x₁ + x₂ + x₃, or x₁ + x₂ + ⋯ + xₙ, as TeX, with each term written by `term`. */
function indexedSum(n: number, term: (i: string) => string, max = 3): string {
  if (n <= max) return Array.from({ length: n }, (_, i) => term(String(i + 1))).join(" + ");
  return `${term("1")} + ${term("2")} + \\cdots + ${term(String(n))}`;
}

/**
 * "= \frac{top}{n}" and then the value, without repeating a fraction that is already in lowest terms. The value is
 * written by `wrap` (in the mean's color, for the mean).
 */
function quotientLines(top: Fraction, n: number, value: Fraction, wrap: (t: string) => string = t => t): string {
  const shown = `\\frac{${exactTex(top)}}{${n}}`;
  if (isShort(value)) return `= ${shown} = ${wrap(exactTex(value))}`;
  if (shown === exactTex(value)) return `= ${wrap(shown)} \\approx ${wrap(roundedTex(toNumber(value)))}`;
  return `= ${shown} = ${wrap(valueTex(value))}`;
}

/** The numbers a statistic marks, as positions in the sorted list. */
function marked(stat: Stat, s: Fraction[]): number[] {
  if (stat === "median") return middleIndices(s.length);
  if (stat === "range") return s.length === 1 ? [0] : [0, s.length - 1];
  if (stat === "mode") {
    const { values } = modesOf(s);
    return s.flatMap((x, i) => (values.some(v => compare(v, x) === 0) ? [i] : []));
  }
  return [];
}

/** "1 and 3", or "1, 3, \text{and } 5", in TeX. */
function andList(items: string[]): string {
  if (items.length <= 2) return items.join(" \\text{ and } ");
  return `${items.slice(0, -1).join(", ")}, \\text{and } ${items[items.length - 1]}`;
}

/**
 * The block of a statistic's calculation for the numbers `xs`, or, when the statistic is undefined for them, the
 * block and why it is undefined (HTML).
 */
export function statBlock(stat: Stat, xs: Fraction[], o: { words?: boolean; colors?: boolean } = {}): { block: Block; problem?: string } {
  const n = xs.length;
  const mark = (t: string) => texColor(MARK_COLOR, t);
  // With `colors`, the data in blue and the mean in vermillion.
  const num = (t: string) => (o.colors ? texColor(DATA_COLOR, t) : t);
  const avg = (t: string) => (o.colors ? texColor(MEAN_COLOR, t) : t);
  const xBar = avg("\\bar{x}");
  const list = listTex(xs);
  const m = meanOf(xs);
  const mTex = exactTex(m);
  if (stat === "mean") {
    const numbers = `= \\frac{${sumTex(xs, true, num)}}{${n}}`;
    const value = quotientLines(sum(xs), n, m, avg);
    if (o.words) return { block: { left: `${avg("\\operatorname{mean}(")}${listTex(xs, xs.map((_, i) => i), num)}${avg(")")}`, lines: [numbers, value] } };
    return { block: { left: xBar, lines: [`= \\frac{${indexedSum(n, i => num(`x_{${i}}`), 4)}}{${n}}`, numbers, value] } };
  }
  if (stat === "median" || stat === "mode" || stat === "range") {
    const s = sorted(xs);
    const name = `\\operatorname{${stat}}`;
    const sortedTex = `${name}(${listTex(s, marked(stat, s), mark)})`;
    // A list that is already sorted is marked where it is written first.
    const isSorted = xs.every((x, i) => compare(x, s[i]) === 0);
    const lines = isSorted ? [] : [`= ${sortedTex}`];
    if (stat === "median") {
      const mid = middleIndices(n).map(i => s[i]);
      lines.push(mid.length === 1 ? `= ${exactTex(mid[0])}` : `= \\frac{${sumTex(mid)}}{2} = ${valueTex(medianOf(xs))}`);
    } else if (stat === "mode") {
      lines.push(`= ${andList(modesOf(xs).values.map(v => exactTex(v)))}`);
    } else {
      const span = sub(s[n - 1], s[0]);
      lines.push(`= ${exactTex(s[n - 1])} - ${parenTexIfNegative(s[0])} = ${exactTex(span)}`);
    }
    return { block: { left: isSorted ? sortedTex : `${name}(${list})`, lines } };
  }
  if (stat === "variance" || stat === "sample_variance") {
    const sample = stat === "sample_variance";
    const left = sample ? "s^2" : "\\operatorname{Var}";
    const divisor = sample ? `${n} - 1` : String(n);
    const general = `= \\frac{${indexedSum(n, i => `(${num(`x_{${i}}`)} - ${xBar})^2`)}}{${divisor}}`;
    // (x − x̄)², with stretchy parentheses around a fraction, and x̄ in parentheses when it is negative.
    const meanTex = avg(m.num < 0n ? parenTex(m) : mTex);
    const deviations = xs.map(x => {
      const inner = `${num(exactTex(x))} - ${meanTex}`;
      return inner.includes("\\frac") ? `\\left(${inner}\\right)^2` : `(${inner})^2`;
    });
    const squares = xs.map(x => exactTex(mul(sub(x, m), sub(x, m))));
    const total = sumOfSquares(xs);
    const lines = [general, `= \\frac{${shortSum(deviations, 5)}}{${divisor}}`, `= \\frac{${shortSum(squares, 8)}}{${divisor}}`];
    if (sample && n < 2) {
      lines.push("= \\frac{0}{0}", "= \\text{undefined}");
      return { block: { left, lines }, problem: "The sample variance of a single number is undefined, because it divides by <i>n</i> − 1 = 0." };
    }
    const d = sample ? n - 1 : n;
    lines.push(quotientLines(total, d, div(total, fraction(d))));
    return { block: { left, lines } };
  }
  if (stat === "standard_deviation") {
    const v = varianceOf(xs);
    const root = exactRoot(v, 2);
    const value = root ? `= ${exactTex(root)}` : `\\approx ${roundedTex(Math.sqrt(toNumber(v)))}`;
    return { block: { left: "\\sigma", lines: ["= \\sqrt{\\operatorname{Var}}", `= \\sqrt{${exactTex(v)}} ${value}`] } };
  }
  // The geometric mean.
  const rootOf = (t: string) => (n === 2 ? `\\sqrt{${t}}` : `\\sqrt[${n}]{${t}}`);
  const product = rootOf(productTex(xs));
  const general = rootOf(n <= 4 ? Array.from({ length: n }, (_, i) => `x_{${i + 1}}`).join(" ") : `x_1 x_2 \\cdots x_{${n}}`);
  const left = o.words ? product : general;
  const lines = o.words ? [] : [`= ${product}`];
  if (xs.some(x => x.num <= 0n)) {
    lines.push("= \\text{undefined}");
    return { block: { left, lines }, problem: "The geometric mean is defined only for positive numbers." };
  }
  const p = xs.reduce(mul, fraction(1));
  const root = exactRoot(p, n);
  if (n === 1) lines.push(`= ${exactTex(p)}`);
  else lines.push(`= ${rootOf(exactTex(p))} ${root ? `= ${exactTex(root)}` : `\\approx ${roundedTex(toNumber(p) ** (1 / n))}`}`);
  return { block: { left, lines } };
}

/** A number in parentheses when it is negative, such as the smallest number in 9 − (−3). */
function parenTexIfNegative(x: Fraction): string {
  return x.num < 0n ? parenTex(x) : exactTex(x);
}

/** What is wrong with a typed list (HTML), or null when it is a list of 1 to `max` numbers. */
export function listProblem(text: string, max: number): string | null {
  const parsed = parseList(text);
  if ("bad" in parsed) return `“${escape(parsed.bad)}” isn't a number. Type numbers separated by commas, such as 2, 4, 9.`;
  if (parsed.values.length === 0) return "Type numbers separated by commas, such as 2, 4, 9.";
  if (parsed.values.length > max) return `This figure works out lists of up to ${max} numbers.`;
  return null;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ⋘──────── The figure ────────⋙

export const dataSummary: Widget = env => {
  const p = env.params;
  const max = Number(p.max ?? 10);
  const show = (Array.isArray(p.show) ? p.show : [p.show ?? "mean"]).filter((s): s is Stat => STATS.includes(s as Stat));
  const start = Array.isArray(p.data) ? p.data.join(", ") : String(p.data ?? "2, 4, 9");
  const { head, body, note } = workedBox(env);
  const colors = p.colors === true;
  const field = textField("The numbers, separated by commas", start, render, { width: "min(16em, 60vw)", chars: numberListChars, color: colors ? DATA_COLOR : undefined });
  head.append(headLabel(`${String(p.label ?? "Data")}:`), field);

  function render() {
    fillTex(head, render);
    const problem = listProblem(field.value, max);
    if (problem) {
      setHTML(body, "");
      setHTML(note, problem);
      return;
    }
    const xs = (parseList(field.value) as { values: Fraction[] }).values;
    // With several statistics, each block has a heading that names it.
    const results = show.map(stat => {
      const r = statBlock(stat, xs, { words: p.words === true, colors });
      return show.length > 1 ? { ...r, block: { ...r.block, title: STAT_TITLES[stat] } } : r;
    });
    setHTML(body, blocksHTML(results.map(r => r.block), render));
    setHTML(note, results.map(r => r.problem).filter(Boolean).join(" "));
  }
  render();
  return () => {};
};
