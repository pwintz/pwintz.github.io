// ╭───────────────────────────────────────────────────────────────╮
// │   A sinusoid into a system, and the output: same frequency,     │
// │   a new amplitude, and a shift, after a transient               │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots on the same scale, one above the other: the input u(t) = A cos(2πf(t − c)) (orange), switched on at t = 0, and the
// output y(t) (blue) of a system whose gain and phase the reader sets directly, the same at every frequency (not a
// realistic system, but it lets the reader try every pair of gain and phase). The output starts at y(0) = y0 · A, a
// point the reader drags to see other transients; the transient (shaded) scales with the amplitude, and it dies out as
// e^(−t/τ), leaving the sinusoid gain · A cos(2πf(t − c) + phase). Dashed lines mark the amplitudes, and a crest of the
// input and the matching crest of the output: the input is shifted so that its marked crest is at the same time c for
// every frequency, and the output's matching crest, c + delay, stays in view for every phase. The gain's
// and the delay's arrows are labeled with their values ("advance" for a positive phase), and a box below the plots gives
// the frequency, the period, and the phase.
//
// Params (all optional):
//   f:      the input's frequency at the start, in hertz (default 0.5).
//   A:      the input's amplitude at the start (default 1).
//   gain:   the gain at the start (default 0.8).
//   phase:  the phase at the start, in degrees; negative is a lag (default −45).
//   tau:    the transient's time constant τ, in seconds (default 0.5).
//   y0:     the output at t = 0, as a multiple of the input's amplitude A (default 3, for a transient as clear as possible).
//   fixed_input: true to leave out the input's sliders, so the reader sets only the system, and the phase's formula (high school).

import { enableDrag } from "../common/drag_points";
import { PlotLabel, Scene } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { INK } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D, Rect, canvasRect, stepFor } from "./plot2d";
import { FigureEnv, Widget, addControlGroup, addSlider, controlsAbove, fixed, mathLabel, showCalc, steadyTex, texColor } from "./widget";

/** The delay, in seconds, of a sinusoid with the frequency f (Hz) shifted by the phase (radians); negative for a lead. */
export function phaseDelay(f: number, phase: number): number {
  return -phase / (2 * Math.PI * f);
}

/** The input A cos(2πf(t − crest)) at time t: a sinusoid with a crest at the time `crest`. */
export function sinusoidInput(t: number, o: { A: number; f: number; crest: number }): number {
  return o.A * Math.cos(2 * Math.PI * o.f * (t - o.crest));
}

/**
 * The output at time t for the input A cos(2πf(t − crest)): the steady-state sinusoid gain · A cos(2πf(t − crest) + phase)
 * plus a transient that starts the output at y0 and dies out as e^(−t/τ).
 */
export function sinusoidOutput(
  t: number, o: { A: number; f: number; crest: number; gain: number; phase: number; tau: number; y0: number },
): number {
  const steady = (s: number) => o.gain * o.A * Math.cos(2 * Math.PI * o.f * (s - o.crest) + o.phase);
  return steady(t) + (o.y0 - steady(0)) * Math.exp(-t / o.tau);
}

/**
 * The time of the input's crest that the figure marks: midway between the end of the transient (`settle`) and the end
 * of the plot, so that the matching crest of the output, a delay of up to half a period away, stays in the steady state
 * and in view for every phase (when a period is at most `end − settle`), and the marked crests don't jump.
 */
export const markedCrest = (settle: number, end: number) => (settle + end) / 2;

/**
 * A slider in `group`, labeled with words (in the page's font) and then TeX that shows its value, rewritten as the value
 * changes.
 */
function wordSlider(env: FigureEnv, group: HTMLElement, words: string, tex: (v: number) => string, o: { min: number; max: number; step: number; value: number }, input: (v: number) => void): void {
  let shown = "";
  const show = (v: number) => {
    const t = tex(v);
    if (t !== shown) { shown = t; span.innerHTML = `${words} ${mathLabel(t)}`; }
  };
  const slider = addSlider(env, "", o, v => { input(v); show(v); });
  const span = slider.previousElementSibling as HTMLElement;
  group.append(slider.parentElement!);
  show(o.value);
}

