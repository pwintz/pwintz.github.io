// ╭───────────────────────────────────────────────────────────────╮
// │   A frequency filter: its gain, and what it does to a signal    │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots, one above the other. On top, the gain |H(f)| of a filter against the frequency f (on a log scale, from
// 0.25 Hz to 64 Hz), with a bar at each of the three frequencies in the input signal (1 Hz, 4 Hz, and 16 Hz): a gray
// outline for the amplitude that goes in and a blue bar for the amplitude that comes out. Below, the input signal (the
// sum of the three sinusoids, in gray) and the output of the filter in steady state (blue), over 2 seconds. A box works
// out the gain at each of the three frequencies.
//
// The filters are the simplest of each type, with f_c (or f_0) the cutoff (or center) frequency and Q = f_0 / B:
//
//   - low-pass:   H = 1 / (1 + i f/f_c)                        (first order)
//   - high-pass:  H = (i f/f_c) / (1 + i f/f_c)                (first order)
//   - band-pass:  H = (i u/Q) / (1 − u² + i u/Q), u = f/f_0    (second order; gain 1 at f_0)
//   - band-stop:  H = (1 − u²) / (1 − u² + i u/Q)              (second order; gain 0 at f_0)
//
// Params:
//   type:       low-pass (default), high-pass, band-pass, or band-stop; or a list of them, to choose with buttons.
//   cutoff:     f_c for low-pass and high-pass, or f_0 for band-pass and band-stop, in hertz (default 4).
//   width:      the bandwidth B = f_0 / Q of a band filter, in hertz (default 4).
//   bandwidth:  true to mark where the gain is at least 1/√2 (the half-power, or −3 dB, level, dashed): the band of
//               frequencies that the filter passes, with its width worked out in the box.
//   fixed:      true to leave out the sliders.

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, Rect, AXIS_COLOR, GRID_COLOR, canvasRect } from "./plot2d";
import { Widget, addChoices, addSlider, fixed, mathLabel, showCalc, steadyTex } from "./widget";

export type FilterType = "low-pass" | "high-pass" | "band-pass" | "band-stop";
export const FILTER_TYPES: FilterType[] = ["low-pass", "high-pass", "band-pass", "band-stop"];

/** The frequencies (Hz) and the amplitudes of the three sinusoids in the input signal. */
export const COMPONENTS: { f: number; a: number }[] = [{ f: 1, a: 1 }, { f: 4, a: 0.8 }, { f: 16, a: 0.6 }];

/** The frequency response H(f) of the filter, as [real part, imaginary part]. `fc` is f_c or f_0; `q` is Q. */
export function response(type: FilterType, f: number, fc: number, q = 1): [number, number] {
  const u = f / fc;
  // A quotient of complex numbers (a + bi) / (c + di).
  const div = (a: number, b: number, c: number, d: number): [number, number] => {
    const m = c * c + d * d;
    return [(a * c + b * d) / m, (b * c - a * d) / m];
  };
  switch (type) {
    case "low-pass": return div(1, 0, 1, u);
    case "high-pass": return div(0, u, 1, u);
    case "band-pass": return div(0, u / q, 1 - u * u, u / q);
    case "band-stop": return div(1 - u * u, 0, 1 - u * u, u / q);
  }
}

/** The gain |H(f)|. */
export const gain = (type: FilterType, f: number, fc: number, q = 1) => Math.hypot(...response(type, f, fc, q));

/** The phase of H(f), in radians. */
export const phase = (type: FilterType, f: number, fc: number, q = 1) => {
  const [re, im] = response(type, f, fc, q);
  return Math.atan2(im, re);
};

/**
 * The band where the gain is at least 1/√2 (passes) or below it (stops): [f_1, f_2] in hertz, with 0 for the lower end
 * of a low-pass filter and Infinity for the upper end of a high-pass filter. For band-pass, the band passed; for
 * band-stop, the band stopped. Its width f_2 − f_1 is the bandwidth: f_c for low-pass and f_0/Q for the band filters.
 */
export function halfPowerBand(type: FilterType, fc: number, q = 1): [number, number] {
  if (type === "low-pass") return [0, fc];
  if (type === "high-pass") return [fc, Infinity];
  // |H|² = 1/2 where |1 − u²| = u/Q, so u = √(1 + 1/(4Q²)) ∓ 1/(2Q).
  const r = Math.sqrt(1 + 1 / (4 * q * q)), h = 1 / (2 * q);
  return [fc * (r - h), fc * (r + h)];
}

/** The output of the filter in steady state, at time t, for the input signal of COMPONENTS. */
export function output(type: FilterType, t: number, fc: number, q = 1): number {
  return COMPONENTS.reduce((y, { f, a }) => y + a * gain(type, f, fc, q) * Math.sin(2 * Math.PI * f * t + phase(type, f, fc, q)), 0);
}

