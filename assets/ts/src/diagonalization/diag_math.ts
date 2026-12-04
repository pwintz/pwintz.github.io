// ╭───────────────────────────────────────────────────────────────╮
// │              Diagonalization: exact math and problems          │
// ╰───────────────────────────────────────────────────────────────╯
// The math behind /tools/diagonalization/ (see ../diagonalization.ts): the page's own
// diagonalization A = PDP⁻¹, the check of a student's P and D (any column order, any scaling, and,
// for a repeated eigenvalue, any basis of its eigenspace), the matrices C in Aᵏ = Σ λᵏ C and
// e^{At} = Σ e^{λt} C, random problems, and their encoding in the page's address.
//
// Every calculation is exact. Real problems use fractions; the complex level uses a + bi with
// fractions a and b (../complex/complex_math.ts). P and D are complex matrices in both cases (with
// zero imaginary parts for real problems), so one check serves every level.

import { Fraction, equals, isZero, neg, parseEntry, reduce } from "../matrix/fraction";
import { FMat, matMul } from "../matrix/linalg";
import {
  C, CMat, ceq, cIsZero, cinverse, cmatMul, cmul, cx, toC,
} from "../complex/complex_math";
import {
  F, diag, eigen2, eigenvector2, fromInts, identity, rationalEigen, similar, toNum,
} from "../eigen/eigen_math";

export { F, fromInts };
export const toNumber = toNum;

// ⋘──────── Problems ────────⋙

export type Kind = "given2" | "full2" | "power2" | "exp2" | "complex2" | "given3" | "diag3";
export const KINDS: readonly Kind[] = ["given2", "full2", "power2", "exp2", "complex2", "given3", "diag3"];

/** The kinds whose last step is Aᵏ for one power k. */
export const usesPower = (kind: Kind) => kind === "given2" || kind === "full2" || kind === "complex2" || kind === "given3";
/** The size of the matrix each kind uses. */
export const kindSize = (kind: Kind) => (kind.endsWith("3") ? 3 : 2);
/** The kinds whose last step is e^{At}. */
export const usesExp = (kind: Kind) => kind === "exp2" || kind === "diag3";

export interface Problem {
  kind: Kind;
  A: FMat;
  k?: number;         // The power in the last step, for the kinds that use one
}

// ⋘──────── The page's diagonalization ────────⋙

export interface Diagonalization {
  P: CMat;
  D: CMat;
  values: C[];                                   // The diagonal of D, in order
  spaces: { value: C; basis: CMat }[];           // basis: the columns of P for that value, as a list of vectors
  complex: boolean;
}

const real = (x: Fraction): C => ({ re: reduce(x), im: F(0) });
const diagC = (values: C[]): CMat => values.map((z, i) => values.map((_, j) => (i === j ? z : cx(0, 0))));
const columnsToMat = (cols: C[][]): CMat => cols[0].map((_, i) => cols.map(c => c[i]));

/** Scales a vector so its first nonzero entry is positive (the entries are already integers with no common factor). */
function positiveFirst(v: Fraction[]): Fraction[] {
  const first = v.find(x => !isZero(x));
  return first && first.num < 0n ? v.map(neg) : v;
}

/**
 * The page's A = PDP⁻¹: eigenvalues in increasing order (complex ones a + bi, then a − bi), each
 * eigenvector with integer entries, no common factor, and its first nonzero entry positive. Null
 * when A isn't diagonalizable, or its eigenvalues can't be typed: irrational, or complex with
 * irrational parts (or complex for a 3 × 3 matrix).
 */
export function diagonalize(A: FMat): Diagonalization | null {
  const n = A.length;
  const e = rationalEigen(A);
  if (e.complete) {
    if (e.spaces.reduce((sum, s) => sum + s.basis.length, 0) !== n) return null;
    const spaces = e.spaces.map(s => ({ value: real(s.value), basis: s.basis.map(v => positiveFirst(v).map(real)) }));
    const values = spaces.flatMap(s => s.basis.map(() => s.value));
    const P = columnsToMat(spaces.flatMap(s => s.basis));
    return { P, D: diagC(values), values, spaces, complex: false };
  }
  if (n !== 2) return null;
  const e2 = eigen2(A);
  if (e2.kind !== "complex" || e2.r !== -1n) return null;
  const spaces = e2.roots.map(root => {
    const value: C = { re: reduce(root.a), im: reduce(root.b) };
    const v = eigenvector2(A, root).map(s => ({ re: reduce(s.a), im: reduce(s.b) }));
    return { value, basis: [v] };
  });
  const values = spaces.map(s => s.value);
  return { P: columnsToMat(spaces.map(s => s.basis[0])), D: diagC(values), values, spaces, complex: true };
}

