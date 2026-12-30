// ╭───────────────────────────────────────────────────────────────╮
// │      Integral transforms, split into the parts of a function    │
// ╰───────────────────────────────────────────────────────────────╯
// The math of the integral-transform figure (integral_transform.ts), with no drawing: the kernels, the functions f, the
// integral of f times a kernel over each of the three parts A, B, and C of f, and the calculation in TeX.
// Below, u is the variable of integration (y, τ, or t), v is the input of the output function (x, t, or s), and b is
// the upper limit of integration, which the figure sweeps to the right.

import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { clamp } from "./kit";
import { fixed, texColor, texNumber } from "./widget";

export type TransformName = "weierstrass" | "convolution" | "laplace";
export type GName = "decay" | "box" | "bell";
export type FnName = "blocks" | "step" | "decay" | "bell" | "wave";

/** The names, the colors, and (for the blocks) the starting heights of the three parts of f. */
export const PARTS = ["A", "B", "C"];
export const PART_COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen];
export const LIMIT_COLOR = SUM_VIOLET;
const HEIGHTS = [1, 0.5, 1.2];

export interface Transform {
  /** The TeX names of the variable of integration and of the output's variable. */
  u: string; v: string;
  /** The header of the output's plot. */
  title: string;
  /** The output at v, in TeX, such as F(x), for v in TeX. */
  output(v: string): string;
  /** The kernel, and its TeX for v in TeX: as the page's definition names it, and with its formula, without its constant. */
  kernel(v: number, u: number): number;
  kernelName(v: string): string;
  kernelTex(v: string): string;
  /** A constant factor of the kernel, in TeX. */
  constantTex: string;
  /** The interval of u outside of which the kernel at v is 0 or too small to matter. */
  reach(v: number): [number, number];
  /** The interval of u outside of which the kernel at v is exactly 0 (so the integral covers only this interval). */
  support(v: number): [number, number];
  /** The integral starts at 0 instead of −∞. */
  half: boolean;
  /** The axes' ranges, the plots' tops (for the output, the highest one: see outputScale), and the value of v at the start. */
  inRange: [number, number]; outRange: [number, number]; productMax: number; outMax: number; at: number;
}

/** A value of v in a formula: negative numbers in parentheses, where a product needs them. */
const factor = (v: string) => (v.startsWith("-") ? `(${v})` : v);

const line = (): [number, number] => [-Infinity, Infinity];

/** The functions g of the convolution: g(t), its TeX and its condition on t, and the matching parts of the kernel g(t − τ). */
export const G: Record<GName, { tex: string; condition: string } & Pick<Transform, "kernel" | "kernelTex" | "reach" | "support">> = {
  decay: {
    tex: "e^{-t}", condition: "t \\geq 0", kernel: (t, tau) => (tau <= t ? Math.exp(tau - t) : 0), kernelTex: v => `e^{-(${v} - \\tau)}`,
    reach: t => [t - 40, t], support: t => [-Infinity, t],
  },
  // Where g is 1, the integrand is just f(τ).
  box: {
    tex: "1", condition: "0 \\leq t \\leq 1", kernel: (t, tau) => (tau <= t + 1e-9 && tau >= t - 1 - 1e-9 ? 1 : 0), kernelTex: () => "",
    reach: t => [t - 1, t], support: t => [t - 1, t],
  },
  bell: {
    tex: "e^{-t^2}", condition: "", kernel: (t, tau) => Math.exp(-((t - tau) ** 2)), kernelTex: v => `e^{-(${v} - \\tau)^2}`,
    reach: t => [t - 7, t + 7], support: line,
  },
};

export const TRANSFORMS: Record<TransformName, Transform> = {
  weierstrass: {
    u: "y", v: "x", title: "Transform", output: v => `F(${v})`,
    kernel: (x, y) => Math.exp(-((x - y) ** 2) / 4) / Math.sqrt(4 * Math.PI),
    kernelName: v => `e^{-(${v} - y)^2/4}`, kernelTex: v => `e^{-(${v} - y)^2/4}`, constantTex: "\\frac{1}{\\sqrt{4 \\pi}} ",
    reach: x => [x - 13, x + 13], support: line, half: false,
    inRange: [-6, 6], outRange: [-6, 6], productMax: 0.45, outMax: 1.6, at: 0.5,
  },
  // The convolution with g, which State.g chooses (see transformOf).
  convolution: {
    u: "\\tau", v: "t", title: "Convolution", output: v => `(f \\ast g)(${v})`,
    ...G.decay, kernelName: v => `g(${v} - \\tau)`, constantTex: "", half: false,
    inRange: [-4, 8], outRange: [-4, 8], productMax: 1.6, outMax: 3.2, at: 2,
  },
  laplace: {
    u: "t", v: "s", title: "Transform", output: v => `F(${v})`,
    kernel: (s, t) => Math.exp(-s * t),
    kernelName: v => `e^{-${factor(v)} t}`, kernelTex: v => `e^{-${factor(v)} t}`, constantTex: "",
    reach: s => [0, s > 1e-9 ? 40 / s : Infinity], support: line, half: true,
    inRange: [0, 4], outRange: [-0.5, 4], productMax: 1.6, outMax: 6.3, at: 0.5,
  },
};

