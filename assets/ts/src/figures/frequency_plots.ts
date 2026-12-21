// ╭───────────────────────────────────────────────────────────────╮
// │   The frequency response of a loop: Bode plot and Nyquist plot  │
// ╰───────────────────────────────────────────────────────────────╯
// The frequency response L(iω) of an open loop, drawn two ways:
//
//   - the Bode plot: the magnitude |L(iω)| (in decibels) and the phase ∠L(iω) (in degrees), each against ω on a log
//     scale, one above the other;
//   - the Nyquist plot: the curve that L(iω) traces in the complex plane, solid for ω > 0 and dashed for ω < 0 (the
//     mirror image across the real axis), with arrowheads in the direction of increasing ω and the point −1 marked.
//
// A slider (or a drag on either plot) picks a frequency ω, which is marked (orange) on both plots, and the box works out
// L(iω); ω is orange in the box too. With `margins`, the gain margin (GM, at the phase crossover ω_p, where the phase is
// −180°) and the phase margin (PM, at the gain crossover ω_g, where the magnitude is 1) are drawn on both plots. With
// `criterion`, the box counts the encirclements of −1 for the Nyquist stability criterion, Z = N + P.
//
// With `response` (and the Bode plot alone), a plot beside the Bode plot shows what the Bode plot predicts: the output
// y(t) of a state-space model of the system, from rest, for the input u(t) = sin(ωt), simulated, with the levels
// ±|L(iω)| that its amplitude settles to. With `state_space`, the box shows the state-space model.
//
// The loops, each with a state-space model (a parameter K or ζ is set by a slider, with `parameter`):
//
//   - first-order:   L(s) = 1 / (s + 1)            ẋ = −x + u, y = x
//   - second-order:  L(s) = 1 / (s² + 2ζs + 1)     a mass on a spring with a damper: ẋ₁ = x₂, ẋ₂ = −x₁ − 2ζx₂ + u, y = x₁
//                                                   (ζ = 0.2 by default: a resonant peak near ω = 1)
//   - third-order:   L(s) = K / (s + 1)³           three first-order lags in series (K = 2 by default: GM = 4 at
//                                                   ω_p = √3; closed loop unstable for K > 8)
//   - delay:         L(s) = e^(−s) / (s + 1)       ẋ(t) = −x(t) + u(t − 1), y = x (the Nyquist plot spirals into 0)
//   - unstable:      L(s) = 2 / (s − 1)            ẋ = x + u, y = 2x (an open-loop pole at s = 1; the Nyquist plot
//                                                   encircles −1 once, counterclockwise, and the closed loop is stable)
//
// Params:
//   plot:         bode, nyquist, or both (default): which plots to draw (both side by side).
//   system:       one of the loops above (default third-order), or a list of them, to choose with buttons.
//   parameter:    true for a slider for K (third-order) or ζ (second-order), shown for those loops.
//   k, zeta:      K (default 2) and ζ (default 0.2) at the start.
//   omega:        ω at the start, in rad/s (default 1).
//   margins:      true to draw the gain and phase margins and work them out in the box.
//   criterion:    true to count the encirclements of −1 in the box.
//   response:     true for the plot of the output for the input sin(ωt) (with plot: bode).
//   state_space:  true to show the state-space model in the box.
//   name:         the letter for the transfer function (default L), such as G.
//   io:           true for the input cos(ω(t − c)) and the loop's output (simulated from the state nearest 0 with
//                 y(0) = y0, default 3, draggable), drawn below the Bode and Nyquist plots by drawInputOutput
//                 (sinusoid_response.ts), with arrows for the gain |G(iω)| and the delay; the box goes below. Not drawn
//                 for an unstable loop, which has no steady state.

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { INK } from "./kit";
import { drawInputOutput, markedCrest } from "./sinusoid_response";
import { Plot2D, Rect, AXIS_COLOR, GRID_COLOR, canvasRect, equalRanges } from "./plot2d";
import {
  Widget, addChoices, addControlGroup, addSlider, controlsAbove, degrees, fixed, mathLabel, pointAnchors, pointGap, showCalc, showKey, sideDirection,
  steadyTex, texColor, texHTML,
} from "./widget";

export type SystemId = "first-order" | "second-order" | "third-order" | "delay" | "unstable";
export const SYSTEM_IDS: SystemId[] = ["first-order", "second-order", "third-order", "delay", "unstable"];

/** A state-space model ẋ = A x + B u(t − delay), y = C x. */
export interface StateSpace { a: number[][]; b: number[]; c: number[]; delay: number }

interface Spec {
  /** The number of open-loop poles in the right half-plane. */
  poles: number;
  /** The loop's parameter (K or ζ), if it has one, which a slider can set, and its default value. */
  param?: { tex: string; value: number; min: number; max: number; step: number; digits: number };
  /** |L(iω)|, for ω ≥ 0, with the parameter q. */
  mag: (w: number, q: number) => number;
  /** ∠L(iω), unwrapped (continuous in ω), in radians, for ω ≥ 0. */
  phase: (w: number, q: number) => number;
  /** TeX for L(s), given the TeX for the parameter. */
  tex: (q: string) => string;
  /** The same in one line, for a button. */
  short: (q: string) => string;
  /** A state-space model, and TeX for it, given the TeX for the parameter. */
  ss: (q: number) => StateSpace;
  ssTex: (q: string) => string;
  /** About how long the transient of the response from rest takes to die out, in seconds. */
  settle: (q: number) => number;
  /** The view of the Bode plot: ω (powers of 10), the magnitude (dB), and the phase (degrees), with grid steps. */
  omega: [number, number];
  db: [number, number];
  dbStep: number;
  deg: [number, number];
  degStep: number;
  /** The view of the Nyquist plot (widened to equal scales). */
  re: [number, number];
  im: [number, number];
  /** The frequencies (ω > 0) at which arrowheads show the direction of increasing ω on the Nyquist plot. */
  arrows: number[];
}

