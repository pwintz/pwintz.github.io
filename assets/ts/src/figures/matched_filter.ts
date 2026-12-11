// ╭───────────────────────────────────────────────────────────────╮
// │   Correlation of signals, and the matched filter built on it    │
// ╰───────────────────────────────────────────────────────────────╯
// A pulse s(t) and what correlation does with it, in plots one above the other. The pulse is a 7-chip Barker code
// (chips +1 +1 +1 −1 −1 +1 −1, each 1 second long), whose autocorrelation has one tall peak and low side lobes, or a
// rectangular pulse of width 1. The modes:
//
//   - auto:     on top, s(t) (blue) and its copy s(t + τ) shifted by τ (vermillion), with their product shaded;
//               below, the autocorrelation R_s(τ) = ∫ s(t) s(t + τ) dt, the signed area of the product, with the
//               current τ marked. A slider sets τ.
//   - cross:    the same, for s(t) and a received signal r(t) = s(t − d) + noise: the cross-correlation
//               R_sr(τ) = ∫ s(t) r(t + τ) dt, which peaks near τ = d.
//   - matched:  on top, the pulse s(t) that the receiver knows; in the middle, the received signal r(t) = s(t − d) +
//               noise, in which the pulse can be hard to see; below, the output of the matched filter, whose impulse
//               response is h(t) = s(T − t) for the pulse's length T: y(t) = ∫ r(u) s(u − t + T) du, whose highest peak
//               (marked) is near t = d + T, and so gives the delay d. Sliders set the delay and the noise level σ; a
//               button draws new noise.
//
// The noise is the same, scaled by σ, until the button draws new noise, so that moving a slider doesn't make it flicker.
//
// Params:
//   mode:    auto (default), cross, or matched.
//   pulse:   barker (default) or rect.
//   delay:   the delay d, in seconds (default 12; for cross, 4).
//   noise:   the noise level σ (default 1 for matched, 0.5 for cross).
//   tau:     τ at the start (default 0).
//   fixed:   true to leave out the sliders (and the button).

import { OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { Plot2D, Rect, AXIS_COLOR, canvasRect } from "./plot2d";
import { Widget, addButton, addSlider, fixed, mathLabel, showCalc, showReadout, steadyTex, texColor } from "./widget";

export type Pulse = "barker" | "rect";
export const BARKER_7 = [1, 1, 1, -1, -1, 1, -1];
/** Samples per second. */
export const RATE = 20;
export const DT = 1 / RATE;

/** The samples of the pulse, from t = 0 to its end. */
export function pulseSamples(pulse: Pulse): number[] {
  const chips = pulse === "barker" ? BARKER_7 : [1];
  return chips.flatMap(c => Array<number>(RATE).fill(c));
}

/**
 * The correlation of samples x and y at a lag of k samples, ∑ x[i] y[i + k] Δt (y is 0 outside its samples, and
 * starts `offset` samples after x): the area under the product of x(t) and y(t + τ) for τ = k Δt.
 */
export function correlationAt(x: number[], y: number[], k: number, offset = 0): number {
  let sum = 0;
  for (let i = 0; i < x.length; i++) {
    const j = i + k - offset;
    if (j >= 0 && j < y.length) sum += x[i] * y[j];
  }
  return sum * DT;
}

/** A seeded random number generator (mulberry32), giving numbers in [0, 1). */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** n samples of Gaussian noise with standard deviation 1 (Box–Muller), from the seed. */
export function gaussianNoise(n: number, seed: number): number[] {
  const rand = seeded(seed);
  const out: number[] = [];
  while (out.length < n) {
    const u = 1 - rand(), v = rand();
    const r = Math.sqrt(-2 * Math.log(u));
    out.push(r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v));
  }
  return out.slice(0, n);
}

/** The received signal: the pulse delayed by `delay` seconds, plus σ times the noise, over `length` seconds. */
export function received(pulse: Pulse, delay: number, sigma: number, noise: number[], length: number): number[] {
  const s = pulseSamples(pulse), d = Math.round(delay * RATE);
  return Array.from({ length: Math.round(length * RATE) + 1 }, (_, i) =>
    (i - d >= 0 && i - d < s.length ? s[i - d] : 0) + sigma * (noise[i] ?? 0));
}

/**
 * The cross-correlation of the pulse and r, ∫ r(u) s(u − τ) du, at τ = k Δt for each sample k of r: the output of the
 * matched filter, y(t) = ∫ r(u) s(u − t + T) du, at t = k Δt + T.
 */
export function matchedOutput(pulse: Pulse, r: number[]): number[] {
  const s = pulseSamples(pulse);
  return r.map((_, k) => correlationAt(s, r, k));
}

/** The index of the largest value. */
export const argMax = (v: number[]) => v.reduce((best, x, i) => (x > v[best] ? i : best), 0);