/** The input signal of COMPONENTS at time t. */
export const input = (t: number) => COMPONENTS.reduce((y, { f, a }) => y + a * Math.sin(2 * Math.PI * f * t), 0);

/** TeX for the gain of the filter as a formula of f. */
export function gainTex(type: FilterType): string {
  switch (type) {
    case "low-pass": return "\\abs{H(f)} = \\frac{1}{\\sqrt{1 + (f / f_c)^2}}";
    case "high-pass": return "\\abs{H(f)} = \\frac{f / f_c}{\\sqrt{1 + (f / f_c)^2}}";
    case "band-pass": return "\\abs{H(f)} = \\frac{B f}{\\sqrt{(f_0^2 - f^2)^2 + (B f)^2}}";
    case "band-stop": return "\\abs{H(f)} = \\frac{\\abs{f_0^2 - f^2}}{\\sqrt{(f_0^2 - f^2)^2 + (B f)^2}}";
  }
}

/** The lines of TeX for the box: the gain formula, and the gain at each frequency of the input. */
export function filterLines(type: FilterType, fc: number, width: number, bandwidth: boolean): string[] {
  const q = fc / width;
  const gains = COMPONENTS.map(({ f }) => `\\abs{H(${f})} = ${steadyTex(fixed(gain(type, f, fc, q), 2), "0.00")}`);
  const lines = [gainTex(type), gains.join(", \\ ")];
  if (bandwidth) {
    const [f1, f2] = halfPowerBand(type, fc, q);
    const hz = (v: number) => `${steadyTex(fixed(v, 1), "00.0")} \\text{ Hz}`;
    if (type === "low-pass") lines.push(`\\text{bandwidth} = f_c = ${hz(f2)}`);
    else if (type === "high-pass") lines.push(`\\text{passes } f \\geq f_c = ${hz(f1)}`);
    else lines.push(`\\text{${type === "band-pass" ? "bandwidth" : "stopband width"}} = f_2 - f_1 = ${hz(f2)} - ${hz(f1)} = ${hz(f2 - f1)}`);
  }
  return lines;
}

const IN = "#9aa0a6", OUT = OKABE_ITO.blue, GAIN = OKABE_ITO.vermillion;
const F_LO = 0.25, F_HI = 64;
const NAMES: Record<FilterType, string> = { "low-pass": "Low-pass", "high-pass": "High-pass", "band-pass": "Band-pass", "band-stop": "Band-stop" };