export interface Fn {
  /** f(u), except for the blocks, whose values are their heights. */
  at?(u: number): number;
  /** f(u) in TeX, for u in TeX: on its button, and as a factor in the integral. */
  tex(u: string): string;
  factorTex?(u: string): string;
  /** f is 0 for u < 0. */
  positive?: boolean;
  /** The interval of u outside of which f is 0 or too small to matter. */
  reach: [number, number];
  /** The edges of A, B, and C, for each transform. */
  edges: Record<TransformName, number[]>;
}

const everywhere: [number, number] = [-Infinity, Infinity];

export const FUNCTIONS: Record<FnName, Fn> = {
  blocks: { tex: () => "", reach: everywhere, edges: { weierstrass: [-3, -1, 1, 3], convolution: [-3, -1, 1, 3], laplace: [0, 1, 2, 3] } },
  step: {
    at: () => 1, tex: () => "1", factorTex: () => "(1) \\,", positive: true, reach: [0, Infinity],
    edges: { weierstrass: [0, 2, 4, Infinity], convolution: [0, 2, 4, Infinity], laplace: [0, 1, 2, Infinity] },
  },
  decay: {
    at: u => Math.exp(-u), tex: u => `e^{-${u}}`, positive: true, reach: [0, 60],
    edges: { weierstrass: [0, 0.6, 1.6, Infinity], convolution: [0, 0.6, 1.6, Infinity], laplace: [0, 0.5, 1.5, Infinity] },
  },
  bell: {
    at: u => Math.exp(-u * u), tex: u => `e^{-${u}^2}`, reach: [-7, 7],
    edges: { weierstrass: [-Infinity, -0.5, 0.5, Infinity], convolution: [-Infinity, -0.5, 0.5, Infinity], laplace: [0, 0.4, 0.9, Infinity] },
  },
  wave: {
    at: u => Math.sin(u) ** 2, tex: u => `\\sin^2(${u})`, factorTex: u => `\\sin^2(${u}) \\,`, reach: everywhere,
    edges: { weierstrass: [-Infinity, 0, Math.PI, Infinity], convolution: [-Infinity, 0, Math.PI, Infinity], laplace: [0, 1, 2, Infinity] },
  },
};

/** What the reader has chosen: the function f, the heights of the blocks, the edges of the parts A, B, and C, and g. */
export interface State { transform: TransformName; fn: FnName; heights: number[]; edges: number[]; g: GName }

/** The transform, with the chosen g if it is a convolution. */
export const transformOf = (s: State): Transform => {
  const t = TRANSFORMS[s.transform];
  if (s.transform !== "convolution") return t;
  const { kernel, kernelTex, reach, support } = G[s.g];
  return { ...t, kernel, kernelTex, reach, support };
};

export const initialState = (transform: TransformName, fn: FnName, g: GName = "decay"): State =>
  ({ transform, fn, g, heights: [...HEIGHTS], edges: [...FUNCTIONS[fn].edges[transform]] });

/** f(u), for u in the part `part` (0 for A, 1 for B, 2 for C) of f. */
export const fAt = (s: State, u: number, part: number): number => FUNCTIONS[s.fn].at?.(u) ?? s.heights[part];

/** The part of f that spans `part`, as far as the plot of f shows it. */
export function shownPart(s: State, part: number): [number, number] {
  const [a, b] = TRANSFORMS[s.transform].inRange;
  return [Math.max(a, s.edges[part]), Math.min(b, s.edges[part + 1])];
}

// ⋘──────── The integrals ────────⋙

