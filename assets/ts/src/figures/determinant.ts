// ╭───────────────────────────────────────────────────────────────╮
// │   A determinant, minor, or cofactor of a matrix, worked out    │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types the entries of a 2 × 2 or 3 × 3 matrix A in boxes laid out like the matrix,
// and the figure works out, exactly (with fractions):
//
//   - det:      the determinant, as ad − bc for a 2 × 2 matrix (the main diagonal in one color and the other diagonal in
//               another), or by expanding along the first row for a 3 × 3 matrix (each entry of the first row in the
//               color of its term);
//   - minor:    the (i, j) minor M_ij, the determinant of the matrix left after crossing out row i and column j: first
//               the determinant of A with lines through row i and column j, then of the smaller matrix;
//   - cofactor: the minor M_ij and the cofactor C_ij = (−1)^(i + j) M_ij, and, with `expand`, the determinant as the sum
//               of the entries of row i times their cofactors.
//
// For a minor or a cofactor, menus in a sentence below the matrix choose i and j. Row i is blue and column j is
// vermillion in the menus, the lines through A in the calculation, and the indices. The boxes of A are left plain.
//
// An entry that is empty or isn't a number is "?" in the calculation, and so is every number that depends on it, so that
// the lines of the calculation don't vanish and come back while the reader types; a note says what to type.
//
// Params:
//   matrix:  the rows of A at the start (default [[1, 2, 3], [4, 5, 6], [7, 8, 10]]). Its size is the figure's size.
//   mode:    det, minor, or cofactor (default det).
//   i, j:    the row and the column to cross out, from 1 (default 2 and 3, or 1 and 2 for a 2 × 2 matrix).
//   expand:  true to add the expansion along row i, in the cofactor mode (default false).

import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { keepNumberChars } from "../common/number_input";
import { cofactorSign, det } from "../determinants/det_math";
import { Fraction, add, fraction, mul, neg, parseEntry, reduce } from "../matrix/fraction";
import { FMat } from "../matrix/linalg";
import { exactTex, factorTex, parenTex, sumTex } from "./exact";
import { Widget, texColor } from "./widget";
import { Block, blocksHTML, setHTML, workedBox } from "./worked";

export type DetMode = "det" | "minor" | "cofactor";

/** The colors of the terms: of the diagonals of a 2 × 2 matrix, or of the entries of the first row of a 3 × 3 matrix. */
export const TERM_COLORS = [OKABE_ITO.vermillion, OKABE_ITO.blue, OKABE_ITO.bluishGreen];

/** The colors of the row and the column that are crossed out, for a minor or a cofactor. */
export const ROW_COLOR = OKABE_ITO.blue;
export const COLUMN_COLOR = OKABE_ITO.vermillion;
const INK = "#2f3542";

const plain = (_k: number, t: string) => t;

/** The indices i and j (0-based) in TeX, as in M_{ij}: i in the row's color and j in the column's. */
export const indexTex = (i: number, j: number) => `${texColor(ROW_COLOR, String(i + 1))}${texColor(COLUMN_COLOR, String(j + 1))}`;

/**
 * A matrix in TeX with a line through row i and column j (0-based), in their colors, and their entries in those colors
 * (the entry where they cross in the ink). The line through the row reaches into the space between the columns, and the
 * line through the column into the space between the rows (without making the rows taller), so that each line is
 * nearly unbroken; neither reaches past the brackets.
 */