/** An arrow from a to b (canvas pixels), with its head at b; just the head's tip when the two are too close for a shaft. */
function arrow(s: Scene, a: [number, number], b: [number, number], color: string): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (len < 1) return;
  const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
  const head = Math.min(s.px(9), len), w = head * 0.55;
  const ctx = s.ctx;
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - ux * head, b[1] - uy * head); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(b[0], b[1]);
  ctx.lineTo(b[0] - ux * head - uy * w, b[1] - uy * head + ux * w);
  ctx.lineTo(b[0] - ux * head + uy * w, b[1] - uy * head - ux * w);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// The input in orange, the color that the Bode and Nyquist plots give the input's frequency ω and G(iω), and the output
// in blue, the color of the system's curves there (so the colors agree in the combined figure on frequency_response).
const IN = PLOT_COLORS[1], OUT = PLOT_COLORS[0];
const T_END = 6, GAIN_MAX = 3;
// The radius of the dot at the output's starting point.
const Y0_DOT = 6;

/** What `drawInputOutput` draws. */
export interface InputOutput {
  /** The input's amplitude and frequency (Hz). */
  A: number; f: number;
  /** The system's gain and phase (radians) at f. */
  gain: number; phase: number;
  /** The transient's time constant, and the output at t = 0. */
  tau: number; y0: number;
  /**
   * For a system other than the first-order one that `tau` describes: the end of its transient, and its output, for the
   * input A cos(2πf(t − c)) with c = markedCrest(settle, tEnd).
   */
  settle?: number; output?: (t: number) => number;
  /** The end of the time axis, and the top of the plots' range (the bottom is −yMax). */
  tEnd: number; yMax: number;
  /** The label of the gain's arrow, with its value. */
  gainLabel: PlotLabel;
}

/** The number of decimals that shows a delay of `v` seconds with two significant digits (at least two decimals). */
export const delayDigits = (v: number) => (v >= 0.1 || v === 0 ? 2 : Math.min(4, 1 - Math.floor(Math.log10(v))));

/**
 * The input's and the output's plots, one above the other in `whole`, on the same scale: the input with its marked
 * crest, and the output with its transient shaded, its starting point (a ring, for dragging), and arrows for the gain
 * and the delay (or the advance), labeled with their values. Returns the output's plot.
 */