const first = (w: number) => 1 / Math.sqrt(1 + w * w);
const matrix = (rows: string[][]) => `\\begin{bmatrix} ${rows.map(r => r.join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;
/** TeX for ẋ = A x + B u, y = C x, with A, B, and C as arrays of TeX. */
const ssMatrices = (a: string[][], b: string[], c: string[]) =>
  `\\dot{\\vect{x}} = ${matrix(a)} \\vect{x} + ${matrix(b.map(v => [v]))} u, \\quad y = ${matrix([c])} \\vect{x}`;

export const SPECS: Record<SystemId, Spec> = {
  "first-order": {
    poles: 0, mag: first, phase: w => -Math.atan(w),
    tex: () => "\\frac{1}{s + 1}", short: () => "1/(s + 1)",
    ss: () => ({ a: [[-1]], b: [1], c: [1], delay: 0 }), ssTex: () => "\\dot{x} = -x + u, \\quad y = x", settle: () => 6,
    omega: [-2, 2], db: [-45, 10], dbStep: 10, deg: [-112.5, 22.5], degStep: 45,
    re: [-1.4, 1.4], im: [-0.8, 0.8], arrows: [0.35, 3],
  },
  "second-order": {
    poles: 0, param: { tex: "\\zeta", value: 0.2, min: 0.05, max: 1, step: 0.01, digits: 2 },
    mag: (w, z) => 1 / Math.hypot(1 - w * w, 2 * z * w), phase: (w, z) => -Math.atan2(2 * z * w, 1 - w * w),
    tex: z => `\\frac{1}{s^2 + ${z} s + 1}`, short: z => `1/(s^2 + ${z} s + 1)`,
    ss: z => ({ a: [[0, 1], [-1, -2 * z]], b: [0, 1], c: [1, 0], delay: 0 }),
    ssTex: z => ssMatrices([["0", "1"], ["-1", `-${z}`]], ["0", "1"], ["1", "0"]), settle: z => 6 / z,
    omega: [-2, 2], db: [-85, 25], dbStep: 20, deg: [-202.5, 22.5], degStep: 45,
    re: [-1.5, 1.6], im: [-2.7, 2.7], arrows: [0.6, 1.5],
  },
  "third-order": {
    poles: 0, param: { tex: "K", value: 2, min: 0.5, max: 12, step: 0.1, digits: 1 },
    mag: (w, k) => k * (1 + w * w) ** -1.5, phase: w => -3 * Math.atan(w),
    tex: k => `\\frac{${k}}{(s + 1)^3}`, short: k => `${k}/(s + 1)^3`,
    ss: k => ({ a: [[-1, 0, 0], [1, -1, 0], [0, 1, -1]], b: [k, 0, 0], c: [0, 0, 1], delay: 0 }),
    ssTex: k => ssMatrices([["-1", "0", "0"], ["1", "-1", "0"], ["0", "1", "-1"]], [k, "0", "0"], ["0", "0", "1"]), settle: () => 12,
    omega: [-2, 1], db: [-65, 30], dbStep: 20, deg: [-292.5, 22.5], degStep: 90,
    re: [-1.6, 2.1], im: [-1.45, 1.45], arrows: [0.4, 2.5],
  },
  "delay": {
    poles: 0, mag: first, phase: w => -w - Math.atan(w),
    tex: () => "\\frac{e^{-s}}{s + 1}", short: () => "e^{-s}/(s + 1)",
    ss: () => ({ a: [[-1]], b: [1], c: [1], delay: 1 }), ssTex: () => "\\dot{x}(t) = -x(t) + u(t - 1), \\quad y = x", settle: () => 7,
    omega: [-2, 1], db: [-25, 5], dbStep: 10, deg: [-765, 45], degStep: 180,
    re: [-1.3, 1.3], im: [-1.2, 1.2], arrows: [0.5, 3.5],
  },
  "unstable": {
    poles: 1, mag: w => 2 * first(w), phase: w => -Math.PI + Math.atan(w),
    tex: () => "\\frac{2}{s - 1}", short: () => "2/(s - 1)",
    ss: () => ({ a: [[1]], b: [1], c: [2], delay: 0 }), ssTex: () => "\\dot{x} = x + u, \\quad y = 2 x", settle: () => 4,
    omega: [-2, 2], db: [-40, 10], dbStep: 10, deg: [-202.5, -67.5], degStep: 45,
    re: [-2.4, 0.6], im: [-1.3, 1.3], arrows: [0.4, 2.5],
  },
};

/** The default value of the loop's parameter (K or ζ), or 0 for a loop without one. */
export const defaultParam = (id: SystemId) => SPECS[id].param?.value ?? 0;

/** |L(iω)|, for every real ω. */
export const magnitude = (id: SystemId, w: number, q = defaultParam(id)) => SPECS[id].mag(Math.abs(w), q);

/** ∠L(iω) in radians, unwrapped, for every real ω (∠L(−iω) = −∠L(iω), since L(−iω) is the conjugate of L(iω)). */
export const phase = (id: SystemId, w: number, q = defaultParam(id)) => (w < 0 ? -SPECS[id].phase(-w, q) : SPECS[id].phase(w, q));

/** L(iω) as [real part, imaginary part]. */
export function response(id: SystemId, w: number, q = defaultParam(id)): [number, number] {
  const m = magnitude(id, w, q), a = phase(id, w, q);
  return [m * Math.cos(a), m * Math.sin(a)];
}
/** 20 log₁₀ of a magnitude: the magnitude in decibels. */
export const decibels = (m: number) => 20 * Math.log10(m);

/**
 * The smallest ω in [lo, hi] (on a log grid of n steps, refined by bisection) where f changes sign, or null if f keeps
 * its sign there.
 */
export function crossing(f: (w: number) => number, lo = 1e-3, hi = 1e3, n = 3000): number | null {
  const at = (i: number) => lo * (hi / lo) ** (i / n);
  let a = at(0), fa = f(a);
  for (let i = 1; i <= n; i++) {
    const b = at(i), fb = f(b);
    if (fa === 0) return a;
    if (fa * fb < 0) {
      let l = a, r = b, fl = fa;
      for (let j = 0; j < 80; j++) {
        const m = Math.sqrt(l * r), fm = f(m);
        if (fl * fm <= 0) r = m; else { l = m; fl = fm; }
      }
      return Math.sqrt(l * r);
    }
    a = b;
    fa = fb;
  }
  return null;
}

export interface Margins {
  /** The gain margin 1/|L(iω_p)|, or Infinity if the phase never reaches −180°. */
  gm: number;
  /** The phase crossover frequency ω_p (where ∠L(iω) = −180°), or null. */
  wp: number | null;
  /** The phase margin 180° + ∠L(iω_g), in radians, or Infinity if |L(iω)| never crosses 1. */
  pm: number;
  /** The gain crossover frequency ω_g (where |L(iω)| = 1), or null. */
  wg: number | null;
}

/** The gain and phase margins of the loop (at its first phase and gain crossovers). */
export function margins(id: SystemId, q = defaultParam(id)): Margins {
  const wp = crossing(w => phase(id, w, q) + Math.PI);
  const wg = crossing(w => magnitude(id, w, q) - 1);
  return {
    gm: wp === null ? Infinity : 1 / magnitude(id, wp, q), wp,
    pm: wg === null ? Infinity : Math.PI + phase(id, wg, q), wg,
  };
}

export interface Encirclements {
  /** The number of clockwise encirclements of −1 by L(iω) as ω goes from −∞ to ∞ (negative for counterclockwise). */
  n: number;
  /** The smallest distance from L(iω) to −1, and the ω ≥ 0 where it is reached. */
  closest: number;
  at: number;
}

/**
 * The encirclements of −1 by the Nyquist plot: the net change in the angle of 1 + L(iω) as ω goes from −∞ to ∞, in
 * turns, counted clockwise. (Each loop here has |L(iω)| → 0 as |ω| → ∞, so the large half-circle of the Nyquist contour
 * maps to the point 0 and adds no angle.)
 */
export function encirclements(id: SystemId, q = defaultParam(id), n = 40000): Encirclements {
  const pos = Array.from({ length: n + 1 }, (_, i) => 10 ** (-4 + (8 * i) / n));
  const ws = [...pos.map(w => -w).reverse(), 0, ...pos];
  let total = 0, prev: number | null = null, closest = Infinity, at = 0;
  for (const w of ws) {
    const [re, im] = response(id, w, q);
    const d = Math.hypot(re + 1, im);
    if (d < closest) { closest = d; at = Math.abs(w); }
    const angle = Math.atan2(im, re + 1);
    if (prev !== null) {
      let step = angle - prev;
      if (step > Math.PI) step -= 2 * Math.PI;
      if (step < -Math.PI) step += 2 * Math.PI;
      total += step;
    }
    prev = angle;
  }
  return { n: -Math.round(total / (2 * Math.PI)) || 0, closest, at };
}

/** A distance from L(iω) to −1 this small counts as passing through −1 (the closed loop has a pole on the imaginary axis). */
export const THROUGH = 1e-3;

/**
 * The output y(t) of the loop's state-space model, from rest (x(0) = 0, and u = 0 before t = 0), for the input
 * u(t) = sin(ωt), at n + 1 times from 0 to tEnd, by the classical Runge–Kutta method.
 */
export function simulate(id: SystemId, q: number, w: number, tEnd: number, n: number): { t: number[]; y: number[] } {
  return simulateFrom(id, q, t => Math.sin(w * t), 0, tEnd, n);
}

/**
 * The output y(t) of the loop's state-space model for the input u (zero before t = 0), from the state x(0) nearest 0
 * with output y0 (x(0) = y0 C / |C|²), at n + 1 times from 0 to tEnd, by the classical Runge–Kutta method.
 */
export function simulateFrom(id: SystemId, q: number, input: (t: number) => number, y0: number, tEnd: number, n: number): { t: number[]; y: number[] } {
  const { a, b, c, delay } = SPECS[id].ss(q);
  const u = (t: number) => (t >= delay ? input(t - delay) : 0);
  const f = (t: number, x: number[]) => a.map((row, i) => row.reduce((sum, aij, j) => sum + aij * x[j], 0) + b[i] * u(t));
  const out = (x: number[]) => c.reduce((sum, ci, i) => sum + ci * x[i], 0);
  const h = tEnd / n;
  const cc = c.reduce((sum, ci) => sum + ci * ci, 0);
  let x = c.map(ci => (y0 * ci) / cc);
  const t: number[] = [0], y: number[] = [y0];
  const add = (p: number[], d: number[], s: number) => p.map((v, i) => v + s * d[i]);
  for (let i = 0; i < n; i++) {
    const t0 = i * h;
    const k1 = f(t0, x), k2 = f(t0 + h / 2, add(x, k1, h / 2)), k3 = f(t0 + h / 2, add(x, k2, h / 2)), k4 = f(t0 + h, add(x, k3, h));
    x = x.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    t.push(t0 + h);
    y.push(out(x));
  }
  return { t, y };
}

/**
 * The time span of the response plot: three periods of the input, or long enough for the transient to die out, but at
 * most 15 periods (so that the oscillation stays readable).
 */
export function responseSpan(id: SystemId, q: number, w: number): number {
  const period = (2 * Math.PI) / w;
  return Math.min(Math.max(3 * period, SPECS[id].settle(q)), 15 * period);
}

/** The largest |L(iω)| over the Bode plot's frequencies: the scale of the response plot. */
export function peakMagnitude(id: SystemId, q: number): number {
  const [lo, hi] = SPECS[id].omega;
  let peak = 0;
  for (let i = 0; i <= 600; i++) peak = Math.max(peak, magnitude(id, 10 ** (lo + ((hi - lo) * i) / 600), q));
  return peak;
}

/** What the box shows. */
export interface LineOptions {
  /** TeX for the parameter (K or ζ) in the formulas: a symbol, or its value. */
  qTex: string;
  margins: boolean;
  criterion: boolean;
  stateSpace: boolean;
  /** The steady-state output, in place of L(iω) in the form a + bi. */
  response: boolean;
  /** The letter for the transfer function. */
  f: string;
}

/** ω in the color of the chosen frequency's marks. */
export const OMEGA = `{\\color[RGB]{213,94,0}{\\omega}}`;

/** The lines of TeX for the box. */
export function frequencyLines(id: SystemId, q: number, w: number, o: LineOptions): string[] {
  const spec = SPECS[id], f = o.f, W = OMEGA;
  const [re, im] = response(id, w, q);
  const m = magnitude(id, w, q), a = phase(id, w, q);
  const num = (v: number) => steadyTex(fixed(v, 2), "-00.00");
  const lines: string[] = [];
  if (o.stateSpace) lines.push(spec.ssTex(o.qTex));
  lines.push(`${f}(s) = ${o.stateSpace && !spec.ss(q).delay ? "C (s I - A)\\invs B = " : ""}${spec.tex(o.qTex)}`);
  if (o.response) {
    const deg = degrees(a).replace("−", "");
    lines.push(`y(t) \\to ${steadyTex(fixed(m, 2), "00.00")} \\sin(${W} t ${a > 0 ? "+" : "-"} ${steadyTex(deg, "000°")}) \\text{ as } t \\to \\infty`);
  } else {
    lines.push(`${f}(i${W}) = ${num(re)} ${im < 0 ? "-" : "+"} ${steadyTex(fixed(Math.abs(im), 2), "00.00")} \\, i`);
  }
  lines.push(`\\abs{${f}(i${W})} = ${steadyTex(fixed(m, 2), "00.00")} = ${steadyTex(fixed(decibels(m), 1), "-00.0")} \\text{ dB}, \\quad \\angle ${f}(i${W}) = ${steadyTex(degrees(a), "-000°")}`);
  if (o.margins) {
    if (spec.poles > 0) lines.push(`\\text{margins do not apply: } ${f} \\text{ has a pole at } s = 1`);
    else {
      const { gm, pm } = margins(id, q);
      const gmTex = gm === Infinity ? "\\infty" : `${steadyTex(fixed(gm, 2), "00.00")} = ${steadyTex(fixed(decibels(gm), 1), "-00.0")} \\text{ dB}`;
      const pmTex = pm === Infinity ? "\\infty" : steadyTex(fixed((pm * 180) / Math.PI, 1) + "°", "-000.0°");
      lines.push(`${texColor(GM, "\\text{GM}")} = ${gmTex}, \\quad ${texColor(PM, "\\text{PM}")} = ${pmTex}`);
    }
  }
  if (o.criterion) {
    const e = encirclements(id, q);
    if (e.closest < THROUGH) lines.push(`${f}(i\\omega) = -1 \\text{ at } \\omega = ${fixed(e.at, 2)} \\text{: closed loop not stable}`);
    else {
      const z = e.n + spec.poles;
      lines.push(`Z = N + P = ${e.n} + ${spec.poles} = ${z} \\text{ (closed loop ${z === 0 ? "stable" : "unstable"})}`);
    }
  }
  return lines;
}

const CURVE = OKABE_ITO.blue, MIRROR = "rgba(0, 114, 178, 0.6)", AT = OKABE_ITO.vermillion, INPUT = "#9aa0a6";
const GM = OKABE_ITO.bluishGreen, PM = OKABE_ITO.reddishPurple;

export const frequencyPlots: Widget = env => {
  const p = env.params;
  const plot = p.plot === "bode" || p.plot === "nyquist" ? p.plot : "both";
  const isId = (v: unknown): v is SystemId => SYSTEM_IDS.includes(v as SystemId);
  const ids = (Array.isArray(p.system) ? p.system : [p.system]).filter(isId);
  let id: SystemId = ids[0] ?? "third-order";
  // The parameter of each loop that has one (K or ζ).
  const qs: Partial<Record<SystemId, number>> = { "third-order": Number(p.k ?? 2), "second-order": Number(p.zeta ?? 0.2) };
  const o = { w: Number(p.omega ?? 1) };
  const showMargins = p.margins === true, showCriterion = p.criterion === true;
  const showResponse = p.response === true && plot === "bode", showStateSpace = p.state_space === true;
  // The input's and the output's plots, below the others (for stable loops: an unstable one has no steady state).
  const showIO = p.io === true;
  const io = { y0: Number(p.y0 ?? 3) };
  // Room for the largest amplitude of the output of each loop, and for the starting point.
  const ioYMax = (sid: SystemId) => Math.max(1, peakMagnitude(sid, qOf(sid)), Math.abs(Number(p.y0 ?? 3))) + 0.6;
  // The last simulated output, kept until the loop, its parameter, ω, or the starting point changes.
  let ioSim: { key: string; t: number[]; y: number[] } = { key: "", t: [], y: [] };
  const sliders = p.parameter === true;
  const f = typeof p.name === "string" ? p.name : "L";
  const qOf = (sid: SystemId) => qs[sid] ?? defaultParam(sid);
  // A parameter with a slider is a symbol in the formulas; one without is its value (ζ as 2ζ, the coefficient).
  const qTex = (sid: SystemId) => {
    const param = SPECS[sid].param;
    if (!param) return "";
    if (sid === "second-order") return sliders ? "2\\zeta" : fixed(2 * qOf(sid), 1);
    return sliders ? param.tex : fixed(qOf(sid), Number.isInteger(qOf(sid)) ? 0 : param.digits);
  };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = showIO ? "1 / 1.25" : plot === "both" || showResponse ? "5 / 4" : "1 / 1";
  if (plot === "both" || showResponse || showIO) controlsAbove(env);
  if (ids.length > 1) {
    const choices = addChoices(env, f === "L" ? "Loop:" : "System:", ids.map(i => [i, mathLabel(`${f}(s) = ${SPECS[i].short(qTex(i))}`)] as [SystemId, string]), id, v => {
      id = v;
      fit();
    });
    // With the input's plot, the system's buttons go in the settings box, under a heading, before the input's slider.
    if (showIO) {
      choices.querySelector(".dict-figure__choices-label")?.remove();
      addControlGroup(env, "System").append(choices);
    }
  }

  // ω on a log scale (log₁₀ ω), so that each step is the same fraction of ω.
  const omegaInput = addSlider(env, "", { min: -2, max: 2, step: 0.01, value: Math.log10(o.w) }, v => { o.w = 10 ** v; labels(); });
  const omegaLabel = omegaInput.previousElementSibling as HTMLElement;
  // With the input's plot, ω is the input's setting: the system is fixed.
  if (showIO) addControlGroup(env, "Input").append(omegaInput.parentElement!);
  // A slider for the parameter of each loop in the list that has one, shown while that loop is chosen.
  const paramLabels: { sid: SystemId; el: HTMLElement }[] = [];
  if (sliders) {
    for (const sid of ids) {
      const param = SPECS[sid].param;
      if (!param) continue;
      const input = addSlider(env, "", { min: param.min, max: param.max, step: param.step, value: qOf(sid) }, v => { qs[sid] = v; labels(); });
      paramLabels.push({ sid, el: input.previousElementSibling as HTMLElement });
    }
  }
  const shown = new Map<HTMLElement, string>();
  const set = (el: HTMLElement | null, tex: string) => {
    if (!el || shown.get(el) === tex) return;
    shown.set(el, tex);
    el.innerHTML = mathLabel(tex);
  };
  const labels = () => {
    set(omegaLabel, `${OMEGA} = ${fixed(o.w, 2)} \\text{ rad/s}`);
    for (const { sid, el } of paramLabels) {
      const param = SPECS[sid].param!;
      set(el, `${param.tex} = ${fixed(qOf(sid), param.digits)}`);
      el.parentElement!.style.display = sid === id ? "" : "none";
    }
  };
  // Keeps ω in the view of the chosen loop.
  const fit = () => {
    const [lo, hi] = SPECS[id].omega;
    omegaInput.min = String(lo);
    omegaInput.max = String(hi);
    o.w = Math.min(10 ** hi, Math.max(10 ** lo, o.w));
    omegaInput.value = String(Math.log10(o.w));
    labels();
  };
  fit();

  // The last simulated response, kept until the loop, its parameter, or ω changes.
  let simulated: { key: string; t: number[]; y: number[] } = { key: "", t: [], y: [] };
  // Where the plots were drawn, for dragging.
  let bodePlots: Plot2D[] = [], nyquist: Plot2D | null = null, ioOutput: Plot2D | null = null;
  let samples: { w: number; x: number; y: number }[] = [];
  const setOmega = (w: number) => {
    const [lo, hi] = SPECS[id].omega;
    o.w = Math.min(10 ** hi, Math.max(10 ** lo, w));
    omegaInput.value = String(Math.log10(o.w));
    labels();
    env.redraw();
  };
  const inside = (r: Rect, x: number, y: number) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  const nearestSample = (x: number, y: number) => {
    let best: { w: number; d: number } | null = null;
    for (const s of samples) {
      const d = Math.hypot(s.x - x, s.y - y);
      if (!best || d < best.d) best = { w: s.w, d };
    }
    return best;
  };
  enableDrag<"bode" | "nyquist" | "y0">(env.canvas, {
    pick: (x, y) => {
      if (ioOutput) {
        const [px, py] = ioOutput.px(0, io.y0);
        if (Math.hypot(px - x, py - y) < 14) return "y0";
      }
      if (bodePlots.some(b => inside(b.rect, x, y))) return "bode";
      if (nyquist && inside(nyquist.rect, x, y) && (nearestSample(x, y)?.d ?? Infinity) < 14) return "nyquist";
      return null;
    },
    move: (target, x, y) => {
      if (target === "y0" && ioOutput) {
        const top = ioYMax(id) - 0.4;
        io.y0 = Math.min(top, Math.max(-top, ioOutput.fromPx(x, y)[1]));
        env.redraw();
      } else if (target === "bode" && bodePlots.length > 0) setOmega(10 ** bodePlots[0].fromPx(x, y)[0]);
      else if (target === "nyquist") {
        const best = nearestSample(x, y);
        if (best) setOmega(best.w);
      }
    },
  });

  return () => {
    const s = env.scene;
    // k is the loop's parameter: K or ζ.
    const spec = SPECS[id], k = qOf(id);
    showCalc(env, frequencyLines(id, k, o.w, {
      qTex: qTex(id), margins: showMargins, criterion: showCriterion, stateSpace: showStateSpace, response: showResponse, f,
    }), showIO ? "bottom-left" : "top-left");
    showKey(env, showResponse ? [
      { symbol: "━", color: INPUT, label: `input ${texHTML(env, `u(t) = \\sin(${OMEGA} t)`)}` },
      { symbol: "━", color: CURVE, label: `output ${texHTML(env, "y(t)")}` },
      { symbol: "╍", color: AT, label: texHTML(env, `\\pm \\abs{${f}(i${OMEGA})}`) },
    ] : [], "bottom-right");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The key sits under the response plot only (see below), so it doesn't take room from the Bode plot.
    const whole = canvasRect(s, 4, env.calc);
    // The input's and the output's plots take the lower part, below the Bode and Nyquist plots.
    let ioRect: Rect | null = null;
    if (showIO) {
      const top = whole.h * 0.44, gap = s.px(14);
      ioRect = { ...whole, y: whole.y + top + gap, h: whole.h - top - gap };
      whole.h = top;
    }
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`, headFont = `bold ${s.px(15)}px system-ui, sans-serif`;
    const tickFont = `${s.px(11)}px system-ui, sans-serif`;
    const mg = showMargins && spec.poles === 0 ? margins(id, k) : null;
    // Two columns: the Bode plot, and the Nyquist plot or the response.
    const columns = plot === "both" || showResponse;
    const head = columns ? s.px(15) * 1.7 : 0;
    const split = columns ? whole.w * 0.57 : plot === "bode" ? whole.w : 0;
    const bodeArea: Rect = { x: whole.x, y: whole.y + head, w: split - (columns ? s.px(18) : 0), h: whole.h - head };
    const nyqArea: Rect = { x: whole.x + split, y: whole.y + head, w: whole.w - split, h: whole.h - head };
    if (columns) {
      s.ctx.textBaseline = "middle";
      s.haloText("Bode plot", bodeArea.x + bodeArea.w / 2, whole.y + head / 2, AXIS_COLOR, headFont, "center");
      s.haloText(showResponse ? "Output response" : "Nyquist plot", nyqArea.x + nyqArea.w / 2, whole.y + head / 2, AXIS_COLOR, headFont, "center");
      s.ctx.textBaseline = "alphabetic";
    }

    // ── The Bode plot ──
    bodePlots = [];
    if (plot !== "nyquist") {
      const title = s.px(13) * 1.5, gap = s.px(10), axisRoom = s.px(12) * 2.7;
      s.ctx.font = s.font(tickFont);
      const labelRoom = s.ctx.measureText("−000").width + s.px(8);
      const room = bodeArea.h - 2 * title - gap - axisRoom;
      const x = bodeArea.x + labelRoom, w = bodeArea.w - labelRoom;
      const magRect: Rect = { x, y: bodeArea.y + title, w, h: room / 2 };
      const phaseRect: Rect = { x, y: magRect.y + magRect.h + gap + title, w, h: room / 2 };
      const [e0, e1] = spec.omega;
      const mag = new Plot2D(s, magRect, [e0, e1], spec.db);
      const ph = new Plot2D(s, phaseRect, [e0, e1], spec.deg);
      bodePlots = [mag, ph];
      s.ctx.textBaseline = "middle";
      s.haloText("Magnitude (dB)", x, magRect.y - title / 2, AXIS_COLOR, titleFont, "left");
      s.haloText("Phase (degrees)", x, phaseRect.y - title / 2, AXIS_COLOR, titleFont, "left");
      s.ctx.textBaseline = "alphabetic";
      // The grids: a line at each decade of ω (and fainter ones between), and at each step of the magnitude and phase.
      const yGrid = (g: Plot2D, step: number, emphasize: number) => {
        const [y0, y1] = g.yRange;
        // Labels on every line, or on every other line (or fewer) if they would crowd each other.
        const spacing = (step / (y1 - y0)) * g.rect.h, every = Math.max(1, Math.ceil((s.px(11) * 1.5) / spacing));
        s.ctx.textBaseline = "middle";
        for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-9; v += step) {
          const strong = Math.abs(v - emphasize) < 1e-9;
          g.segment([e0, v], [e1, v], strong ? AXIS_COLOR : GRID_COLOR, strong ? 1.25 : 1);
          const y = g.px(e0, v)[1];
          // None at the edges, where they would run into the title or the labels of ω.
          const half = s.px(11) * 0.5;
          if (Math.round(v / step) % every !== 0 || y < g.rect.y + half || y > g.rect.y + g.rect.h - half) continue;
          s.haloText(fixed(v, 0), g.rect.x - 5, y, AXIS_COLOR, tickFont, "right");
        }
        s.ctx.textBaseline = "alphabetic";
      };
      for (const g of bodePlots) {
        for (let e = e0; e < e1; e++) {
          for (let d = 2; d <= 9; d++) g.segment([e + Math.log10(d), g.yRange[0]], [e + Math.log10(d), g.yRange[1]], "rgba(90, 110, 140, 0.07)", 1);
        }
        for (let e = e0; e <= e1; e++) g.segment([e, g.yRange[0]], [e, g.yRange[1]], GRID_COLOR, 1);
        g.polygon([[e0, g.yRange[0]], [e1, g.yRange[0]], [e1, g.yRange[1]], [e0, g.yRange[1]]], "rgba(0, 0, 0, 0)", GRID_COLOR, 1);
      }
      yGrid(mag, spec.dbStep, 0);
      yGrid(ph, spec.degStep, -180);
      s.ctx.textBaseline = "top";
      for (let e = e0; e <= e1; e++) {
        const [px, py] = ph.px(e, ph.yRange[0]);
        const align = e === e0 ? "left" : e === e1 ? "right" : "center";
        s.haloText(String(10 ** e), px, py + 4, AXIS_COLOR, tickFont, align);
      }
      // "ω (rad/s)", with ω in the color of the chosen frequency.
      const nameFont = `italic ${s.px(12)}px serif`, nameY = phaseRect.y + phaseRect.h + 4 + s.px(12) * 1.25;
      s.ctx.font = s.font(nameFont);
      const unitsWidth = s.ctx.measureText(" (rad/s)").width;
      s.haloText(" (rad/s)", phaseRect.x + phaseRect.w, nameY, AXIS_COLOR, nameFont, "right");
      s.haloText("ω", phaseRect.x + phaseRect.w - unitsWidth, nameY, AT, nameFont, "right");
      s.ctx.textBaseline = "alphabetic";

      // The margins: GM from the magnitude at ω_p up to 0 dB, and PM from −180° up to the phase at ω_g.
      if (mg) {
        if (mg.wp !== null && Math.log10(mg.wp) <= e1) {
          const e = Math.log10(mg.wp), db = decibels(magnitude(id, mg.wp, k));
          ph.segment([e, ph.yRange[1]], [e, -180], GM, 1, [3, 3]);
          mag.segment([e, mag.yRange[1]], [e, Math.max(db, 0)], GM, 1, [3, 3]);
          mag.segment([e, db], [e, 0], GM, 3);
          ph.dot(e, -180, 4, GM);
          mag.label({ text: "GM", tex: "\\text{GM}" }, e, db / 2, GM, [[...mag.px(e, db / 2), 1, 0], [...mag.px(e, db / 2), -1, 0]]);
        }
        if (mg.wg !== null && Math.log10(mg.wg) >= e0 && Math.log10(mg.wg) <= e1) {
          const e = Math.log10(mg.wg), deg = (phase(id, mg.wg, k) * 180) / Math.PI;
          mag.segment([e, 0], [e, mag.yRange[0]], PM, 1, [3, 3]);
          ph.segment([e, ph.yRange[1]], [e, Math.max(deg, -180)], PM, 1, [3, 3]);
          ph.segment([e, -180], [e, deg], PM, 3);
          mag.dot(e, 0, 4, PM);
          ph.label({ text: "PM", tex: "\\text{PM}" }, e, (deg - 180) / 2, PM, [[...ph.px(e, (deg - 180) / 2), -1, 0], [...ph.px(e, (deg - 180) / 2), 1, 0]]);
        }
      }

      // The curves.
      const n = 500;
      const es = Array.from({ length: n + 1 }, (_, i) => e0 + ((e1 - e0) * i) / n);
      mag.clipped(() => mag.path(es.map(e => [e, decibels(magnitude(id, 10 ** e, k))] as [number, number]), CURVE, 2.25));
      ph.clipped(() => ph.path(es.map(e => [e, (phase(id, 10 ** e, k) * 180) / Math.PI] as [number, number]), CURVE, 2.25));

      // The chosen ω.
      const e = Math.log10(o.w);
      const db = decibels(magnitude(id, o.w, k)), deg = (phase(id, o.w, k) * 180) / Math.PI;
      mag.segment([e, mag.yRange[0]], [e, mag.yRange[1]], AT, 1.25, [5, 4]);
      ph.segment([e, ph.yRange[0]], [e, ph.yRange[1]], AT, 1.25, [5, 4]);
      if (db >= mag.yRange[0] && db <= mag.yRange[1]) mag.dot(e, db, 5, AT);
      if (deg >= ph.yRange[0] && deg <= ph.yRange[1]) ph.dot(e, deg, 5, AT);
    }

    // ── The output response ──
    if (showResponse) {
      const span = responseSpan(id, k, o.w), Y = 1.2 * Math.max(1, peakMagnitude(id, k));
      const key = `${id} ${k} ${o.w}`;
      if (simulated.key !== key) {
        // Steps short enough for the input (40 a period) and for the system (0.05 s), at most 60000.
        const n = Math.min(60000, Math.max(600, Math.ceil(span / Math.min(0.05, (2 * Math.PI) / o.w / 40))));
        simulated = { key, ...simulate(id, k, o.w, span, n) };
      }
      const axisRoom = s.px(12) * 1.6;
      const keyTop = env.key.hidden ? whole.y + whole.h : env.key.offsetTop - s.px(6);
      const g = new Plot2D(s, { ...nyqArea, h: Math.min(nyqArea.y + nyqArea.h, keyTop) - axisRoom - nyqArea.y }, [0, span], [-Y, Y]);
      g.axes();
      s.ctx.textBaseline = "top";
      s.haloText("t (s)", g.rect.x + g.rect.w, g.rect.y + g.rect.h + 4, AXIS_COLOR, `italic ${s.px(12)}px serif`, "right");
      s.ctx.textBaseline = "alphabetic";
      // The amplitude that the output settles to.
      const m = magnitude(id, o.w, k);
      for (const v of [m, -m]) if (Math.abs(v) <= Y) g.segment([0, v], [span, v], AT, 1.5, [6, 4]);
      const stride = Math.max(1, Math.floor(simulated.t.length / 1500));
      const every = <T,>(a: T[]) => a.filter((_, i) => i % stride === 0 || i === a.length - 1);
      const ts = every(simulated.t), ys = every(simulated.y);
      g.clipped(() => {
        g.path(ts.map(t => [t, Math.sin(o.w * t)] as [number, number]), INPUT, 1.5);
        g.path(ts.map((t, i) => [t, ys[i]] as [number, number]), CURVE, 2.25);
      });
    }

    // ── The input and the output ──
    ioOutput = null;
    if (ioRect && spec.poles === 0) {
      const period = (2 * Math.PI) / o.w, settle = spec.settle(k);
      const m = magnitude(id, o.w, k);
      // Room for the transient and two periods after it (the marked crest is midway through them).
      const tEnd = settle + Math.max(2 * period, 2), crest = markedCrest(settle, tEnd);
      const key = `${id} ${k} ${o.w} ${io.y0}`;
      if (ioSim.key !== key) {
        // Steps short enough for the input (40 a period) and for the system (0.02 s), at most 60000.
        const n = Math.min(60000, Math.max(600, Math.ceil(tEnd / Math.min(0.02, period / 40))));
        ioSim = { key, ...simulateFrom(id, k, t => Math.cos(o.w * (t - crest)), io.y0, tEnd, n) };
      }
      const { t: st, y: sy } = ioSim, h = st[1] - st[0];
      const output = (t: number) => {
        const i = Math.min(st.length - 2, Math.max(0, Math.floor(t / h)));
        return sy[i] + ((t - st[i]) / h) * (sy[i + 1] - sy[i]);
      };
      // The phase between −180° and 180°: the crests closest together are matched.
      const a = phase(id, o.w, k), wrapped = a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
      ioOutput = drawInputOutput(s, ioRect, {
        A: 1, f: o.w / (2 * Math.PI), gain: m, phase: wrapped, tau: 1, y0: io.y0, settle, output,
        tEnd, yMax: ioYMax(id),
        gainLabel: { text: `|${f}(iω)| = ${fixed(m)}`, tex: `\\abs{${f}(i ${OMEGA})} = ${fixed(m)}` },
      });
    }

    // ── The Nyquist plot ──
    nyquist = null;
    samples = [];
    if (plot !== "bode") {
      const rect: Rect = { ...nyqArea };
      const [xr, yr] = equalRanges(spec.re, spec.im, rect.w, rect.h);
      const g = new Plot2D(s, rect, xr, yr);
      nyquist = g;
      g.axes({ clearOf: [-1], names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
      const [lo, hi] = spec.omega;
      // Samples of L(iω) for ω > 0, from far below the Bode plot's view to far above it.
      const n = 4000;
      const ws = Array.from({ length: n + 1 }, (_, i) => 10 ** (-4 + (8 * i) / n));
      const pts = [response(id, 0, k), ...ws.map(w => response(id, w, k))];
      // The labels, in order (each keeps clear of those before it): −1 and the margins, which mark fixed places, and then
      // L(iω), which moves.
      // Each goes on its preferred side if that is clear, and otherwise on the first clear side.
      const labels: (() => void)[] = [];
      const prefer = (x: number, y: number, side: string) => {
        const [px, py] = g.px(x, y);
        return [[px, py, ...sideDirection(side)!] as [number, number, number, number], ...pointAnchors(px, py)];
      };
      if (mg) {
        // The unit circle, where |L(iω)| = 1.
        const circle = Array.from({ length: 181 }, (_, i) => [Math.cos((i * Math.PI) / 90), Math.sin((i * Math.PI) / 90)] as [number, number]);
        g.path(circle, AXIS_COLOR, 1, [2, 4]);
        if (mg.wp !== null) {
          const c = -1 / mg.gm;
          g.segment([c, 0], [-1, 0], GM, 3);
          g.dot(c, 0, 4, GM);
          labels.push(() => g.label({ text: "−1/GM", tex: "-1/\\text{GM}" }, c, 0, GM, prefer(c, 0, c > -1 ? "n" : "s"), pointGap(s, 4)));
        }
        if (mg.wg !== null) {
          const a = phase(id, mg.wg, k);
          // From −180° to ∠L(iω_g), along the unit circle.
          const arc = Array.from({ length: 61 }, (_, i) => -Math.PI + ((a + Math.PI) * i) / 60).map(t => [Math.cos(t), Math.sin(t)] as [number, number]);
          g.path(arc, PM, 3);
          const mid = -Math.PI + (a + Math.PI) / 2;
          const [mx, my] = g.px(Math.cos(mid), Math.sin(mid));
          // No label on an arc too short to tell which way it goes (the box gives the margin).
          if (Math.abs(a + Math.PI) * (g.px(1, 0)[0] - g.px(0, 0)[0]) >= 16) labels.push(() => g.label({ text: "PM", tex: "\\text{PM}" }, Math.cos(mid), Math.sin(mid), PM,
            [[mx, my, Math.cos(mid), -Math.sin(mid)], [mx, my, -Math.cos(mid), Math.sin(mid)], ...pointAnchors(mx, my)]));
        }
      }
      g.clipped(() => {
        g.path(pts.map(([x, y]) => [x, -y] as [number, number]), MIRROR, 1.75, [6, 4]);
        g.path(pts, CURVE, 2.25);
      });
      // Labels keep clear of both branches. (A label's placement counts the pieces of curve it covers, so the pieces are
      // about 12 pixels long, however finely the curve is sampled.)
      for (const sign of [1, -1]) {
        let last: [number, number] | null = null;
        for (const [x, y] of pts) {
          const q = g.px(x, sign * y);
          if (!inside(rect, ...q)) { last = null; continue; }
          if (!last) last = q;
          else if (Math.hypot(q[0] - last[0], q[1] - last[1]) >= 12) {
            s.avoidSegment(last[0], last[1], q[0], q[1]);
            last = q;
          }
        }
      }
      // Arrowheads in the direction of increasing ω: along the curve for ω > 0, and against it on the mirror image.
      const arrow = (from: [number, number], to: [number, number], color: string) => {
        const [x0, y0] = g.px(...from), [x1, y1] = g.px(...to);
        const len = Math.hypot(x1 - x0, y1 - y0);
        if (len === 0 || !inside(rect, x1, y1)) return;
        const ux = (x1 - x0) / len, uy = (y1 - y0) / len, size = 8;
        const ctx = s.ctx;
        ctx.beginPath();
        ctx.moveTo(x1 + ux * size * 0.5, y1 + uy * size * 0.5);
        ctx.lineTo(x1 - ux * size * 0.5 - uy * size * 0.55, y1 - uy * size * 0.5 + ux * size * 0.55);
        ctx.lineTo(x1 - ux * size * 0.5 + uy * size * 0.55, y1 - uy * size * 0.5 - ux * size * 0.55);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };
      for (const w of spec.arrows) {
        const [a, b] = [response(id, w * 0.98, k), response(id, w, k)];
        arrow(a, b, CURVE);
        arrow([a[0], -a[1]], [b[0], -b[1]], MIRROR);
      }
      for (const w of ws) {
        if (Math.log10(w) < lo || Math.log10(w) > hi) continue;
        const [x, y] = g.px(...response(id, w, k));
        samples.push({ w, x, y });
      }
      g.dot(-1, 0, 4.5, AXIS_COLOR, true);
      const [ox, oy] = g.px(-1, 0);
      g.label({ text: "−1", tex: "-1" }, -1, 0, AXIS_COLOR,
        [[ox, oy, 0, 1], [ox, oy, -0.71, 0.71], [ox, oy, 0.71, 0.71], [ox, oy, -0.71, -0.71], [ox, oy, 0, -1]], pointGap(s, 4.5));
      labels.forEach(draw => draw());
      // The chosen ω.
      const z = response(id, o.w, k);
      g.clipped(() => g.segment([0, 0], z, AT, 1.25, [4, 3]));
      const [zx, zy] = g.px(...z);
      if (inside(rect, zx, zy)) {
        g.dot(z[0], z[1], 5.5, AT);
        // On the side away from 0, clear of the segment from 0.
        const sides = ["e", "ne", "n", "nw", "w", "sw", "s", "se"];
        const side = sides[(Math.round(Math.atan2(z[1], z[0]) / (Math.PI / 4)) + 8) % 8];
        g.label({ text: `${f}(iω)`, tex: `${f}(i${OMEGA})` }, z[0], z[1], INK, prefer(z[0], z[1], side), pointGap(s, 5.5));
      }
    }
    s.finish();
  };
};