// ⋘──────── Checking a student's P and D ────────⋙

export interface PDVerdict { ok: boolean; message?: string; marks: (boolean | null)[] }

/**
 * Whether A = PDP⁻¹: D diagonal, with the eigenvalues of A on its diagonal (each as many times as
 * it is a root of the characteristic polynomial), each column of P an eigenvector for the matching
 * diagonal entry of D, and P invertible. marks: P's entries, then D's, row by row.
 */
export function checkPD(A: FMat, P: CMat, D: CMat): PDVerdict {
  const n = A.length;
  const page = diagonalize(A);
  const pMarks: (boolean | null)[][] = P.map(row => row.map(() => true));
  const dMarks: (boolean | null)[][] = D.map((row, i) => row.map((_, j) => (i === j ? true : null)));
  const verdict = (ok: boolean, message?: string): PDVerdict => ({ ok, message, marks: [...pMarks.flat(), ...dMarks.flat()] });

  // D diagonal.
  let offDiagonal = false;
  D.forEach((row, i) => row.forEach((z, j) => {
    if (i !== j) {
      dMarks[i][j] = cIsZero(z);
      if (!cIsZero(z)) offDiagonal = true;
    }
  }));
  if (offDiagonal) {
    pMarks.forEach(row => row.fill(null));
    D.forEach((_, i) => { dMarks[i][i] = null; });
    return verdict(false, "D must be diagonal: every entry off the diagonal is 0.");
  }

  // The diagonal of D: the eigenvalues, with multiplicity.
  const left = page ? [...page.values] : [];
  const diagonalRight = D.map((row, i) => {
    const k = left.findIndex(z => ceq(z, row[i]));
    if (k < 0) return false;
    left.splice(k, 1);
    return true;
  });
  if (!diagonalRight.every(Boolean)) {
    diagonalRight.forEach((right, i) => { dMarks[i][i] = right; });
    pMarks.forEach(row => row.fill(null));
    return verdict(false, "The diagonal of D must be the eigenvalues of A, each as many times as it is a root of the characteristic polynomial.");
  }

  // Each column of P an eigenvector for its diagonal entry of D.
  const AC = toC(A);
  const bad: number[] = [];
  for (let j = 0; j < n; j++) {
    const col = P.map(row => [row[j]]);
    const Av = cmatMul(AC, col).map(r => r[0]);
    const lv = col.map(r => cmul(D[j][j], r[0]));
    if (col.every(r => cIsZero(r[0])) || !Av.every((z, i) => ceq(z, lv[i]))) bad.push(j);
  }
  if (bad.length > 0) {
    for (const j of bad) pMarks.forEach(row => { row[j] = false; });
    const j = bad[0] + 1;
    return verdict(false, `Column ${j} of P must be an eigenvector for the ${ordinal(j)} diagonal entry of D, ${cTexPlain(D[j - 1][j - 1])}: a nonzero vector with A times it equal to ${cTexPlain(D[j - 1][j - 1])} times it.`);
  }

  // P invertible.
  if (cinverse(P) === null) {
    pMarks.forEach(row => row.fill(false));
    return verdict(false, "The columns of P must be linearly independent, so P is invertible. For a repeated eigenvalue, use a basis of its eigenspace.");
  }
  return verdict(true);
}

const ordinal = (j: number) => (j === 1 ? "first" : j === 2 ? "second" : j === 3 ? "third" : `${j}th`);
/** A complex number as plain text for messages, such as "2", "1 − i", or "−3i". */
function cTexPlain(z: C): string {
  const re = reduce(z.re), im = reduce(z.im);
  const t = (x: Fraction) => (x.den === 1n ? `${x.num}` : `${x.num}/${x.den}`).replace("-", "−");
  if (isZero(im)) return t(re);
  const abs = im.num < 0n ? neg(im) : im;
  const imPart = `${equals(abs, F(1)) ? "" : t(abs)}i`;
  if (isZero(re)) return `${im.num < 0n ? "−" : ""}${imPart}`;
  return `${t(re)} ${im.num < 0n ? "−" : "+"} ${imPart}`;
}

// ⋘──────── Powers and the parts of Aᵏ and e^{At} ────────⋙