export function drawInputOutput(s: Scene, whole: Rect, v: InputOutput): Plot2D {
  const { A, f, gain, phase, tau, y0, tEnd: T_END, yMax, gainLabel } = v;
  const r = { delay: phaseDelay(f, phase) }, aOut = A * gain;
  const shift = phase > 1e-12 ? "advance" : "delay";
  whole = { ...whole };
  // Room on the left for the amplitudes' labels.
  whole.x += s.px(20); whole.w -= s.px(20);
  // The times are labeled once, below the output's plot.
  const title = s.px(15) * 1.6, gap = s.px(6), axisRoom = s.px(12) * 1.8;
  const room = whole.h - 2 * title - gap - axisRoom;
  const top: Rect = { ...whole, y: whole.y + title, h: room / 2 };
  const bottom: Rect = { ...whole, y: top.y + top.h + gap + title, h: room / 2 };
  const titleFont = `${s.px(15)}px system-ui, sans-serif`;
  s.ctx.textBaseline = "middle";
  s.haloText("Input", whole.x + whole.w / 2, top.y - title / 2, IN, `bold ${titleFont}`);
  s.haloText("Output", whole.x + whole.w / 2, bottom.y - title / 2, OUT, `bold ${titleFont}`);
  s.ctx.textBaseline = "alphabetic";

  const settle = v.settle ?? 4 * tau;
  // Enough points for 20 a period.
  const n = Math.max(1200, Math.ceil(20 * f * T_END));
  const ts = Array.from({ length: n + 1 }, (_, i) => (T_END * i) / n);
  const step = stepFor(T_END);
  const peak = markedCrest(settle, T_END), peakOut = peak + r.delay;
  const plots: [Plot2D, string, (t: number) => number, number][] = [
    [new Plot2D(s, top, [0, T_END], [-yMax, yMax]), IN, t => sinusoidInput(t, { A, f, crest: peak }), A],
    [new Plot2D(s, bottom, [0, T_END], [-yMax, yMax]), OUT, v.output ?? (t => sinusoidOutput(t, { A, f, crest: peak, gain, phase, tau, y0 })), aOut],
  ];
  const tickFont = `${s.px(12)}px system-ui, sans-serif`;
  plots.forEach(([pl, color, fn, amp], i) => {
    if (i === 1) {
      // The transient, shaded, and the steady state after it.
      pl.polygon([[0, -yMax], [settle, -yMax], [settle, yMax], [0, yMax]], "rgba(95, 99, 104, 0.12)");
      // The transient's label starts past the dot at the output's starting point, which can be near the top. It is left
      // out when the transient is too short on the time axis to hold it (at a low frequency, on a long time axis).
      s.ctx.textBaseline = "top";
      const tx = pl.px(0, 0)[0] + Y0_DOT + 8;
      s.ctx.font = s.font(tickFont);
      if (tx + s.ctx.measureText("transient").width + 4 <= pl.px(settle, 0)[0])
        s.haloText("transient", tx, pl.rect.y + 3, AXIS_COLOR, tickFont, "left");
      s.haloText("steady state", pl.px(settle, 0)[0] + 6, pl.rect.y + 3, AXIS_COLOR, tickFont, "left");
      s.ctx.textBaseline = "alphabetic";
    }
    // The grid, with a line at each step of t, and the axes: y = 0 and t = 0.
    for (let t = step; t <= T_END + 1e-9; t += step) pl.segment([t, -yMax], [t, yMax], GRID_COLOR, 1);
    pl.segment([0, 0], [T_END, 0], AXIS_COLOR, 1.5);
    pl.segment([0, -yMax], [0, yMax], AXIS_COLOR, 1.5);
    // The amplitudes ±1, ±2, and ±3, labeled left of the axis.
    s.ctx.textBaseline = "middle";
    const ticks = Array.from({ length: Math.floor(yMax - 0.3) }, (_, k) => k + 1);
    for (const v of [...ticks.map(t => -t), ...ticks]) {
      pl.segment([0, v], [T_END, v], GRID_COLOR, 1);
      s.haloText(String(v).replace("-", "−"), pl.rect.x - 4, pl.px(0, v)[1], AXIS_COLOR, tickFont, "right");
    }
    s.ctx.textBaseline = "alphabetic";
    // The amplitude: dashed lines at ±amp, labeled on the right.
    for (const v of [amp, -amp]) pl.segment([i === 1 ? settle : 0, v], [T_END, v], color, 1.25, [5, 4]);
    const name = i === 0 ? "A_{\\text{in}}" : "A_{\\text{out}}";
    const [lx, ly] = pl.px(T_END, amp);
    s.labelAway({ text: i === 0 ? "A_in" : "A_out", tex: name }, [[lx, ly, -0.3, -1], [lx, ly, 1, 0]], color, `${s.px(15)}px serif`, 3);
    // The peak of the input and the matching peak of the output, dashed down through both plots.
    pl.segment([peak, -yMax], [peak, yMax], IN, 1.25, [3, 4]);
    if (i === 1) pl.segment([peakOut, -yMax], [peakOut, yMax], OUT, 1.25, [3, 4]);
    pl.clipped(() => pl.path(ts.map(t => [t, fn(t)] as [number, number]), color, 2.5));
    if (i === 1) {
      s.ctx.textBaseline = "top";
      for (let t = 0; t < T_END - step / 2; t += step) s.haloText(fixed(t, step < 1 ? 1 : 0), pl.px(t, 0)[0], pl.rect.y + pl.rect.h + 3, AXIS_COLOR, tickFont);
      s.haloText("t (s)", pl.rect.x + pl.rect.w - 2, pl.rect.y + pl.rect.h + 3, AXIS_COLOR, `italic ${s.px(13)}px serif`, "right");
      s.ctx.textBaseline = "alphabetic";
    }
  });
  // The output's starting point, which the reader drags (a side feature, so no instruction points it out).
  const out = plots[1][0];
  out.dot(0, y0, Y0_DOT, OUT, true);
  // The gain's and the delay's labels, with their values, at the page's text size: they are the figure's results.
  const noteFont = `${s.px(15)}px system-ui, sans-serif`;
  // The gain, as an arrow at the output's crest from the input's amplitude (dashed in orange, carried over from the
  // input's crest) to the output's amplitude: the amplitude is multiplied by the gain.
  const lo = Math.min(peak, peakOut) - 0.2, hi = Math.max(peak, peakOut) + 0.2;
  out.segment([lo, A], [hi, A], IN, 1.25, [5, 4]);
  arrow(s, out.px(peakOut, A), out.px(peakOut, aOut), INK);
  // Its label goes up and to the right of the arrow's top, clear of the dashed lines through the crest.
  const [gx, gy] = out.px(peakOut, Math.max(A, aOut));
  s.labelAway(gainLabel, [[gx, gy, 0.7, -0.7], [gx, gy, -0.7, -0.7]], INK, noteFont, 4);
  // The delay (or, for a lead, the advance), as an arrow at the bottom of the output plot from the input's crest to the
  // output's matching crest.
  const yb = -yMax + 0.35;
  arrow(s, out.px(peak, yb), out.px(peakOut, yb), INK);
  // Its label goes beside the arrow, past its right end, clear of the dashed lines through the crests.
  const [rx, ry] = out.px(Math.max(peak, peakOut), yb), [lx] = out.px(Math.min(peak, peakOut), yb);
  s.labelAway(`${shift} = ${fixed(Math.abs(r.delay), delayDigits(Math.abs(r.delay)))} s`, [[rx, ry, 1, 0], [lx, ry, -1, 0]], INK, noteFont, 6);
  return out;
}

