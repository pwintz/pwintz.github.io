// ╭───────────────────────────────────────────────────────────────╮
// │     The discrete-time linear system x_{k+1} = A x_k in 3D      │
// ╰───────────────────────────────────────────────────────────────╯
// Shared by the discrete linear system tool (../discrete_linear_system.ts) and its tests.
//
// For a 3 × 3 matrix A, `eigenInfo3` splits space into the invariant subspaces ("blocks") of A,
// one for each distinct real eigenvalue and one for a pair of complex eigenvalues:
//   a real block:    the generalized eigenspace of λ, of dimension `mult` (the number of times λ
//                    is a root). Its eigenvectors span `eigvecs`; if they span the whole block,
//                    A multiplies the block by λ, and otherwise the block is "defective".
//   a complex block: the plane of u and w, where u + iw is an eigenvector for λ = a + bi. In the
//                    basis (u, w), A turns by the angle θ of λ and scales by r = |λ|:
//                    Au = au − bw and Aw = bu + aw.
// The blocks' bases together are a basis of space, so every x is a sum of one part in each block,
// and each part changes on its own: A^k x = A^k p₁ + A^k p₂ + ⋯.

import { blend, turnBetween } from "./system_math";

export type Vec3 = [number, number, number];
export type Mat3 = [Vec3, Vec3, Vec3];

export type Block3 =
  | { kind: "real"; value: number; mult: number; basis: Vec3[]; eigvecs: Vec3[] }
  | { kind: "complex"; re: number; im: number; modulus: number; angle: number; basis: [Vec3, Vec3] };

export interface EigenInfo3 {
  blocks: Block3[];     // The largest |λ| first
}

const EPS = 1e-9;

// ⋘──────── Vectors and matrices ────────⋙

export const dot3 = (x: Vec3, y: Vec3) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2];
export const norm3 = (x: Vec3) => Math.hypot(x[0], x[1], x[2]);
export const add3 = (x: Vec3, y: Vec3): Vec3 => [x[0] + y[0], x[1] + y[1], x[2] + y[2]];
export const scale3 = (s: number, x: Vec3): Vec3 => [s * x[0], s * x[1], s * x[2]];
export const cross3 = (x: Vec3, y: Vec3): Vec3 => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
export const apply3 = (A: Mat3, x: Vec3): Vec3 => [dot3(A[0], x), dot3(A[1], x), dot3(A[2], x)];
export const det3 = (A: Mat3) => dot3(A[0], cross3(A[1], A[2]));

export function matMul3(A: Mat3, B: Mat3): Mat3 {
  return A.map(row => [0, 1, 2].map(j => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j])) as Mat3;
}

export function matPow3(A: Mat3, n: number): Mat3 {
  let M: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let i = 0; i < n; i++) M = matMul3(A, M);
  return M;
}

/** x₀, x₁ = Ax₀, …, x_n. */
export function trajectory3(A: Mat3, x0: Vec3, n: number): Vec3[] {
  const xs: Vec3[] = [x0];
  for (let k = 0; k < n; k++) xs.push(apply3(A, xs[k]));
  return xs;
}

/** A − λI. */
const shift = (A: Mat3, lambda: number): Mat3 => A.map((row, i) => row.map((a, j) => (i === j ? a - lambda : a))) as Mat3;

/**
 * Scales a vector so that it reads simply: its component of smallest nonzero size becomes ±1 (so
 * (2, 4, 0) becomes (1, 2, 0)), and its first nonzero component is positive.
 */
export function niceVector3(v: Vec3): Vec3 {
  const sizes = v.map(Math.abs).filter(s => s > EPS * Math.max(1, norm3(v)));
  if (sizes.length === 0) return [0, 0, 0];
  let w = v.map(c => c / Math.min(...sizes)) as Vec3;
  const first = w.find(c => Math.abs(c) > EPS)!;
  if (first < 0) w = scale3(-1, w);
  // Clean rounding errors, so that 0.9999999999 reads as 1 and 1e-17 reads as 0.
  return w.map(c => (Math.abs(c - Math.round(c)) < 1e-9 ? Math.round(c) : c) + 0) as Vec3;
}

// ⋘──────── Eigenvalues: the roots of det(λI − A) ────────⋙

export type Root = { re: number; im: number };

