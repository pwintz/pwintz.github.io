// ╭───────────────────────────────────────────────────────────────╮
// │   Fourier series vs. Fourier transform: lines vs. a curve       │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots, one above the other. On top, a signal built from a rectangular pulse of height 1 and width 1, centered at
// t = 0. Below, the signal's spectrum against the angular frequency ω.
//
// With "Fourier series" chosen, the signal repeats the pulse with period T (a slider). Its Fourier coefficients c_n are
// drawn as vertical lines at the frequencies ω_n = n ω₀ = 2πn/T, scaled by T, so that T c_n is the height of the
// Fourier transform of one pulse at ω_n (dashed). The partial sum of the series with the terms |n| ≤ N (a slider) is
// drawn over the signal, and the lines it uses are in color. As T grows, the lines crowd together under the dashed curve.
// With "Fourier transform" chosen, the signal is the single pulse, and the spectrum is the curve
// f̂(ω) = 2 sin(ω/2)/ω, defined at every frequency.
//
// Params (all optional):
//   show:    "series", "transform", or "both" (buttons to choose between them; default "both").
//   period:  T at the start (default 4).
//   terms:   N at the start (default 5).

import { OKABE_ITO } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { AXIS_COLOR, Plot2D, Rect, canvasRect } from "./plot2d";
import { Widget, addChoices, addSlider, fixed, mathLabel, showCalc, showKey, texColor, texHTML } from "./widget";

/** The Fourier transform of the pulse of height 1 on [−1/2, 1/2]: 2 sin(ω/2)/ω, and 1 at ω = 0. */
export const pulseTransform = (w: number) => (Math.abs(w) < 1e-9 ? 1 : (2 * Math.sin(w / 2)) / w);

/** The Fourier coefficient c_n of the pulse train of period T: (1/T) times the transform of one pulse at 2πn/T. */
export const pulseCoefficient = (n: number, T: number) => pulseTransform((2 * Math.PI * n) / T) / T;

/** The pulse train of period T at time t (1 within 1/2 of a multiple of T, and 0 elsewhere). */
export function pulseTrain(t: number, T: number): number {
  const u = t - T * Math.round(t / T);
  return Math.abs(u) < 0.5 ? 1 : 0;
}

/** The partial sum of the Fourier series of the pulse train with the terms |n| ≤ N, at time t. */
export function partialSum(t: number, T: number, N: number): number {
  let sum = pulseCoefficient(0, T);
  for (let n = 1; n <= N; n++) sum += 2 * pulseCoefficient(n, T) * Math.cos((2 * Math.PI * n * t) / T);
  return sum;
}

type Mode = "series" | "transform";
const SIGNAL = "#2f3542", SUM = PLOT_COLORS[0], LINES = PLOT_COLORS[0], ENVELOPE = "#7a8088", CURVE = PLOT_COLORS[1];
const FAINT = "rgba(0, 114, 178, 0.3)";
const TR: [number, number] = [-10, 10], WR: [number, number] = [-20, 20];