/** Aᵏ for an integer k ≥ 0. */
export function powerOf(A: FMat, k: number): FMat {
  let M = identity(A.length);
  for (let i = 0; i < k; i++) M = matMul(M, A);
  return M;
}

/**
 * For a diagonalizable A with real eigenvalues: one matrix C per distinct eigenvalue λ, from the
 * least to the greatest, with Aᵏ = Σ λᵏ C and e^{At} = Σ e^{λt} C. C = P E P⁻¹, where E keeps the
 * diagonal entries of λ (1) and zeros the others; C doesn't depend on the choice of P.
 */
export function components(A: FMat): { value: Fraction; C: FMat }[] {
  const d = diagonalize(A);
  if (!d || d.complex) throw new Error("components: A must be diagonalizable with real eigenvalues");
  const Pinv = cinverse(d.P)!;
  return d.spaces.map(s => {
    const E = diagC(d.values.map(z => cx(ceq(z, s.value) ? 1 : 0, 0)));
    const C = cmatMul(cmatMul(d.P, E), Pinv).map(row => row.map(z => reduce(z.re)));
    return { value: reduce(s.value.re), C };
  });
}

/** The parts of e^{At} (or Aᵏ) written out from a student's P and D: one C per distinct diagonal entry, in increasing order. */
export function componentsFrom(P: CMat, D: CMat): { value: C; C: CMat }[] | null {
  const Pinv = cinverse(P);
  if (!Pinv) return null;
  const values: C[] = [];
  D.forEach((row, i) => { if (!values.some(z => ceq(z, row[i]))) values.push(row[i]); });
  values.sort((a, b) => toNum(a.re) - toNum(b.re) || toNum(b.im) - toNum(a.im));
  return values.map(value => {
    const E = D.map((row, i) => row.map((_, j) => cx(i === j && ceq(D[i][i], value) ? 1 : 0, 0)));
    return { value, C: cmatMul(cmatMul(P, E), Pinv) };
  });
}

// ⋘──────── Random problems ────────⋙

type Rng = () => number;
const randInt = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
const pick = <T>(rng: Rng, items: T[]): T => items[Math.floor(rng() * items.length)];
function distinctInts(rng: Rng, count: number, lo: number, hi: number): number[] {
  const out: number[] = [];
  while (out.length < count) {
    const x = randInt(rng, lo, hi);
    if (!out.includes(x)) out.push(x);
  }
  return out;
}
const maxAbs = (M: FMat) => Math.max(...M.flat().map(x => Math.abs(toNum(x))));

/** A power k in [lo, hi] with every entry of Aᵏ at most 500, or null if there is none. */
function powerFor(A: FMat, rng: Rng, lo: number, hi: number): number | null {
  const ok = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(k => maxAbs(powerOf(A, k)) <= 500);
  return ok.length ? pick(rng, ok) : null;
}

function randomMatrix(kind: Kind, rng: Rng): FMat | null {
  if (kind === "complex2") {
    const a = randInt(rng, -2, 2), b = randInt(rng, 1, 2);
    return similar(fromInts([[a, -b], [b, a]]), rng, 9);
  }
  if (kindSize(kind) === 2) {
    // For a formula Aᵏ = λ₁ᵏ C₁ + λ₂ᵏ C₂, no λ = 0 (0ᵏ isn't a clean term).
    const values = kind === "power2" ? distinctInts(rng, 2, -3, 4).map(x => x || 5) : distinctInts(rng, 2, -3, 4);
    return similar(diag(values), rng, 9);
  }
  if (rng() < 0.4) {
    const [l, m] = distinctInts(rng, 2, -2, 3);
    return similar(diag([l, l, m]), rng, 7);
  }
  return similar(diag(distinctInts(rng, 3, -2, 3)), rng, 7);
}

export function randomProblem(kind: Kind, rng: Rng = Math.random): Problem {
  for (;;) {
    const A = randomMatrix(kind, rng);
    if (!A) continue;
    if (!usesPower(kind)) return { kind, A };
    const [lo, hi] = kind === "complex2" ? [2, 5] : kind === "given3" ? [2, 4] : [3, 6];
    const k = powerFor(A, rng, lo, hi);
    if (k !== null) return { kind, A, k };
  }
}

/**
 * Why a problem (such as one the student designs) can't be practiced, or null if it can: the
 * matrix's size, whether it is diagonalizable, whether its eigenvalues can be typed, whether they
 * are real or complex as the kind needs, and the power k.
 */
