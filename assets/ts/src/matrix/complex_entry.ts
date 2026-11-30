// ╭───────────────────────────────────────────────────────────────╮
// │            Exact complex entries for matrices                 │
// ╰───────────────────────────────────────────────────────────────╯
// Matrix entries a + bi with exact fractions a and b (see ./fraction.ts), for tools that row reduce
// complex matrices as well as real ones (see ../gaussian_elimination.ts). A real entry is one with
// b = 0, and it's written and parsed exactly as a fraction is ("3", "−1/2"), so a tool can use these
// entries for every matrix.
//
// Written: "2 + 3i", "−i", "i/2", "1/2 − 3i/2". In plain text (for URLs and text boxes), without
// spaces and with ASCII minus signs: "1/2-3i/2". Parsed: sums, differences, products, and quotients
// of numbers and i, with parentheses and implicit multiplication, like "(1 + 2i)/5", "2(1 − i)",
// or "3i/2". Implicit multiplication binds like "*", so "1/2i" is (1/2)i, as on most calculators.

import {
  Fraction, add as addF, div as divF, equals as equalsF, formatFraction, fraction as fractionF, isZero as isZeroF,
  mul as mulF, neg as negF, parseEntry as parseFraction, reduce as reduceF, sub as subF,
} from "./fraction";

export interface Entry { re: Fraction; im: Fraction }  // Both in lowest terms

const ZERO = fractionF(0);

export const complex = (re: Fraction, im: Fraction = ZERO): Entry => ({ re: reduceF(re), im: reduceF(im) });
// A real entry, num/den.
export const fraction = (num: bigint | number, den: bigint | number = 1): Entry => complex(fractionF(num, den));
export const I: Entry = complex(ZERO, fractionF(1));

// ⋘──────── Arithmetic ────────⋙

export const add = (z: Entry, w: Entry): Entry => ({ re: addF(z.re, w.re), im: addF(z.im, w.im) });
export const sub = (z: Entry, w: Entry): Entry => ({ re: subF(z.re, w.re), im: subF(z.im, w.im) });
export const neg = (z: Entry): Entry => ({ re: negF(z.re), im: negF(z.im) });
export const mul = (z: Entry, w: Entry): Entry => ({
  re: subF(mulF(z.re, w.re), mulF(z.im, w.im)),
  im: addF(mulF(z.re, w.im), mulF(z.im, w.re)),
});
export const conj = (z: Entry): Entry => ({ re: z.re, im: negF(z.im) });
// |z|² = a² + b².
export const normSquared = (z: Entry): Fraction => addF(mulF(z.re, z.re), mulF(z.im, z.im));
// z / w, for w ≠ 0: z w̄ / |w|².
export function div(z: Entry, w: Entry): Entry {
  const top = mul(z, conj(w)), bottom = normSquared(w);
  return { re: divF(top.re, bottom), im: divF(top.im, bottom) };
}

export const isZero = (z: Entry) => isZeroF(z.re) && isZeroF(z.im);
export const isReal = (z: Entry) => isZeroF(z.im);
export const isOne = (z: Entry) => isReal(z) && equalsF(z.re, fractionF(1));
export const equals = (z: Entry, w: Entry) => equalsF(z.re, w.re) && equalsF(z.im, w.im);
// Whether the entry is written with a leading minus sign: −3, −2i, or −1 + i.
export const isNegative = (z: Entry) => isZeroF(z.re) ? z.im.num < 0n : z.re.num < 0n;
// Whether the entry is 1, −1, i, or −i: the entries whose reciprocals have no fractions.
export const isUnit = (z: Entry) => equalsF(normSquared(z), fractionF(1)) && reduceF(z.re).den === 1n && reduceF(z.im).den === 1n;

// ⋘──────── Writing entries ────────⋙

// The imaginary part b ≠ 0 as written after its sign, like "i", "3i", or "3i/2" (for |b|).
function imaginaryText(b: Fraction): string {
  const x = reduceF(b.num < 0n ? negF(b) : b);
  const top = x.num === 1n ? "i" : `${x.num}i`;
  return x.den === 1n ? top : `${top}/${x.den}`;
}