/**
 * The roots of λ³ + bλ² + cλ + d, by Cardano's formulas. Repeated roots come out exactly
 * repeated: quantities that are zero up to rounding (relative to `scale`, the size of the matrix
 * entries) are set to zero. A complex pair comes last, with the positive imaginary part first.
 */
export function cubicRoots(b: number, c: number, d: number, scale = 1): Root[] {
  // λ = t − b/3 turns the cubic into t³ + pt + q.
  let p = c - (b * b) / 3;
  let q = (2 * b ** 3) / 27 - (b * c) / 3 + d;
  if (Math.abs(p) < 1e-11 * scale ** 2) p = 0;
  if (Math.abs(q) < 1e-11 * scale ** 3) q = 0;
  let disc = (q / 2) ** 2 + (p / 3) ** 3;
  if (Math.abs(disc) <= 1e-10 * Math.max((q / 2) ** 2, Math.abs(p / 3) ** 3)) disc = 0;
  const shiftBack = (t: number) => t - b / 3;
  if (disc > 0) {
    const s = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + s), v = Math.cbrt(-q / 2 - s);
    const re = shiftBack(-(u + v) / 2), im = (Math.sqrt(3) / 2) * Math.abs(u - v);
    return [{ re: shiftBack(u + v), im: 0 }, { re, im }, { re, im: -im }];
  }
  if (disc === 0) {
    const u = Math.cbrt(-q / 2);
    return [{ re: shiftBack(2 * u), im: 0 }, { re: shiftBack(-u), im: 0 }, { re: shiftBack(-u), im: 0 }];
  }
  // Three distinct real roots.
  const m = 2 * Math.sqrt(-p / 3);
  const phi = Math.acos(Math.min(1, Math.max(-1, (3 * q) / (p * m))));
  return [0, 1, 2].map(j => ({ re: shiftBack(m * Math.cos((phi - 2 * Math.PI * j) / 3)), im: 0 }));
}

/** The eigenvalues of A, as the roots of its characteristic polynomial. */
export function eigenvalues3(A: Mat3): Root[] {
  const tr = A[0][0] + A[1][1] + A[2][2];
  const minors = A[0][0] * A[1][1] - A[0][1] * A[1][0] + A[0][0] * A[2][2] - A[0][2] * A[2][0] + A[1][1] * A[2][2] - A[1][2] * A[2][1];
  const scale = Math.max(1, ...A.flat().map(Math.abs));
  const roots = cubicRoots(-tr, minors, -det3(A), scale);
  // Polish the simple real roots with Newton's method.
  const f = (x: number) => ((x - tr) * x + minors) * x - det3(A);
  const df = (x: number) => (3 * x - 2 * tr) * x + minors;
  return roots.map((r, i) => {
    const simple = r.im === 0 && roots.every((s, j) => j === i || s.im !== 0 || s.re !== r.re);
    if (!simple) return r;
    let x = r.re;
    for (let n = 0; n < 4; n++) {
      const slope = df(x);
      if (Math.abs(slope) < 1e-12) break;
      x -= f(x) / slope;
    }
    return { re: x, im: 0 };
  });
}

// ⋘──────── Null spaces ────────⋙

/**
 * A basis of the null space of M (the solutions of Mv = 0), of the dimension `dim` if given.
 * Otherwise, the dimension is found from the rank of M, with `tol` as the size of zero.
 */
export function nullBasis(M: Mat3, tol: number, dim?: number): Vec3[] {
  const rows = [...M].sort((r, s) => norm3(s) - norm3(r));
  const crosses = [cross3(M[0], M[1]), cross3(M[0], M[2]), cross3(M[1], M[2])].sort((r, s) => norm3(s) - norm3(r));
  const rank = dim !== undefined ? 3 - dim : norm3(crosses[0]) > tol * tol ? 2 : norm3(rows[0]) > tol ? 1 : 0;
  if (rank >= 2) return [niceVector3(crosses[0])];
  if (rank === 0) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  // Rank 1: the plane perpendicular to the largest row n. Of three simple vectors in that plane,
  // take the two that are furthest from parallel.
  const n = rows[0];
  const options: Vec3[] = [[n[1], -n[0], 0], [n[2], 0, -n[0]], [0, n[2], -n[1]]];
  let best: [Vec3, Vec3] = [options[0], options[1]];
  let size = -1;
  for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
    const s = norm3(cross3(options[i], options[j]));
    if (s > size) { size = s; best = [options[i], options[j]]; }
  }
  return best.map(niceVector3);
}