export const fourierSpectrum: Widget = env => {
  const p = env.params;
  const only = p.show === "series" || p.show === "transform" ? (p.show as Mode) : null;
  let mode: Mode = only ?? "series";
  const o = { T: Number(p.period ?? 4), N: Number(p.terms ?? 5) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  if (!only) {
    addChoices(env, "Signal:", [
      ["series", "Repeating pulses (Fourier series)", LINES],
      ["transform", "One pulse (Fourier transform)", CURVE],
    ], mode, v => { mode = v; labels(); });
  }
  const tInput = addSlider(env, "", { min: 1.5, max: 16, step: 0.1, value: o.T }, v => { o.T = v; labels(); });
  const nInput = addSlider(env, "", { min: 0, max: 40, step: 1, value: o.N }, v => { o.N = v; labels(); });
  const shown = new Map<HTMLElement, string>();
  const set = (input: HTMLInputElement, html: string) => {
    const el = input.previousElementSibling as HTMLElement;
    el.parentElement!.style.display = mode === "series" ? "" : "none";
    if (shown.get(el) === html) return;
    shown.set(el, html);
    el.innerHTML = html;
  };
  const labels = () => {
    set(tInput, `Period ${mathLabel(`T = ${fixed(o.T, 1)}`)}`);
    set(nInput, `Terms ${mathLabel(`\\abs{n} \\leq N = ${o.N}`)}`);
  };
  labels();
  // The key goes in the panel, under the sliders, so that it covers none of the plots.
  env.controls.append(env.key);
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = env.scene;
    const series = mode === "series";
    const w0 = (2 * Math.PI) / o.T;
    showCalc(env, series ? [
      `\\omega_0 = 2\\pi / T = ${fixed(w0, 2)}, \\quad ${texColor(LINES, "T c_n")} = ${texColor(ENVELOPE, "\\hat{f}(n \\omega_0)")}`,
    ] : [
      `${texColor(CURVE, "\\hat{f}(\\omega)")} = \\int_{-1/2}^{1/2} e^{-i \\omega t} \\dt = 2 \\sin(\\omega / 2) / \\omega`,
    ], "top-left");
    showKey(env, series ? [
      { line: "solid", color: SIGNAL, label: `Pulses, period ${T("T")}` },
      { line: "solid", color: SUM, label: `Sum of the terms with ${T("\\abs{n} \\leq N")}` },
      { line: "dashed", color: ENVELOPE, label: `Transform of one pulse` },
    ] : [
      { line: "solid", color: SIGNAL, label: `One pulse` },
      { line: "solid", color: CURVE, label: `Its Fourier transform` },
    ], "top-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    const head = s.px(15) * 1.6, gap = s.px(14), axis = s.px(12) * 1.6;
    const h = (whole.h - 2 * head - gap - 2 * axis) / 2;
    const topRect: Rect = { x: whole.x, y: whole.y + head, w: whole.w, h };
    const botRect: Rect = { x: whole.x, y: topRect.y + h + axis + gap + head, w: whole.w, h };
    const headFont = `bold ${s.px(15)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText(series ? "Signal: repeating pulses" : "Signal: one pulse", whole.x + whole.w / 2, topRect.y - head / 2, AXIS_COLOR, headFont);
    s.haloText(series ? "Spectrum: Fourier coefficients" : "Spectrum: Fourier transform", whole.x + whole.w / 2, botRect.y - head / 2, AXIS_COLOR, headFont);
    s.ctx.textBaseline = "alphabetic";

    // ── The signal ──
    const top = new Plot2D(s, topRect, TR, [-0.35, 1.35]);
    // The pulse's edges at t = ±1/2 would cross a label on the vertical axis.
    top.axes({ xStep: 2, yStep: 1, names: ["t", ""], yTickLabels: false });
    const n = 1600;
    const ts = Array.from({ length: n + 1 }, (_, i) => TR[0] + ((TR[1] - TR[0]) * i) / n);
    top.clipped(() => {
      const signal = (t: number) => (series ? pulseTrain(t, o.T) : Math.abs(t) < 0.5 ? 1 : 0);
      // Drawn with its jumps as vertical steps.
      const pts: [number, number][] = [];
      ts.forEach((t, i) => {
        const v = signal(t);
        if (i > 0 && v !== signal(ts[i - 1])) pts.push([t, signal(ts[i - 1])]);
        pts.push([t, v]);
      });
      top.path(pts, SIGNAL, 2);
      if (series) top.path(ts.map(t => [t, partialSum(t, o.T, o.N)] as [number, number]), SUM, 2.25);
    });

    // ── The spectrum ──
    const bot = new Plot2D(s, botRect, WR, [-0.35, 1.2]);
    // The lines at n = 0 and ±1 would cross labels on the vertical axis.
    bot.axes({ xStep: 5, yStep: 0.5, names: [{ text: "ω", tex: "\\omega" }, ""], yTickLabels: false });
    const ws = Array.from({ length: 801 }, (_, i) => WR[0] + ((WR[1] - WR[0]) * i) / 800);
    const curve = ws.map(w => [w, pulseTransform(w)] as [number, number]);
    bot.clipped(() => {
      if (series) {
        bot.path(curve, ENVELOPE, 1.5, [6, 5]);
        const kMax = Math.floor(WR[1] / w0);
        for (let k = -kMax; k <= kMax; k++) {
          const w = k * w0, v = o.T * pulseCoefficient(k, o.T), used = Math.abs(k) <= o.N;
          bot.segment([w, 0], [w, v], used ? LINES : FAINT, used ? 2.5 : 1.5);
          bot.dot(w, v, used ? 4 : 3, used ? LINES : FAINT);
        }
      } else {
        bot.areaUnder(pulseTransform, WR[0], WR[1], "rgba(213, 94, 0, 0.12)");
        bot.path(curve, CURVE, 2.5);
      }
    });
    if (series) {
      // ω₀, the spacing of the lines, marked between the first two.
      const [x0, y0] = bot.px(0, -0.18), [x1] = bot.px(w0, -0.18);
      if (x1 - x0 > s.px(10)) {
        bot.segment([0, -0.18], [w0, -0.18], OKABE_ITO.vermillion, 2);
        bot.label({ text: "ω₀", tex: "\\omega_0" }, w0 / 2, -0.18, OKABE_ITO.vermillion, [[(x0 + x1) / 2, y0, 0, 1]], 3);
      }
    }
    s.finish();
  };
};
