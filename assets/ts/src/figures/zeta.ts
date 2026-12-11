// ╭───────────────────────────────────────────────────────────────╮
// │     The Riemann zeta function on the critical line Re s = 1/2   │
// ╰───────────────────────────────────────────────────────────────╯
// The curve traced in the complex plane by ζ(1/2 + it) as t goes from 0 to `t_max`: the part up to the current t in
// blue, and the rest faint, with the current value as a dot and an arrow from 0. Each time the curve passes through 0,
// ζ has a zero on the critical line (a nontrivial zero); the zeros passed so far are listed in the box. A slider sets t
// (it snaps to a zero when it is close to one), and the box works out ζ(1/2 + it).
//
// ζ is computed from the alternating series η(s) = ∑ (−1)^(k−1) / k^s, which converges for Re s > 0, by Borwein's
// algorithm (accelerated to about 30 digits for |t| ≤ 60), and ζ(s) = η(s) / (1 − 2^(1−s)).
//
// Params:
//   t:      t at the start (default 14.13, near the first zero).
//   t_max:  the largest t (default 40).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, AXIS_COLOR, canvasRect, equalRanges } from "./plot2d";
import { Widget, addSlider, fixed, mathLabel, showCalc, steadyTex, texColor } from "./widget";

export type Complex = [number, number];

/** Borwein's coefficients d_0, …, d_n for n terms. */
export function borweinCoefficients(n: number): number[] {
  const d: number[] = [];
  let term = 1 / n, sum = 0;
  for (let i = 0; i <= n; i++) {
    if (i > 0) term *= (4 * (n + i - 1) * (n - i + 1)) / ((2 * i - 1) * (2 * i));
    sum += term;
    d.push(n * sum);
  }
  return d;
}
const N = 80;
const D = borweinCoefficients(N);

/** k^(−s), for a positive integer k and s = σ + it. */
function powNeg(k: number, [sigma, t]: Complex): Complex {
  const l = Math.log(k), m = Math.exp(-sigma * l);
  return [m * Math.cos(t * l), -m * Math.sin(t * l)];
}

/** The Riemann zeta function ζ(s), for Re s > 0, s ≠ 1. */
export function zeta(s: Complex): Complex {
  let re = 0, im = 0;
  const dn = D[N];
  for (let k = 0; k < N; k++) {
    const c = ((k % 2 === 0 ? 1 : -1) * (dn - D[k])) / dn;
    const [a, b] = powNeg(k + 1, s);
    re += c * a;
    im += c * b;
  }
  // ζ = η / (1 − 2^(1 − s)).
  const [a, b] = powNeg(2, [s[0] - 1, s[1]]);
  const cr = 1 - a, ci = -b, m = cr * cr + ci * ci;
  return [(re * cr + im * ci) / m, (im * cr - re * ci) / m];
}

/** The first ten zeros of ζ on the critical line: the values of t > 0 such that ζ(1/2 + it) = 0, to six decimals. */
export const ZEROS = [14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832];

const PAST = OKABE_ITO.blue, ZERO = OKABE_ITO.vermillion, REST = "rgba(95, 99, 104, 0.35)";

export const zetaWidget: Widget = env => {
  const p = env.params;
  const tMax = Number(p.t_max ?? 40);
  const o = { t: Number(p.t ?? 14.13) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  // The curve, sampled once.
  const step = 0.02;
  const curve: { t: number; z: Complex }[] = [];
  for (let t = 0; t <= tMax + 1e-9; t += step) curve.push({ t, z: zeta([0.5, t]) });
  const xs = curve.map(c => c.z[0]), ys = curve.map(c => c.z[1]);
  const xr: [number, number] = [Math.min(...xs, -0.5) - 0.3, Math.max(...xs) + 0.3];
  const yr: [number, number] = [Math.min(...ys) - 0.3, Math.max(...ys) + 0.3];
  const zeros = ZEROS.filter(z => z <= tMax);
  // A t close to a zero snaps onto it, so that the zero shows as exactly 0.
  const snap = (v: number) => zeros.find(z => Math.abs(z - v) < 0.1) ?? v;
  o.t = snap(o.t);

  const input = addSlider(env, "", { min: 0, max: tMax, step: 0.01, value: o.t }, v => {
    o.t = snap(v);
    label();
  });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `t = ${fixed(o.t, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
  };
  label();

  return () => {
    const s = env.scene;
    const z = zeta([0.5, o.t]);
    const passed = zeros.filter(t => t <= o.t + 1e-9);
    const atZero = zeros.some(t => Math.abs(t - o.t) < 1e-9);
    const num = (v: number) => steadyTex(fixed(v, 2).replace("−", "-"), "-0.00");
    const value = atZero ? texColor(ZERO, "0") : `${num(z[0])} ${z[1] < 0 ? "-" : "+"} ${steadyTex(fixed(Math.abs(z[1]), 2), "0.00")} \\, i`;
    showCalc(env, [
      `\\zeta\\big(\\tfrac{1}{2} + ${steadyTex(fixed(o.t, 2), "00.00")} \\, i\\big) ${atZero ? "\\approx" : "="} ${value}`,
      passed.length === 0 ? "\\text{no zeros yet}" : `\\text{zeros at } t \\approx ${passed.map(t => fixed(t, 2)).join(", ")}`,
    ], "top-left");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [x, y] = equalRanges(xr, yr, rect.w, rect.h);
    const plot = new Plot2D(s, rect, x, y);
    plot.axes({ xStep: 1, yStep: 1, names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    const upTo = curve.filter(c => c.t <= o.t).map(c => c.z);
    plot.clipped(() => {
      plot.path(curve.map(c => c.z), REST, 1.5);
      plot.path([...upTo, z], PAST, 2.25);
    });
    if (passed.length > 0) plot.dot(0, 0, 5.5, ZERO);
    plot.segment([0, 0], z, PAST, 1.25, [4, 3]);
    plot.dot(z[0], z[1], 5.5, PAST);
    const start = curve[0].z;
    plot.dot(start[0], start[1], 4, AXIS_COLOR);
    plot.pointLabel({ text: "ζ(1/2)", tex: "\\zeta(\\tfrac{1}{2})" }, start[0], start[1], AXIS_COLOR, 4);
    s.finish();
  };
};