// The nodes and the weights of Gauss–Legendre quadrature with 5 nodes on [−1, 1].
const GAUSS: [number, number][] = [
  [0, 0.5688888888888889], [0.5384693101056831, 0.47862867049936647], [-0.5384693101056831, 0.47862867049936647],
  [0.906179845938664, 0.23692688505618908], [-0.906179845938664, 0.23692688505618908],
];

/**
 * The integral of f times the kernel at v over one part of f, up to the upper limit b: the thickness of the part's layer
 * at v, for b = ∞. Infinite if the integral diverges.
 */
export function partIntegral(s: State, part: number, v: number, b = Infinity): number {
  const t = transformOf(s), f = FUNCTIONS[s.fn].reach, k = t.reach(v);
  const from = Math.max(s.edges[part], k[0], f[0]), to = Math.min(s.edges[part + 1], b, k[1], f[1]);
  if (!(to > from)) return 0;
  if (to === Infinity) return Infinity;
  const n = Math.ceil((to - from) / 0.75), half = (to - from) / n / 2;
  let sum = 0;
  for (let i = 0; i < n; i++)
    for (const [node, weight] of GAUSS) {
      const u = from + half * (2 * i + 1 + node);
      sum += weight * fAt(s, u, part) * t.kernel(v, u);
    }
  return sum * half;
}

/** Whether the transform of f diverges at v: the Laplace transform of the step or the wave, for s ≤ 0. */
export const diverges = (s: State, v: number): boolean =>
  s.transform === "laplace" && v <= 1e-9 && FUNCTIONS[s.fn].reach[1] === Infinity && s.edges[3] === Infinity;

/** For n + 1 values of v across the output's axis: 0, the thickness of A, of A and B, and of all three layers (cut off at 10⁴). */
export function layerTable(s: State, n: number): number[][] {
  const [a, b] = TRANSFORMS[s.transform].outRange;
  return Array.from({ length: n + 1 }, (_, k) => {
    const row = [0];
    for (let part = 0; part < 3; part++) row.push(row[part] + Math.min(1e4, partIntegral(s, part, a + ((b - a) * k) / n)));
    return row;
  });
}

/** The tops of the output's vertical axis, each with the step between its ticks. */
const SCALES = [[0.11, 0.05], [0.21, 0.1], [0.32, 0.1], [0.52, 0.2], [0.75, 0.2], [1.1, 0.5], [1.6, 0.5], [2.2, 1], [3.2, 1], [4.5, 2], [6.3, 2]];

/** The shortest axis with room for an output whose highest value is `peak`, but no higher than `max`. */
export function outputScale(peak: number, max: number): { top: number; step: number } {
  const [top, step] = SCALES.find(([top]) => top >= max || top >= peak * 1.05) ?? SCALES[SCALES.length - 1];
  return { top, step };
}

// ⋘──────── Dragging and the sweep ────────⋙

/** The least width of a part, wide enough to grab. */
export function minWidth(s: State): number {
  const [a, b] = TRANSFORMS[s.transform].inRange;
  return (b - a) / 20;
}

/** The edges that the reader can move: all of the blocks' edges, or only the two between the parts of another function. */
export const movableEdges = (s: State): number[] => (s.fn === "blocks" ? [0, 1, 2, 3] : [1, 2]);

/** Moves the edge i to `to`, or as near to it as the plot and the edges beside it allow. */
export function moveEdge(s: State, i: number, to: number): void {
  if (!movableEdges(s).includes(i)) return;
  const [a, b] = TRANSFORMS[s.transform].inRange, gap = minWidth(s);
  const lo = i > 0 ? Math.max(a, s.edges[i - 1]) + gap : a, hi = i < 3 ? Math.min(b, s.edges[i + 1]) - gap : b;
  s.edges[i] = clamp(to, lo, hi);
}

/** How far past the end of the axis the sweep goes on, while the upper limit goes to ∞. */
export const sweepTail = ([a, b]: [number, number]) => (b - a) / 8;

/**
 * The upper limit of integration for a sweep that has come to `place`: the place itself on the axis, and after the end of
 * the axis, a limit that grows to ∞ as the place moves on by `sweepTail`.
 */
export function sweepLimit(place: number, range: [number, number]): number {
  const past = (place - range[1]) / sweepTail(range);
  if (past <= 0) return place;
  return past >= 1 - 1e-9 ? Infinity : range[1] + (3 * past) / (1 - past);
}

// ⋘──────── The calculation ────────⋙

const num = (v: number) => texNumber(fixed(v));