const S = OKABE_ITO.blue, SHIFT = OKABE_ITO.vermillion, OUT = SUM_VIOLET, INK = "#2f3542";

export const matchedFilter: Widget = env => {
  const p = env.params;
  const mode = p.mode === "cross" || p.mode === "matched" ? p.mode : "auto";
  const pulse: Pulse = p.pulse === "rect" ? "rect" : "barker";
  const s = pulseSamples(pulse);
  const T = s.length * DT;
  const length = mode === "matched" ? 30 : T + 8;
  const o = {
    delay: Number(p.delay ?? (mode === "matched" ? 12 : 4)),
    sigma: Number(p.noise ?? (mode === "matched" ? 1 : mode === "cross" ? 0.5 : 0)),
    tau: Number(p.tau ?? 0),
  };
  let seed = 7;
  let noise = gaussianNoise(Math.round(length * RATE) + 2, seed);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = mode === "matched" ? "5 / 6" : "1 / 1";

  const slider = (tex: string, key: "delay" | "sigma" | "tau", min: number, max: number, step: number, unit = "") => {
    const input = addSlider(env, "", { min, max, step, value: o[key] }, v => { o[key] = v; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `${tex} = ${fixed(o[key], step < 0.1 ? 2 : 1)}${unit}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
    };
    label();
  };
  // τ ranges over the lags where the two signals overlap.
  const tauRange: [number, number] = mode === "auto" ? [-T, T] : [-T, length];
  if (p.fixed !== true) {
    if (mode !== "matched") slider("\\tau", "tau", tauRange[0], tauRange[1], 0.05, "\\text{ s}");
    if (mode !== "auto") {
      slider("d", "delay", mode === "matched" ? 0 : 1, length - T, 0.1, "\\text{ s}");
      slider("\\sigma", "sigma", 0, mode === "matched" ? 3 : 1.5, 0.05);
      addButton(env, "New noise", () => { seed += 1; noise = gaussianNoise(noise.length, seed); env.redraw(); });
    }
  }

  return () => {
    const sc = env.scene;
    const r = mode === "auto" ? s.concat() : received(pulse, o.delay, o.sigma, noise, length);
    sc.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });

    if (mode === "matched") {
      const y = matchedOutput(pulse, r);
      const peak = argMax(y);
      showCalc(env, [`${texColor(OUT, "y(t)")} = \\int ${texColor(INK, "r(u)")} \\, ${texColor(S, "s(u - t + T)")} \\, du`], "top-right");
      showReadout(env, `Highest peak of <i>y</i> at <i>t</i> = ${fixed(peak * DT + T, 1)} s; <i>d</i> + <i>T</i> = ${fixed(o.delay + T, 1)} s`);
      const whole = canvasRect(sc, 4, env.calc);
      const title = sc.px(14) * 1.5, gap = sc.px(6);
      const room = whole.h - 3 * title - 2 * gap;
      // The pulse and the received signal share one height and one vertical range, so that their scales match.
      const h1 = room * 0.3, h2 = h1;
      const r1: Rect = { ...whole, y: whole.y + title, h: h1 };
      const r2: Rect = { ...whole, y: r1.y + h1 + gap + title, h: h2 };
      const r3: Rect = { ...whole, y: r2.y + h2 + gap + title, h: room - h1 - h2 };
      titleText(sc, "The known pulse s(t)", r1, title, S);
      titleText(sc, "The received signal r(t)", r2, title, INK);
      titleText(sc, "The output y(t) of the matched filter", r3, title, OUT);
      const xr: [number, number] = [-0.5, length + T];
      const big = 1.5 + 3 * o.sigma;
      const yStep = big < 3 ? 1 : big > 6 ? 4 : 2;
      const p1 = new Plot2D(sc, r1, xr, [-big, big]);
      p1.axes({ xStep: 5, yStep });
      p1.clipped(() => p1.path(stairs(s, 0), S, 2));
      const p2 = new Plot2D(sc, r2, xr, [-big, big]);
      p2.axes({ xStep: 5, yStep });
      p2.clipped(() => p2.path(r.map((v, i) => [i * DT, v] as [number, number]), INK, 1.1));
      const top = Math.max(T, ...y.map(Math.abs)) * 1.1;
      const p3 = new Plot2D(sc, r3, xr, [-top, top]);
      p3.axes({ xStep: 5, yStep: top > 10 ? 10 : 4 });
      p3.clipped(() => p3.path(y.map((v, i) => [i * DT + T, v] as [number, number]), OUT, 2));
      p3.dot(peak * DT + T, y[peak], 5, OUT);
      p3.segment([o.delay + T, -top], [o.delay + T, top], AXIS_COLOR, 1.25, [5, 4]);
      p2.segment([o.delay, -big], [o.delay, big], AXIS_COLOR, 1.25, [5, 4]);
      p2.label({ text: "t = d", tex: "t = d" }, o.delay, -big * 0.85, AXIS_COLOR);
      p3.label({ text: "t = d + T", tex: "t = d + T" }, o.delay + T, -top * 0.8, AXIS_COLOR);
      sc.finish();
      return;
    }

    // Autocorrelation or cross-correlation: the product of s(t) and r(t + τ), and the correlation as a function of τ.
    const k = Math.round(o.tau * RATE);
    const corr = (lag: number) => correlationAt(s, r, lag);
    const value = corr(k);
    const name = mode === "auto" ? "R_s" : "R_{sr}";
    const other = mode === "auto" ? "s" : "r";
    showCalc(env, [
      `${texColor(OUT, `${name}(\\tau)`)} = \\int ${texColor(S, "s(t)")} \\, ${texColor(SHIFT, `${other}(t + \\tau)`)} \\, dt`,
      `${texColor(OUT, `${name}(${steadyTex(fixed(o.tau, 2), "-00.00")})`)} = ${steadyTex(fixed(value, 2), "-0.00")}`,
    ], "top-right");
    showReadout(env, "");
    const whole = canvasRect(sc, 4, env.calc);
    const title = sc.px(14) * 1.5, gap = sc.px(8);
    const room = whole.h - 2 * title - gap;
    const r1: Rect = { ...whole, y: whole.y + title, h: room * 0.5 };
    const r2: Rect = { ...whole, y: r1.y + r1.h + gap + title, h: room * 0.5 };
    titleText(sc, mode === "auto" ? "s(t), and its copy s(t + τ) shifted left by τ" : "s(t), and the received signal r(t + τ) shifted left by τ", r1, title, INK);
    titleText(sc, mode === "auto" ? "The autocorrelation: the signed area of the product" : "The cross-correlation: the signed area of the product", r2, title, OUT);
    const xr: [number, number] = mode === "auto" ? [-T - 0.5, 2 * T + 0.5] : [-1, length];
    const big = 1.3 + 2.5 * o.sigma;
    const p1 = new Plot2D(sc, r1, xr, [-big, big]);
    p1.axes({ xStep: mode === "auto" && T < 3 ? 1 : 2, yStep: 1 });
    // r(t + τ) is r shifted left by τ: its sample j is at t = j Δt − τ.
    const shifted = r.map((v, j) => [j * DT - k * DT, v] as [number, number]);
    p1.clipped(() => {
      // The product s(t) r(t + τ), shaded, where both are defined.
      for (let i = 0; i < s.length; i++) {
        const j = i + k;
        if (j < 0 || j >= r.length) continue;
        const v = s[i] * r[j], t = i * DT;
        p1.polygon([[t, 0], [t + DT, 0], [t + DT, v], [t, v]], "rgba(123, 63, 168, 0.35)");
      }
      p1.path(mode === "auto" ? stairs(r, -k * DT) : shifted, SHIFT, mode === "auto" ? 2 : 1.25);
      p1.path(stairs(s, 0), S, 2);
    });
    const lags: number[] = [];
    for (let lag = Math.round(tauRange[0] * RATE); lag <= Math.round(tauRange[1] * RATE); lag++) lags.push(lag);
    const values = lags.map(corr);
    const top = Math.max(T, ...values.map(Math.abs)) * 1.15;
    const p2 = new Plot2D(sc, r2, [tauRange[0] - 0.5, tauRange[1] + 0.5], [-top, top]);
    p2.axes({ xStep: mode === "auto" && T < 3 ? 1 : 2, yStep: top > 6 ? 4 : 1 });
    sc.ctx.textBaseline = "bottom";
    sc.haloText("τ (s)", p2.rect.x + p2.rect.w - 4, p2.px(0, 0)[1] - 4, AXIS_COLOR, `italic ${sc.px(12)}px serif`, "right");
    sc.ctx.textBaseline = "alphabetic";
    p2.clipped(() => p2.path(lags.map((lag, i) => [lag * DT, values[i]] as [number, number]), OUT, 2));
    p2.dot(k * DT, value, 5, OUT);
    sc.finish();
  };
};

/** A piecewise-constant signal as a staircase path, with its first sample at time t0. */
function stairs(v: number[], t0: number): [number, number][] {
  const pts: [number, number][] = [[t0, 0]];
  v.forEach((x, i) => { pts.push([t0 + i * DT, x], [t0 + (i + 1) * DT, x]); });
  pts.push([t0 + v.length * DT, 0]);
  return pts;
}

/** A plot's title, above its rectangle, in the page's font. */
function titleText(sc: Plot2D["scene"], text: string, r: Rect, title: number, color: string): void {
  sc.ctx.textBaseline = "middle";
  sc.haloText(text, r.x + 4, r.y - title / 2, color, `bold ${sc.px(13)}px system-ui, sans-serif`, "left");
  sc.ctx.textBaseline = "alphabetic";
}