export function problemError(p: Problem): string | null {
  const n = kindSize(p.kind);
  if (p.A.length !== n || p.A.some(r => r.length !== n)) return `This kind of problem uses a ${n} × ${n} matrix.`;
  if (usesPower(p.kind) && (p.k === undefined || !Number.isInteger(p.k) || p.k < 1 || p.k > 12)) {
    return "Enter a power k from 1 to 12.";
  }
  const e = rationalEigen(p.A);
  if (e.complete) {
    if (e.spaces.reduce((sum, s) => sum + s.basis.length, 0) !== n) {
      return `This matrix isn't diagonalizable: it has fewer than ${n} linearly independent eigenvectors. Practice deciding that on the Eigenvalues and Eigenvectors page.`;
    }
    if (p.kind === "complex2") return "This matrix has real eigenvalues. Choose one whose characteristic polynomial has no real roots, such as [1, −1; 1, 1], or choose another kind of problem.";
    return null;
  }
  if (n === 2) {
    const e2 = eigen2(p.A);
    if (e2.kind === "complex") {
      if (e2.r !== -1n) return "This matrix's complex eigenvalues have an irrational imaginary part, so they can't be typed as answers. Choose a matrix whose eigenvalues are a ± bi with a and b rational.";
      if (p.kind !== "complex2") return "This matrix has complex eigenvalues. Choose the “Complex eigenvalues” problem instead.";
      return null;
    }
  }
  return "This matrix's eigenvalues aren't all rational numbers, so they can't be typed as answers. Choose a matrix whose characteristic polynomial factors over the rationals.";
}

// ⋘──────── Problems in the URL ────────⋙
// "dk=full2&A=4,-2;1,1&n=4".

export const URL_KEYS = ["dk", "A", "n"] as const;
const entryText = (x: Fraction) => { const f = reduce(x); return f.den === 1n ? `${f.num}` : `${f.num}/${f.den}`; };

export function encodeProblem(p: Problem): string {
  const params = new URLSearchParams();
  params.set("dk", p.kind);
  params.set("A", p.A.map(row => row.map(entryText).join(",")).join(";"));
  if (p.k !== undefined) params.set("n", `${p.k}`);
  return params.toString().replace(/%2C/g, ",").replace(/%3B/g, ";").replace(/%2F/g, "/");
}

/** The problem in a URL query, or null if there is none or it can't be practiced. */
export function decodeProblem(query: string): Problem | null {
  const params = new URLSearchParams(query);
  const kind = params.get("dk") as Kind | null;
  const rows = params.get("A");
  if (!kind || !KINDS.includes(kind) || !rows) return null;
  const A = rows.split(";").map(r => r.split(",").map(s => (s.trim() === "" ? null : parseEntry(s))));
  if (A.some(r => r.some(x => x === null))) return null;
  const p: Problem = { kind, A: (A as Fraction[][]).map(r => r.map(reduce)) };
  const k = params.get("n");
  if (usesPower(kind)) {
    if (k === null || !/^\d+$/.test(k)) return null;
    p.k = Number(k);
  }
  return problemError(p) === null ? p : null;
}

// ⋘──────── Examples ────────⋙
// The page's Examples menu (../diagonalization.ts).

const ex = (kind: Kind, rows: number[][], k?: number): Problem => (k === undefined ? { kind, A: fromInts(rows) } : { kind, A: fromInts(rows), k });
export const EXAMPLES: Record<string, Problem> = {
  given23: ex("given2", [[4, -2], [1, 1]], 4),
  givenSym: ex("given2", [[2, 1], [1, 2]], 5),
  full12: ex("full2", [[0, 1], [-2, 3]], 5),
  fullNeg: ex("full2", [[1, 2], [2, 1]], 4),
  fib: ex("power2", [[1, 1], [2, 0]]),
  power13: ex("power2", [[2, 1], [1, 2]]),
  expDamped: ex("exp2", [[0, 1], [-2, -3]]),
  expSaddle: ex("exp2", [[1, 2], [2, 1]]),
  rotation: ex("complex2", [[0, -1], [1, 0]], 4),
  spiral: ex("complex2", [[1, -1], [1, 1]], 4),
  given3Distinct: ex("given3", [[1, 1, 0], [0, 2, 1], [0, 0, 3]], 3),
  given3Repeated: ex("given3", [[2, 0, 0], [0, 2, 0], [1, -1, 3]], 3),
  diag3Distinct: ex("diag3", [[2, 0, 0], [1, 3, 0], [0, 1, -1]]),
  diag3Repeated: ex("diag3", [[5, 3, -3], [0, 2, 0], [6, 6, -4]]),
};