// An entry, like "−3", "1/2", "2i", "−i/2", or "1 − 3i/2". A real entry is written as a fraction.
export function formatEntry(z: Entry): string {
  if (isReal(z)) return formatFraction(z.re);
  const sign = z.im.num < 0n ? "−" : "+";
  if (isZeroF(z.re)) return `${sign === "−" ? "−" : ""}${imaginaryText(z.im)}`;
  return `${formatFraction(z.re)} ${sign} ${imaginaryText(z.im)}`;
}

// An entry in plain text, without spaces and with ASCII minus signs, like "1-3i/2", which
// parseEntry reads back.
export const plainEntry = (z: Entry) => formatEntry(z).replace(/\s+/g, "").replace(/−/g, "-");

// ⋘──────── Parsing entries ────────⋙

type Token = { kind: "number"; value: Fraction } | { kind: "i" } | { kind: "op"; op: string };

function tokenize(text: string): Token[] | null {
  const tokens: Token[] = [];
  const s = text.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[·×]/g, "*");
  for (let k = 0; k < s.length;) {
    const number = /^(\d+(?:\.\d*)?|\.\d+)/.exec(s.slice(k));
    if (number) {
      tokens.push({ kind: "number", value: parseFraction(number[1])! });
      k += number[1].length;
    } else if (s[k] === "i" || s[k] === "j") {
      tokens.push({ kind: "i" });
      k++;
    } else if ("+-*/()".includes(s[k])) {
      tokens.push({ kind: "op", op: s[k] });
      k++;
    } else {
      return null;
    }
  }
  return tokens;
}

// Parses an entry like "3", "-2.5", "1/3", "2-i", "(1+2i)/5", or "3i/2". A blank entry is zero.
// Returns null if the text isn't a number (or divides by zero).
export function parseEntry(text: string): Entry | null {
  const found = tokenize(text);
  if (!found) return null;
  const tokens: Token[] = found;
  if (tokens.length === 0) return fraction(0);
  let k = 0;
  const peek = () => tokens[k];
  const isOp = (op: string) => peek()?.kind === "op" && (peek() as { op: string }).op === op;

  // expression = term (("+" | "-") term)*
  function expression(): Entry | null {
    let value = term();
    while (value && (isOp("+") || isOp("-"))) {
      const minus = isOp("-");
      k++;
      const right = term();
      if (!right) return null;
      value = minus ? sub(value, right) : add(value, right);
    }
    return value;
  }
  // term = unary (("*" | "/")? unary)*, where a missing operator multiplies ("2i", "2(1 + i)").
  function term(): Entry | null {
    let value = unary();
    while (value) {
      const next = peek();
      if (!next) break;
      const divide = isOp("/");
      if (divide || isOp("*")) {
        k++;
      } else if (!(next.kind === "number" || next.kind === "i" || isOp("("))) {
        break;
      } else if (next.kind === "number" && tokens[k - 1].kind === "number") {
        return null;  // Two numbers in a row, like "2..5" (read as "2." and ".5")
      }
      const right = unary();
      if (!right) return null;
      if (divide && isZero(right)) return null;
      value = divide ? div(value, right) : mul(value, right);
    }
    return value;
  }
  // unary = ("+" | "-") unary | primary
  function unary(): Entry | null {
    if (isOp("-") || isOp("+")) {
      const minus = isOp("-");
      k++;
      const value = unary();
      return value && (minus ? neg(value) : value);
    }
    return primary();
  }
  // primary = number | "i" | "(" expression ")"
  function primary(): Entry | null {
    const token = peek();
    if (!token) return null;
    if (token.kind === "number") { k++; return complex(token.value); }
    if (token.kind === "i") { k++; return I; }
    if (isOp("(")) {
      k++;
      const value = expression();
      if (!value || !isOp(")")) return null;
      k++;
      return value;
    }
    return null;
  }

  const value = expression();
  return value && k === tokens.length ? value : null;
}