export const filterResponse: Widget = env => {
  const p = env.params;
  const isType = (v: unknown): v is FilterType => FILTER_TYPES.includes(v as FilterType);
  const types = (Array.isArray(p.type) ? p.type : [p.type]).filter(isType);
  let type: FilterType = types[0] ?? "low-pass";
  const o = { fc: Number(p.cutoff ?? 4), width: Number(p.width ?? 4) };
  const bandwidth = p.bandwidth === true;
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  if (types.length > 1) addChoices(env, "Filter:", types.map(t => [t, NAMES[t]] as [FilterType, string]), type, t => { type = t; labels(); });

  // Sliders on a log scale (log₂ of the frequency), so that each step is the same fraction of the frequency.
  const logSlider = (key: "fc" | "width", lo: number, hi: number) => {
    const input = addSlider(env, "", { min: Math.log2(lo), max: Math.log2(hi), step: 0.05, value: Math.log2(o[key]) },
      v => { o[key] = 2 ** v; labels(); });
    return input.previousElementSibling as HTMLElement;
  };
  let cutoffLabel: HTMLElement | null = null, widthLabel: HTMLElement | null = null;
  if (p.fixed !== true) {
    cutoffLabel = logSlider("fc", 0.5, 32);
    if (types.some(t => t.startsWith("band"))) widthLabel = logSlider("width", 0.5, 16);
  }
  const shown = new Map<HTMLElement, string>();
  const set = (el: HTMLElement | null, tex: string) => {
    if (!el || shown.get(el) === tex) return;
    shown.set(el, tex);
    el.innerHTML = mathLabel(tex);
  };
  const labels = () => {
    const band = type.startsWith("band");
    set(cutoffLabel, `${band ? "f_0" : "f_c"} = ${fixed(o.fc, 1)} \\text{ Hz}`);
    set(widthLabel, `B = ${fixed(o.width, 1)} \\text{ Hz}`);
    if (widthLabel) widthLabel.parentElement!.style.display = band ? "" : "none";
  };
  labels();

  return () => {
    const s = env.scene;
    const q = o.fc / o.width;
    showCalc(env, filterLines(type, o.fc, o.width, bandwidth), "top-left");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    const title = s.px(14) * 1.5, gap = s.px(10), axisRoom = s.px(12) * 1.6;
    const room = whole.h - 2 * title - gap - axisRoom;
    const top: Rect = { ...whole, y: whole.y + title, h: room * 0.48 };
    const bottom: Rect = { ...whole, y: top.y + top.h + axisRoom + gap + title, h: room - top.h };
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText(`Gain of the ${NAMES[type].toLowerCase()} filter`, whole.x + 4, top.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.haloText("Input (gray) and output (blue) signals", whole.x + 4, bottom.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.ctx.textBaseline = "alphabetic";

    // The gain, against log₂ f.
    const g = new Plot2D(s, top, [Math.log2(F_LO), Math.log2(F_HI)], [0, 1.12]);
    const tickFont = `${s.px(11)}px system-ui, sans-serif`;
    for (let e = -2; e <= 6; e++) {
      g.segment([e, 0], [e, 1.12], GRID_COLOR, 1);
      // No labels at the two edges, where they would be cut off.
      if (e === -2 || e === 6) continue;
      const [x, y] = g.px(e, 0);
      const f = 2 ** e;
      s.ctx.textBaseline = "top";
      s.haloText(f < 1 ? String(f) : `${f}`, x, y + 3, AXIS_COLOR, tickFont);
    }
    s.haloText("f (Hz)", g.rect.x + g.rect.w - 4, g.px(0, 0)[1] + 3 + s.px(12), AXIS_COLOR, `italic ${s.px(12)}px serif`, "right");
    s.ctx.textBaseline = "middle";
    for (const v of [0.5, 1]) {
      g.segment([-2, v], [6, v], GRID_COLOR, 1);
      s.haloText(String(v), g.rect.x + 2, g.px(0, v)[1], AXIS_COLOR, tickFont, "left");
    }
    s.ctx.textBaseline = "alphabetic";
    g.segment([-2, 0], [6, 0], AXIS_COLOR, 1.5);
    if (bandwidth) {
      const [f1, f2] = halfPowerBand(type, o.fc, q);
      const a = Math.log2(Math.max(F_LO, f1)), b = Math.log2(Math.min(F_HI, f2));
      g.polygon([[a, 0], [b, 0], [b, 1.12], [a, 1.12]], type === "band-stop" ? "rgba(213, 94, 0, 0.10)" : "rgba(0, 114, 178, 0.10)");
      g.segment([-2, Math.SQRT1_2], [6, Math.SQRT1_2], GAIN, 1.25, [5, 4]);
      for (const f of [f1, f2]) if (f > F_LO && f < F_HI) g.segment([Math.log2(f), 0], [Math.log2(f), Math.SQRT1_2], GAIN, 1.25, [5, 4]);
      s.ctx.textBaseline = "middle";
      s.haloText("1/√2", g.rect.x + g.rect.w - 2, g.px(0, Math.SQRT1_2)[1] - s.px(8), GAIN, tickFont, "right");
      s.ctx.textBaseline = "alphabetic";
    }
    const n = 400;
    g.clipped(() => {
      const pts: [number, number][] = [];
      for (let i = 0; i <= n; i++) {
        const e = -2 + (8 * i) / n;
        pts.push([e, gain(type, 2 ** e, o.fc, q)]);
      }
      g.path(pts, GAIN, 2.25);
    });
    // A bar for each frequency of the input: the amplitude in (outline) and out (filled).
    const half = 0.16;
    for (const { f, a } of COMPONENTS) {
      const e = Math.log2(f), out = a * gain(type, f, o.fc, q);
      g.polygon([[e - half, 0], [e + half, 0], [e + half, a], [e - half, a]], "rgba(154, 160, 166, 0.12)", IN, 1.25);
      g.polygon([[e - half * 0.6, 0], [e + half * 0.6, 0], [e + half * 0.6, out], [e - half * 0.6, out]], OUT);
    }
    // The cutoff (or center) frequency.
    const ec = Math.log2(o.fc);
    if (!bandwidth) g.segment([ec, 0], [ec, 1.12], GAIN, 1, [3, 4]);
    g.label({ text: type.startsWith("band") ? "f0" : "fc", tex: type.startsWith("band") ? "f_0" : "f_c" }, ec, 1.1, GAIN,
      [[g.px(ec, 1.1)[0], g.px(ec, 1.1)[1], 1, 0.2], [g.px(ec, 1.1)[0], g.px(ec, 1.1)[1], -1, 0.2]]);

    // The signals.
    const w = new Plot2D(s, bottom, [0, 2], [-2.6, 2.6]);
    w.axes({ xStep: 0.5, yStep: 2 });
    s.ctx.textBaseline = "bottom";
    s.haloText("t (s)", w.rect.x + w.rect.w - 4, w.px(0, 0)[1] - 4, AXIS_COLOR, `italic ${s.px(12)}px serif`, "right");
    s.ctx.textBaseline = "alphabetic";
    const m = 900;
    const ts = Array.from({ length: m + 1 }, (_, i) => (2 * i) / m);
    w.clipped(() => {
      w.path(ts.map(t => [t, input(t)] as [number, number]), IN, 1.25);
      w.path(ts.map(t => [t, output(type, t, o.fc, q)] as [number, number]), OUT, 2.25);
    });
    s.finish();
  };
};
