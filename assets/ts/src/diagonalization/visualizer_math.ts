// ╭───────────────────────────────────────────────────────────────╮
// │            The diagonalization picture: plain numbers           │
// ╰───────────────────────────────────────────────────────────────╯
// Floating-point helpers for the picture (visualizer.ts), kept apart from the drawing so they can
// be tested: the factor animation's linear map, and e^{At} from P and D.

export type Mat = number[][];

const identity = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
export const mul = (a: Mat, b: Mat): Mat => a.map(row => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));
export const apply = (a: Mat, v: number[]): number[] => a.map(row => row.reduce((s, x, k) => s + x * v[k], 0));
const lerp = (a: Mat, b: Mat, u: number): Mat => a.map((row, i) => row.map((x, j) => (1 - u) * x + u * b[i][j]));
const diag = (d: number[]): Mat => d.map((x, i) => d.map((_, j) => (i === j ? x : 0)));

/** The inverse of a small invertible matrix, by Gauss–Jordan elimination with partial pivoting. */
export function inverse(M: Mat): Mat {
  const n = M.length;
  const a = M.map((row, i) => [...row, ...identity(n)[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
    [a[c], a[p]] = [a[p], a[c]];
    const pivot = a[c][c];
    a[c] = a[c].map(x => x / pivot);
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = a[r][c];
      a[r] = a[r].map((x, j) => x - f * a[c][j]);
    }
  }
  return a.map(row => row.slice(n));
}

/**
 * The linear map at time s of the factor animation A = P D P⁻¹, as three moves of one second each:
 * from I to P⁻¹ (into eigenvector coordinates), then to D P⁻¹ (stretching along the axes), then to
 * P D P⁻¹ = A (back to the standard coordinates). Each move goes in a straight line between matrices.
 */
export function morph(P: Mat, D: number[], s: number): Mat {
  const n = P.length;
  const I = identity(n), Pinv = inverse(P), Dm = diag(D);
  const t = Math.min(Math.max(s, 0), 3);
  if (t <= 1) return lerp(I, Pinv, t);
  if (t <= 2) return mul(lerp(I, Dm, t - 1), Pinv);
  return mul(mul(lerp(I, P, t - 2), Dm), Pinv);
}

/** e^{At} = P e^{Dt} P⁻¹ for real P and D. */
export function expAt(P: Mat, D: number[], t: number): Mat {
  return mul(mul(P, diag(D.map(x => Math.exp(x * t)))), inverse(P));
}

/** The move a time s on the timeline is in: 0 (P⁻¹, from 0 to 1), 1 (D, from 1 to 2), or 2 (P, from 2 to 3). */
export const moveStage = (s: number): number => Math.min(2, Math.max(0, Math.floor(s)));
/** The named point the move at time s is heading to: 0 (x, only at the start), 1 (P⁻¹x), 2 (DP⁻¹x), or 3 (PDP⁻¹x = Ax). */
export const movePoint = (s: number): number => Math.min(3, Math.max(0, Math.ceil(s)));

/**
 * The integer ranges of grid coordinates [k₁min, k₁max], [k₂min, k₂max] whose grid lines cover the
 * view from `lo` to `hi`, for a 2D grid whose coordinates c map to the plane by MP (point = MP·c).
 * The view's corners, in grid coordinates, bound the ranges, so the lines reach every edge. Null
 * when MP is singular (the grid has collapsed onto a line).
 */
export function gridRange(MP: Mat, lo: number[], hi: number[]): [number, number][] | null {
  const [[a, b], [c, d]] = MP;
  const det = a * d - b * c;
  const scale = Math.max(...MP.flat().map(Math.abs), 1e-12);
  if (Math.abs(det) < 1e-9 * scale * scale) return null;
  const inv = [[d / det, -b / det], [-c / det, a / det]];
  const corners = [[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]].map(p => apply(inv, p));
  return [0, 1].map(i => {
    const vals = corners.map(q => q[i]);
    return [Math.floor(Math.min(...vals)), Math.ceil(Math.max(...vals))] as [number, number];
  });
}