/** A complex eigenvector u + iw of A for λ = a + bi, scaled so that its largest component is 1. */
export function complexEigenvector(A: Mat3, re: number, im: number): [Vec3, Vec3] {
  // The rows of A − λI, as real and imaginary parts.
  const rows = A.map((row, i) => ({ re: row.map((x, j) => (i === j ? x - re : x)) as Vec3, im: row.map((_, j) => (i === j ? -im : 0)) as Vec3 }));
  // The (bilinear) cross product of two rows is orthogonal to both, so it solves (A − λI)v = 0.
  const cross = (r: typeof rows[0], s: typeof rows[0]) => ({
    re: add3(cross3(r.re, s.re), scale3(-1, cross3(r.im, s.im))),
    im: add3(cross3(r.re, s.im), cross3(r.im, s.re)),
  });
  const options = [cross(rows[0], rows[1]), cross(rows[0], rows[2]), cross(rows[1], rows[2])];
  const size = (v: typeof options[0]) => Math.hypot(norm3(v.re), norm3(v.im));
  const v = options.reduce((best, o) => (size(o) > size(best) ? o : best));
  // Divide by the largest component, so that component becomes 1.
  let j = 0;
  for (let i = 1; i < 3; i++) if (Math.hypot(v.re[i], v.im[i]) > Math.hypot(v.re[j], v.im[j])) j = i;
  const [p, q] = [v.re[j], v.im[j]];
  const m = p * p + q * q;
  const clean = (x: number) => (Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : x) + 0;
  const u = [0, 1, 2].map(i => clean((v.re[i] * p + v.im[i] * q) / m)) as Vec3;
  const w = [0, 1, 2].map(i => clean((v.im[i] * p - v.re[i] * q) / m)) as Vec3;
  return [u, w];
}

// ⋘──────── The blocks of A ────────⋙

export function eigenInfo3(A: Mat3): EigenInfo3 {
  const scale = Math.max(1, ...A.flat().map(Math.abs));
  const tol = 1e-7 * scale;
  const roots = eigenvalues3(A);
  const blocks: Block3[] = [];
  const complex = roots.find(r => r.im > 0);
  if (complex) {
    const [u, w] = complexEigenvector(A, complex.re, complex.im);
    blocks.push({
      kind: "complex", re: complex.re, im: complex.im, modulus: Math.hypot(complex.re, complex.im),
      angle: Math.atan2(complex.im, complex.re), basis: [u, w],
    });
  }
  // The distinct real roots, with how many times each is a root.
  const reals: { value: number; mult: number }[] = [];
  for (const r of roots) {
    if (r.im !== 0) continue;
    const same = reals.find(s => s.value === r.re);
    if (same) same.mult++; else reals.push({ value: r.re, mult: 1 });
  }
  for (const { value, mult } of reals) {
    const M = shift(A, value);
    if (mult === 1) {
      const v = nullBasis(M, tol, 1);
      blocks.push({ kind: "real", value, mult, basis: v, eigvecs: v });
      continue;
    }
    const found = nullBasis(M, tol);
    const eigvecs = found.length > mult ? found.slice(0, mult) : found;
    // If λ is defective, its block is the null space of (A − λI)^mult.
    const basis = eigvecs.length === mult ? eigvecs
      : mult === 3 ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] as Vec3[]
        : nullBasis(matMul3(M, M), tol * tol, 2);
    blocks.push({ kind: "real", value, mult, basis, eigvecs });
  }
  return { blocks: blocks.sort((p, q) => size(q) - size(p)) };
}

/** |λ| for the eigenvalue(s) of a block. */
export const size = (b: Block3) => (b.kind === "real" ? Math.abs(b.value) : b.modulus);

/** Whether A multiplies a real block by its eigenvalue (its eigenvectors span the block). */
export const isDiagonal = (b: Block3) => b.kind === "real" && b.eigvecs.length === b.mult;

// ⋘──────── Splitting a vector into its parts ────────⋙