export function struckMatrixTex(A: EMat, i: number, j: number): string {
  const n = A.length;
  // The line across is at the middle of a box from 0.1em below the baseline to 0.9em above it (the entry itself is
  // smashed, and a phantom keeps its height): 0.4em up, above a minus sign or a fraction bar, so that it doesn't hide them.
  const across = (t: string, c: number) =>
    `\\vphantom{${t}}${c > 0 ? "\\mkern-18mu" : ""}\\enclose{horizontalstrike}{\\rule[-0.1em]{0pt}{1em}${c > 0 ? "\\mkern18mu" : ""}\\smash{${t}}${c < n - 1 ? "\\mkern18mu" : ""}}${c < n - 1 ? "\\mkern-18mu" : ""}`;
  const down = (t: string, r: number) => {
    const below = r < n - 1 ? 0.3 : 0, above = r > 0 ? 0.95 : 0.65;
    return `\\smash{\\enclose{verticalstrike}{\\rule[-${below}em]{0pt}{${below + above}em}${t}}}`;
  };
  const cell = (x: Entry, r: number, c: number) => {
    const t = tx(x);
    if (r === i && c === j) return texColor(COLUMN_COLOR, down(texColor(ROW_COLOR, across(texColor(INK, t), c)), r));
    if (r === i) return texColor(ROW_COLOR, across(t, c));
    if (c === j) return texColor(COLUMN_COLOR, down(t, r));
    return t;
  };
  return `\\begin{bmatrix} ${A.map((row, r) => row.map((x, c) => cell(x, r, c)).join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;
}

// ⋘──────── Entries that may be missing ────────⋙
// An entry that the reader hasn't typed (or that isn't a number) is null, and the calculations show it as "?", along
// with every number that depends on it, so that the lines of the calculation stay in place while the reader types.

/** An entry of A, or null when it is missing. */
export type Entry = Fraction | null;
export type EMat = Entry[][];

// "?" as an ordinary symbol, so that TeX spaces it like a number (bare, it is punctuation: "16+? + 36").
const Q = "\\mathord{?}";
const tx = (x: Entry) => (x ? exactTex(x) : Q);
const fx = (x: Entry) => (x ? factorTex(x) : Q);
const px = (x: Entry) => (x ? parenTex(x) : `(${Q})`);
/** A product such as 2(4), with "?" for a missing number. */
const productX = (xs: Entry[]) => xs.map((x, k) => (k === 0 ? fx(x) : px(x))).join("");
const mulX = (a: Entry, b: Entry): Entry => (a && b ? mul(a, b) : null);
const negX = (a: Entry): Entry => (a ? neg(a) : null);
/** The determinant, or null when an entry is missing. */
const detX = (A: EMat): Entry => (A.some(row => row.some(x => x === null)) ? null : det(A as FMat));
/** The matrix left after removing row i and column j (0-based). */
const minorX = (A: EMat, i: number, j: number): EMat => A.filter((_, r) => r !== i).map(row => row.filter((_, c) => c !== j));
/** A sum such as "2 + 4 - 3", with "+ ?" for a missing number. */
function sumX(xs: Entry[]): string {
  if (xs.every(x => x)) return sumTex(xs as Fraction[]);
  return xs.map((x, k) => {
    const t = tx(x);
    if (k === 0) return t;
    return t.startsWith("-") ? ` - ${t.slice(1)}` : ` + ${t}`;
  }).join("");
}
/** A number in parentheses when it is negative, such as the −2 in 12 − (−2). */
const parenIfNegative = (x: Entry) => (x && x.num < 0n ? parenTex(x) : tx(x));

/** A matrix in TeX, in brackets, with "?" for a missing entry. */
export const bmatrixTex = (A: EMat) => `\\begin{bmatrix} ${A.map(row => row.map(tx).join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;

/**
 * The lines that work out the determinant of a 1 × 1 or 2 × 2 matrix, each starting with "=": "= ad − bc" with numbers,
 * then the products, then the value. `color(k, tex)` colors the main diagonal (k = 0) and the other one (k = 1).
 */
export function det2Lines(A: EMat, color: (k: number, t: string) => string = plain): string[] {
  if (A.length === 1) return [`= ${tx(A[0][0])}`];
  const [[a, b], [c, d]] = A;
  return [
    `= ${color(0, productX([a, d]))} - ${color(1, productX([b, c]))}`,
    `= ${tx(mulX(a, d))} - ${parenIfNegative(mulX(b, c))}`,
    `= ${tx(detX(A))}`,
  ];
}

/**
 * The lines that work out the determinant of a 3 × 3 matrix by expanding along the first row, each starting with "=":
 * the entries times the determinants of the smaller matrices, those determinants as ad − bc (in brackets, which are
 * narrower than big parentheses), their values, the terms, and the value. `color(j, tex)` colors the term of column j.
 */
export function det3Lines(A: EMat, color: (k: number, t: string) => string = plain): string[] {
  const terms = A[0].map((a, j) => ({ a, sign: cofactorSign(0, j), sub: minorX(A, 0, j) }));
  const signed = (k: number, t: string) => (k === 0 ? t : terms[k].sign > 0 ? ` + ${t}` : ` - ${t}`);
  const first = terms.map((t, k) => signed(k, color(k, `${fx(t.a)} \\det ${bmatrixTex(t.sub)}`))).join("");
  const second = terms.map((t, k) => {
    const [[p, q], [r, s]] = t.sub;
    return signed(k, color(k, `${fx(t.a)}[${productX([p, s])} - ${productX([q, r])}]`));
  }).join("");
  const third = terms.map((t, k) => signed(k, color(k, productX([t.a, detX(t.sub)])))).join("");
  const values = terms.map(t => (t.sign > 0 ? mulX(t.a, detX(t.sub)) : negX(mulX(t.a, detX(t.sub)))));
  return [`= ${first}`, `= ${second}`, `= ${third}`, `= ${sumX(values)}`, `= ${tx(detX(A))}`];
}

/**
 * The block that works out the (i, j) minor (0-based i and j): the determinant of A with row i and column j crossed
 * out, then of the smaller matrix, and then its value.
 */
export function minorBlock(A: EMat, i: number, j: number): Block {
  const sub = minorX(A, i, j);
  const lines = [`= \\det ${struckMatrixTex(A, i, j)}`, `= \\det ${bmatrixTex(sub)}`, ...det2Lines(sub)];
  // A 1 × 1 matrix's determinant is its entry, which needs no line of its own after "det [5]".
  if (sub.length === 1) lines.splice(1, 2, `= \\det ${bmatrixTex(sub)} = ${tx(sub[0][0])}`);
  return { left: `M_{${indexTex(i, j)}}`, lines };
}

/** The cofactor C_ij = (−1)^(i + j) M_ij (0-based i and j), or null when an entry it depends on is missing. */
export function cofactorOf(A: EMat, i: number, j: number): Entry {
  const m = detX(minorX(A, i, j));
  return cofactorSign(i, j) > 0 ? m : negX(m);
}

/** The block that works out the (i, j) cofactor from the minor (0-based i and j). */
export function cofactorBlock(A: EMat, i: number, j: number): Block {
  const m = detX(minorX(A, i, j));
  const sign = fraction(cofactorSign(i, j));
  return {
    left: `C_{${indexTex(i, j)}}`,
    lines: [`= (-1)^{${texColor(ROW_COLOR, String(i + 1))} + ${texColor(COLUMN_COLOR, String(j + 1))}} M_{${indexTex(i, j)}}`, `= ${productX([sign, m])}`, `= ${tx(cofactorOf(A, i, j))}`],
  };
}

/**
 * The block that works out the determinant as the sum of the entries of row i times their cofactors (0-based i), with
 * the row's index and its entries in the row's color.
 */
export function expansionBlock(A: EMat, i: number): Block {
  const n = A.length;
  const cols = Array.from({ length: n }, (_, j) => j);
  const row = texColor(ROW_COLOR, String(i + 1));
  const general = cols.map(j => `a_{${row}${j + 1}} C_{${row}${j + 1}}`).join(" + ");
  const numbers = cols.map(j => `${texColor(ROW_COLOR, fx(A[i][j]))}${px(cofactorOf(A, i, j))}`).join(" + ");
  const terms = cols.map(j => mulX(A[i][j], cofactorOf(A, i, j)));
  const total = terms.every(t => t) ? (terms as Fraction[]).reduce(add, fraction(0)) : null;
  return { left: "\\det A", lines: [`= ${general}`, `= ${numbers}`, `= ${sumX(terms)}`, `= ${tx(total)}`] };
}

/**
 * The blocks of the calculation for a mode (0-based i and j): the determinant; the minor; or the minor and the cofactor,
 * and, with `expand`, the expansion along row i. When there are several blocks, each has a heading ("Minor",
 * "Cofactor", "Determinant").
 */
export function detBlocks(A: EMat, mode: DetMode, i: number, j: number, expand = false): Block[] {
  if (mode === "det") {
    const color = (k: number, t: string) => texColor(TERM_COLORS[k], t);
    return [{ left: "\\det A", lines: A.length === 2 ? det2Lines(A, color) : det3Lines(A, color) }];
  }
  const blocks = [minorBlock(A, i, j)];
  if (mode === "cofactor") blocks.push(cofactorBlock(A, i, j));
  if (mode === "cofactor" && expand) blocks.push(expansionBlock(A, i));
  if (blocks.length > 1) ["Minor", "Cofactor", "Determinant"].forEach((title, k) => { if (blocks[k]) blocks[k].title = title; });
  return blocks;
}

/**
 * The matrix from typed entries, with null for an entry that is empty or isn't a number, and the position of the first
 * entry that isn't a number (null when every entry is a number or empty).
 */
export function parseMatrix(texts: string[][]): { A: EMat; bad: [number, number] | null; empty: boolean } {
  let bad: [number, number] | null = null, empty = false;
  const A = texts.map((row, i) => row.map((text, j) => {
    if (text.trim() === "") { empty = true; return null; }
    const x = parseEntry(text);
    if (!x && !bad) bad = [i, j];
    return x ? reduce(x) : null;
  }));
  return { A, bad, empty };
}

// ⋘──────── The figure ────────⋙

export const determinant: Widget = env => {
  const p = env.params;
  const mode: DetMode = p.mode === "minor" || p.mode === "cofactor" ? p.mode : "det";
  const start = (Array.isArray(p.matrix) ? p.matrix : [[1, 2, 3], [4, 5, 6], [7, 8, 10]]) as unknown[][];
  const n = Math.min(3, Math.max(2, start.length));
  let i = Math.min(n, Math.max(1, Number(p.i ?? (n === 2 ? 1 : 2)))) - 1;
  let j = Math.min(n, Math.max(1, Number(p.j ?? (n === 2 ? 2 : 3)))) - 1;
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--matrix");

  head.hidden = true;
  // The sentence with the menus for i and j, each in the color of its row or column, below the matrix.
  const sentence = document.createElement("div");
  sentence.className = "dict-figure__worked-head";
  if (mode !== "det") {
    const menu = (label: string, value: number, color: string, set: (v: number) => void) => {
      const select = document.createElement("select");
      select.className = "dict-figure__field";
      select.style.setProperty("--number-color", color);
      select.setAttribute("aria-label", label);
      for (let k = 0; k < n; k++) select.add(new Option(String(k + 1), String(k), k === value, k === value));
      select.addEventListener("change", () => { set(Number(select.value)); render(); });
      return select;
    };
    const words = document.createElement("span");
    words.className = "dict-figure__worked-sentence";
    words.append("Cross out row ", menu("The row to cross out", i, ROW_COLOR, v => { i = v; }), " and column ", menu("The column to cross out", j, COLUMN_COLOR, v => { j = v; }), ".");
    sentence.append(words);
  }

  // The matrix of boxes, after "A =".
  const matrixRow = document.createElement("div");
  matrixRow.className = "dict-figure__matrix-row";
  const name = document.createElement("span");
  const grid = document.createElement("span");
  grid.className = "dict-figure__matrix-input";
  grid.style.setProperty("--cols", String(n));
  const fields: HTMLInputElement[][] = [];
  for (let r = 0; r < n; r++) {
    fields.push([]);
    for (let c = 0; c < n; c++) {
      const input = document.createElement("input");
      Object.assign(input, { type: "text", inputMode: "decimal", autocomplete: "off", value: String(start[r]?.[c] ?? 0) });
      input.className = "dict-figure__field";
      input.setAttribute("aria-label", `Row ${r + 1}, column ${c + 1} of A`);
      keepNumberChars(input);
      input.addEventListener("input", render);
      grid.append(input);
      fields[r].push(input);
    }
  }
  matrixRow.append(name, grid);
  const calc = document.createElement("div");
  body.append(matrixRow);
  if (mode !== "det") body.append(sentence);
  body.append(calc);

  function render() {
    name.innerHTML = mathHTML("A =", render);
    // The color of each box: for a determinant, a diagonal or a term of the expansion. For a minor or a cofactor, the
    // boxes are plain; the calculation crosses out row i and column j.
    fields.forEach((row, r) => row.forEach((input, c) => {
      const k = mode !== "det" ? -1 : n === 2 ? (r === c ? 0 : 1) : r === 0 ? c : -1;
      input.style.setProperty("--number-color", k >= 0 ? TERM_COLORS[k] : "#5a6e8c");
    }));
    // A missing entry is "?" in the calculation, so that its lines stay in place.
    const { A, bad, empty } = parseMatrix(fields.map(row => row.map(f => f.value)));
    setHTML(calc, blocksHTML(detBlocks(A, mode, i, j, p.expand === true), render));
    setHTML(note, bad ? `Type a number in each entry of <i>A</i>, such as 3, −2, 0.5, or 1/3 (row ${bad[0] + 1}, column ${bad[1] + 1} isn't one).`
      : empty ? "Type a number in each entry of <i>A</i>." : "");
  }
  render();
  return () => {};
};
