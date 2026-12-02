// ╭───────────────────────────────────────────────────────────────╮
// │            The tool's settings in the page's address           │
// ╰───────────────────────────────────────────────────────────────╯
// Shared by the discrete linear system tool (../discrete_linear_system.ts) and its tests.
// The address holds the matrix, the starting state, the number of steps, the current step, and
// the view options, so a link opens the page as it was:
//   ?A=1,1;0.1,1&x0=-5,2&n=20&k=3&show=lp
// Entries are kept as typed (such as "1/4"). In `show`, l = eigenvector lines, p = eigenvector
// parts, and c = circle of starting states. A 3D system adds d=3, and A has three rows:
//   ?d=3&A=1,0,0;0,0.9,-0.4;0,0.4,0.9&x0=1,1,1&n=20&k=0&show=lp
// A link without d is read as 2D if A has four entries.

export interface SharedSettings {
  dim: 2 | 3;           // The size of A
  A: string[];          // The entries of A, row by row, as typed
  x0: string[];         // The coordinates of x₀, as typed
  steps: number;
  k: number;
  lines: boolean;
  parts: boolean;
  circle: boolean;
}

export const SHARE_KEYS = ["d", "A", "x0", "n", "k", "show"] as const;

// Entries are numbers, decimals, and fractions, so only a few characters need escaping.
const ENTRY = /^[-−–]?[0-9.]*(\/[-−–]?[0-9.]*)?$/;
const clean = (s: string) => s.trim().replace(/[−–]/g, "-");

/** The query parameters (without "?") for these settings. */
export function encodeSettings(s: SharedSettings): string[] {
  const show = `${s.lines ? "l" : ""}${s.parts ? "p" : ""}${s.circle ? "c" : ""}`;
  const rows = Array.from({ length: s.dim }, (_, i) => s.A.slice(i * s.dim, (i + 1) * s.dim).map(clean).join(","));
  return [
    ...(s.dim === 3 ? ["d=3"] : []),
    `A=${rows.join(";")}`,
    `x0=${s.x0.map(clean).join(",")}`,
    `n=${s.steps}`,
    `k=${s.k}`,
    `show=${show}`,
  ];
}

/**
 * The settings in a query string, each one only if it is present and valid. `isEntry` checks that
 * an entry can be read as a number. `stepChoices` lists the allowed numbers of steps.
 */
export function decodeSettings(search: string, isEntry: (s: string) => boolean, stepChoices: readonly number[]): Partial<SharedSettings> {
  const params = new Map<string, string>();
  for (const part of search.replace(/^\?/, "").split("&")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    try {
      params.set(decodeURIComponent(part.slice(0, i)), decodeURIComponent(part.slice(i + 1).replace(/\+/g, " ")));
    } catch { /* A malformed escape: skip this parameter */ }
  }
  const out: Partial<SharedSettings> = {};
  const entries = (text: string | undefined, n: number) => {
    const list = text?.split(/[,;]/).map(clean);
    return list && list.length === n && list.every(e => e !== "" && ENTRY.test(e) && isEntry(e)) ? list : undefined;
  };
  const d = params.get("d");
  let dim: 2 | 3 | undefined = d === "2" ? 2 : d === "3" ? 3 : undefined;
  const count = params.get("A")?.split(/[,;]/).length;
  if (dim === undefined && (count === 4 || count === 9)) dim = count === 9 ? 3 : 2;
  if (dim !== undefined) out.dim = dim;
  const A = entries(params.get("A"), (dim ?? 2) ** 2);
  if (A) out.A = A;
  const x0 = entries(params.get("x0"), dim ?? 2);
  if (x0) out.x0 = x0;
  const n = Number(params.get("n"));
  if (stepChoices.includes(n)) out.steps = n;
  const k = params.has("k") ? Number(params.get("k")) : NaN;
  if (Number.isInteger(k) && k >= 0) out.k = Math.min(k, out.steps ?? Math.max(...stepChoices));
  const show = params.get("show");
  if (show !== undefined && /^[lpc]*$/.test(show)) {
    out.lines = show.includes("l");
    out.parts = show.includes("p");
    out.circle = show.includes("c");
  }
  return out;
}