export const sinusoidResponse: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 0.85";
  const p = env.params;
  const o = { f: Number(p.f ?? 0.5), A: Number(p.A ?? 1), gain: Number(p.gain ?? 0.8), deg: Number(p.phase ?? -45) };
  const tau = Number(p.tau ?? 0.5);
  const fixedInput = p.fixed_input === true || p.fixed_input === "true";
  // The plots' range: room for the largest output, the gain's largest value times the input's largest amplitude. The
  // reader can drag the output's starting point to a little inside it.
  const A_MAX = 1.2;
  const yMax = GAIN_MAX * (fixedInput ? o.A : A_MAX) + 0.6, y0Max = yMax - 0.4;
  // The output's starting point, as a multiple of the input's amplitude, so it scales with the amplitude.
  const start = { y0: Number(p.y0 ?? 3) };
  let output: Plot2D | null = null;
  // A smaller amplitude can't push the starting point out of the plot, but a larger one can.
  const startY = (A: number) => Math.min(y0Max, Math.max(-y0Max, start.y0 * A));
  enableDrag(env.canvas, {
    pick: (px, py) => {
      if (!output) return null;
      const [x, y] = output.px(0, startY(o.A));
      return Math.hypot(px - x, py - y) < 14 ? "y0" : null;
    },
    move: (_, _px, py) => {
      const y = Math.min(y0Max, Math.max(-y0Max, output!.fromPx(0, py)[1]));
      start.y0 = y / o.A;
      env.redraw();
    },
  });
  // The sliders go above the plots, since they set what the plots show: first the system, then its input.
  controlsAbove(env);
  const system = addControlGroup(env, "System");
  wordSlider(env, system, "Gain", v => fixed(v), { min: 0, max: GAIN_MAX, step: 0.05, value: o.gain }, v => { o.gain = v; });
  wordSlider(env, system, "Phase", v => `${fixed(v, 0).replace("−", "-")}^{\\circ}`, { min: -180, max: 180, step: 1, value: o.deg }, v => { o.deg = v; });
  // The input's frequency and amplitude, unless they stay at their params.
  if (!fixedInput) {
    const input = addControlGroup(env, "Input");
    // The lowest frequency has a period of 4 s, the most that fits the steady state (see markedCrest).
    wordSlider(env, input, "Frequency", v => `f = ${fixed(v)} \\text{ Hz}`, { min: 0.25, max: 2, step: 0.05, value: o.f }, v => { o.f = v; });
    wordSlider(env, input, "Amplitude", v => `A_{\\text{in}} = ${fixed(v, 1)}`, { min: 0.5, max: A_MAX, step: 0.1, value: o.A }, v => { o.A = v; });
  }

  return () => {
    const s = env.scene;
    const { f, A, gain, deg } = o;
    const y0 = startY(A);
    const phase = (deg * Math.PI) / 180;
    const lead = deg > 0, shift = lead ? "advance" : "delay";
    showCalc(env, [
      `f_{\\text{in}} = f_{\\text{out}} = ${fixed(f)} \\text{ Hz}`,
      `\\text{period} = 1 / f = ${steadyTex(fixed(1 / f), "8.88")} \\text{ s}`,
      // A positive phase is a lead: the output's crest comes before the input's, by the advance (labeled on the plot).
      // At high school (fixed_input), the text doesn't give the phase's formula, so only its value is shown.
      `\\text{phase} = ${fixedInput ? "" : `${lead ? "" : "-"}\\frac{\\text{${shift}}}{\\text{period}} \\times 360^{\\circ} = `}${steadyTex(fixed(deg, 0), "-188")}^{\\circ}`,
    ], "bottom-left");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    output = drawInputOutput(s, canvasRect(s, 4, env.calc), {
      A, f, gain, phase, tau, y0, tEnd: T_END, yMax, gainLabel: `gain = ${fixed(gain)}`,
    });
    s.finish();
  };
};