/** Starts a line of the box with an integral: as tall as the integral and its limits, so that the lines keep apart. */
const LINE = "\\displaystyle \\rule[-1.5em]{0pt}{3.3em}";

/** The upper limit b, with fewer decimals as it grows. */
export const limitText = (b: number) => (b === Infinity ? "∞" : fixed(b, b < 10 ? 2 : b < 100 ? 1 : 0));

/** The value of an integral, in scientific notation once it is long. */
export function valueTex(v: number): string {
  if (v === Infinity) return "\\infty";
  if (v < 1e4) return num(v);
  const e = Math.floor(Math.log10(v));
  return `${fixed(v / 10 ** e, 1)} \\times 10^{${e}}`;
}

/** Whether the integral up to b is already the whole integral, since the integrand is 0 past b. */
export const isWhole = (s: State, v: number, b: number) =>
  b === Infinity || b >= Math.min(s.edges[3], transformOf(s).support(v)[1]);

/**
 * The integral up to b, in lines of TeX: the whole integral, then the sum of the integrals over the three parts, and then
 * their values. For the blocks, each height is written as the block's letter; for another function, f is
 * written out. With `stacked`, for a narrow box, each part's integral is on a line of its own.
 */
export function calcLines(s: State, v: number, b: number, stacked = false): string[] {
  const t = transformOf(s), f = FUNCTIONS[s.fn], blocks = s.fn === "blocks", V = num(v);
  // The limit takes the room of a negative number, so that the text after it holds still during the sweep.
  const upper = `\\rlap{${texColor(LIMIT_COLOR, b === Infinity ? "\\infty" : texNumber(limitText(b)))}}\\phantom{-8.88}`;
  const low = t.half ? "0" : "-\\infty";
  // Outside of this interval, the kernel is 0, so its formula holds only inside.
  const [first, zero] = t.support(v);
  const values = PARTS.map((_, i) => partIntegral(s, i, v, b)), total = values[0] + values[1] + values[2];
  const integral = (from: string, to: string, integrand: string) => `${t.constantTex}\\int_{${from}}^{${to}} ${integrand} \\, \\diff{${t.u}}`;
  const colored = (i: number, tex: string) => texColor(PART_COLORS[i], tex);
  const formula = (f.factorTex ?? f.tex)(t.u);

  const start = Math.max(s.edges[0], first), empty = !t.half && (b <= start || zero <= start);
  /** A lower limit: of f itself, which is −∞ or 0, or a number. */
  const lowerTex = (u: number) => (u === -Infinity ? "-\\infty" : u === 0 && !blocks && u === s.edges[0] ? "0" : num(u));
  const whole = blocks ? integral(low, upper, `f(${t.u}) \\, ${t.kernelName(V)}`)
    : empty ? integral(low, upper, "0")
    : integral(lowerTex(start), zero === Infinity || b < zero ? upper : V, `${formula} ${t.kernelTex(V)}`);

  const terms = PARTS.map((name, i) => {
    const from = Math.max(s.edges[i], first), to = Math.min(s.edges[i + 1], zero);
    const integrand = blocks ? `${colored(i, `\\mathbf{${name}}`)} \\, ${t.kernelTex(V)}` : `${colored(i, formula)} ${t.kernelTex(V)}`;
    const term = integral(lowerTex(from), b < to || to === Infinity ? upper : num(to), integrand);
    // A part that b hasn't reached, or where the kernel is 0, is 0, with the room that its integral will take.
    return `{} ${i ? "+" : "="} {} ${b > from && to > from ? term : `\\rlap{${colored(i, "0")}}\\phantom{${term}}`}`;
  });
  const sum = stacked ? terms.map(term => `${LINE} \\quad ${term}`) : [`${LINE} ${terms.join(" ")}`];

  if (total === Infinity)
    return [`${LINE} ${whole}`, ...sum, texColor(DARK_RED, `\\text{⚠ The integral diverges, so } ${t.output(V)} \\text{ is undefined.}`)];
  const parts = values.map((p, i) => colored(i, valueTex(p))).join(" + ");
  // Unseen until the integral is whole, so that the box keeps its width.
  const result = ` \\approx ${t.output(V)}`, end = isWhole(s, v, b) ? result : ` \\phantom{${result}}`;
  return [`${LINE} ${whole}`, ...sum, `${stacked ? "\\quad " : ""}\\approx ${parts} \\approx ${valueTex(total)}${end}`];
}