/** The coefficients of x in the basis made of the blocks' bases, in order. */
export function blockCoordinates(info: EigenInfo3, x: Vec3): number[] {
  const B = info.blocks.flatMap(b => b.basis);
  // Cramer's rule, with the basis vectors as the columns.
  const d = dot3(B[0], cross3(B[1], B[2]));
  return [
    dot3(x, cross3(B[1], B[2])) / d,
    dot3(B[0], cross3(x, B[2])) / d,
    dot3(B[0], cross3(B[1], x)) / d,
  ];
}

/** The part of x in each block, in the order of the blocks. The parts add up to x. */
export function partsOf(info: EigenInfo3, x: Vec3): Vec3[] {
  if (info.blocks.length === 1) return [x];
  const c = blockCoordinates(info, x);
  let i = 0;
  return info.blocks.map(b => b.basis.reduce<Vec3>((p, v) => add3(p, scale3(c[i++], v)), [0, 0, 0]));
}

// ⋘──────── What happens as k grows ────────⋙

export type Fate3 = "decays" | "grows" | "bounded" | "saddle";

/**
 * The long-run behavior of x_k for a typical starting state, as for 2 × 2 matrices:
 *   "decays":  every |λ| < 1;
 *   "grows":   the largest |λ| is greater than 1 and the smallest is at least 1, or the largest
 *              |λ| is 1 and its block is defective;
 *   "saddle":  some |λ| > 1 and some |λ| < 1;
 *   "bounded": the largest |λ| is 1, and A multiplies its blocks without defect.
 */
export function fate3(info: EigenInfo3): Fate3 {
  const TOL = 1e-9;
  const sizes = info.blocks.map(size);
  const big = Math.max(...sizes), small = Math.min(...sizes);
  if (big < 1 - TOL) return "decays";
  if (big <= 1 + TOL) {
    const defective = info.blocks.some(b => size(b) > 1 - TOL && b.kind === "real" && !isDiagonal(b));
    return defective ? "grows" : "bounded";
  }
  return small < 1 - TOL ? "saddle" : "grows";
}

// ⋘──────── Between two steps (for the animation) ────────⋙
// As in 2D: each part moves on its own. A part that A multiplies by λ scales smoothly (through 0
// if λ < 0). A part in a complex block turns in its plane, in the basis (u, w). A part in a
// defective block turns toward its image and scales geometrically.

/** The point between p (t = 0) and q (t = 1) that turns in the plane of p and q and scales geometrically. */
export function turnBetween3(p: Vec3, q: Vec3, t: number): Vec3 {
  const r0 = norm3(p), r1 = norm3(q);
  const linear = () => add3(p, scale3(t, add3(q, scale3(-1, p))));
  if (r0 < EPS || r1 < EPS) return linear();
  const cos = Math.min(1, Math.max(-1, dot3(p, q) / (r0 * r1)));
  const angle = Math.acos(cos);
  if (angle > Math.PI - 1e-6) return linear();
  const r = blend(r0, r1, t);
  if (angle < 1e-9) return scale3(r / r0, p);
  const s = Math.sin(angle);
  const dir = add3(scale3(Math.sin((1 - t) * angle) / (s * r0), p), scale3(Math.sin(t * angle) / (s * r1), q));
  return scale3(r, dir);
}

/** The point a fraction t of the way through the step from p to Ap. */
export function stepBetween3(A: Mat3, info: EigenInfo3, p: Vec3, t: number): Vec3 {
  if (t <= 0) return p;
  const q = apply3(A, p);
  if (t >= 1) return q;
  const c = blockCoordinates(info, p);
  let i = 0;
  let out: Vec3 = [0, 0, 0];
  for (const b of info.blocks) {
    const coeffs = b.basis.map(() => c[i++]);
    const part = b.basis.reduce<Vec3>((s, v, j) => add3(s, scale3(coeffs[j], v)), [0, 0, 0]);
    if (b.kind === "complex") {
      // (α, β) ↦ (aα + bβ, −bα + aβ) in the basis (u, w).
      const [al, be] = coeffs;
      const [x, y] = turnBetween([al, be], [b.re * al + b.im * be, -b.im * al + b.re * be], t);
      out = add3(out, add3(scale3(x, b.basis[0]), scale3(y, b.basis[1])));
    } else if (isDiagonal(b)) {
      out = add3(out, scale3(blend(1, b.value, t), part));
    } else {
      out = add3(out, turnBetween3(part, apply3(A, part), t));
    }
  }
  return out;
}
