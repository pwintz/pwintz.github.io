// ╭───────────────────────────────────────────────────────────────╮
// │        Exact numbers in the calculations of figures            │
// ╰───────────────────────────────────────────────────────────────╯
// Figures that work out a number from numbers the reader types (data_summary.ts, determinant.ts, and others) do the
// arithmetic exactly with fractions (../matrix/fraction.ts), and write each number the way a person would: an integer,
// a short decimal, or a fraction, followed by a rounded decimal when the fraction doesn't end ("26/3 ≈ 8.67").

import { Fraction, parseEntry, reduce } from "../matrix/fraction";
import { fixed, smallSciTex, texNumber } from "./widget";

export const toNumber = (x: Fraction) => Number(x.num) / Number(x.den);

/** −1, 0, or 1, as x < y, x = y, or x > y. */
export const compare = (x: Fraction, y: Fraction) => {
  const d = x.num * y.den - y.num * x.den;
  return d < 0n ? -1 : d > 0n ? 1 : 0;
};

/** The numbers in a typed list, such as "2, 4, 9" or "1.5 2 -3 1/2", or the text of the first entry that isn't a number. */
export function parseList(text: string): { values: Fraction[] } | { bad: string } {
  const values: Fraction[] = [];
  for (const item of text.split(/[\s,;]+/).filter(s => s !== "")) {
    const x = parseEntry(item);
    if (!x) return { bad: item };
    values.push(reduce(x));
  }
  return { values };
}

/**
 * The digits of x as a decimal, such as "-2.75", when x is an integer or a decimal that ends within `maxDigits` digits
 * after the point; otherwise null.
 */
export function decimalText(x: Fraction, maxDigits = 4): string | null {
  const f = reduce(x);
  let den = f.den, twos = 0, fives = 0;
  while (den % 2n === 0n) { den /= 2n; twos++; }
  while (den % 5n === 0n) { den /= 5n; fives++; }
  const digits = Math.max(twos, fives);
  if (den !== 1n || digits > maxDigits) return null;
  const scaled = (f.num * 10n ** BigInt(digits)) / f.den;
  let s = (scaled < 0n ? -scaled : scaled).toString();
  if (digits > 0) {
    s = s.padStart(digits + 1, "0");
    s = `${s.slice(0, -digits)}.${s.slice(-digits)}`;
  }
  return (scaled < 0n ? "-" : "") + s;
}

/** True when x is an integer or a decimal that ends within `maxDigits` digits (see decimalText). */
export const isShort = (x: Fraction, maxDigits = 4) => decimalText(x, maxDigits) !== null;

/**
 * TeX for x, exactly: an integer, a short decimal, or a fraction (\frac in a display, a/b inline, since \frac is too
 * small inline).
 */
export function exactTex(x: Fraction, display = true): string {
  const d = decimalText(x);
  if (d !== null) return d;
  const f = reduce(x);
  const a = f.num < 0n ? -f.num : f.num;
  return `${f.num < 0n ? "-" : ""}${display ? `\\frac{${a}}{${f.den}}` : `${a}/${f.den}`}`;
}

/** exactTex in parentheses when x is negative or a fraction, for a factor such as the 3 in 2(3) or the −1 in 2(−1). */
export function factorTex(x: Fraction, display = true): string {
  const t = exactTex(x, display);
  return t.startsWith("-") || t.includes("\\frac") || t.includes("/") ? parenTex(x, display) : t;
}

/** A product of numbers written with parentheses, not dots (which look like decimal points): "2(4)(9)", "(-1)(3)". */
export const productTex = (xs: Fraction[], display = true) =>
  xs.map((x, i) => (i === 0 ? factorTex(x, display) : parenTex(x, display))).join("");

/** exactTex in parentheses: plain ones around a number, and ones that stretch around a \frac. */
export function parenTex(x: Fraction, display = true): string {
  const t = exactTex(x, display);
  return t.includes("\\frac") ? `\\left(${t}\\right)` : `(${t})`;
}

/** A sum of numbers, such as "2 + 4 - 3", with "+ -3" written "- 3". */
export function sumTex(xs: Fraction[], display = true, wrap: (t: string) => string = t => t): string {
  return xs.map((x, i) => {
    const t = exactTex(x, display);
    if (i === 0) return wrap(t);
    return t.startsWith("-") ? ` - ${wrap(t.slice(1))}` : ` + ${wrap(t)}`;
  }).join("") || "0";
}

/** x rounded to `digits` decimals, in TeX (in scientific notation when it would round to 0 but isn't 0). */
export function roundedTex(v: number, digits = 2): string {
  return smallSciTex(v, digits) ?? texNumber(fixed(v, digits));
}

/**
 * TeX for the value of a calculation: exactly, followed by "≈" and the rounded value when it isn't a short decimal,
 * such as "\frac{26}{3} \approx 8.67".
 */
export function valueTex(x: Fraction, digits = 2): string {
  const d = decimalText(x);
  return d !== null ? d : `${exactTex(x)} \\approx ${roundedTex(toNumber(x), digits)}`;
}

/** The whole number whose n-th power is a, when there is one (a ≥ 0). */
export function integerRoot(a: bigint, n: number): bigint | null {
  if (a < 0n) return null;
  if (a < 2n) return a;
  const guess = BigInt(Math.round(Number(a) ** (1 / n)));
  for (const r of [guess - 1n, guess, guess + 1n]) if (r >= 0n && r ** BigInt(n) === a) return r;
  return null;
}

/** The n-th root of x ≥ 0, exactly, when it is a fraction (such as √(9/4) = 3/2), or else null. */
export function exactRoot(x: Fraction, n: number): Fraction | null {
  const f = reduce(x);
  const num = integerRoot(f.num, n), den = integerRoot(f.den, n);
  return num === null || den === null ? null : { num, den };
}

/** A list of numbers in TeX, separated by commas, such as "2, 4, 9", with the numbers at `marked` written by `mark`. */
export function listTex(xs: Fraction[], marked: number[] = [], mark: (t: string) => string = t => t, display = false): string {
  return xs.map((x, i) => (marked.includes(i) ? mark(exactTex(x, display)) : exactTex(x, display))).join(", ");
}
