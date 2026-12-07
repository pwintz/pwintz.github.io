// ╭───────────────────────────────────────────────────────────────╮
// │   Two sinusoids and their sum: beats, interference, standing    │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots, one above the other: on top, two sinusoids of amplitude 1 (in dark red and blue, both solid so that
// they have equal weight), and below, their sum (in beats, over the two waves stacked as filled bands)
// (in violet, the mix of the two colors, to show that it combines them), which is what is heard or seen when both waves are present. The mode chooses what varies:
//
//   - beats:         two frequencies f₁ and f₂ (sliders), over 1 second: the sum swells and fades |f₁ − f₂| times a
//                    second, between dashed envelopes ±2 |cos(π (f₁ − f₂) t)|.
//   - interference:  two waves with the same wavelength, whose phases differ by φ (a slider, or the difference Δd of the
//                    distances they travel, with `path`); the sum has the amplitude 2 |cos(φ/2)|, the largest when the
//                    phases agree (constructive interference) and 0 when they are opposite (destructive interference),
//                    as a line below the figure says.
//   - standing:      two waves of the same wavelength moving in opposite directions (animated, with a pause button); the
//                    sum doesn't travel, and its nodes (dots), half a wavelength apart, stay still.
//
// A box works out the number the mode is about: the beat frequency, the amplitude of the sum, or where the nodes are.
//
// Params:
//   mode:        beats (default), interference, or standing.
//   f1, f2:      the frequencies of beats, in hertz (default 10 and 12; the sliders go from 4 to 20 by 0.1).
//   phase:       the phase difference of interference, in degrees (default 0).
//   path:        true to set the phase of interference by the path difference Δd instead (in meters, with the
//                wavelength `wavelength`, default 1 m): φ = 360° Δd / λ.
//   difference:  the path difference Δd at the start, in meters (default 0.5).
//   amplitude:   true to make the slider of interference set the amplitude A₂ of the second wave (from 0 to 1.5), with
//                the phase difference fixed at `phase`, such as 180° for interference that stays destructive while the
//                amplitudes change (default false). The first wave's amplitude A₁ is 1.
//   a2:          the amplitude A₂ at the start (default 0.6).
//   fixed:       true to leave out the slider of interference, for an example about one phase or path difference.

import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { addAnimation } from "./animation";
import { Plot2D, Rect, canvasRect } from "./plot2d";
import { Widget, addSlider, fixed, mathLabel, showCalc, steadyTex, texColor } from "./widget";

// The sum is violet, a mix of the colors of the two waves, so that it reads as their combination (see the color style
// guide). Dark red is hard to tell from green for some readers, so the figure has no green: the nodes of a standing
// wave are in the figure's ink.
const C1 = DARK_RED, C2 = OKABE_ITO.blue, SUM = SUM_VIOLET, NODE = "#2f3542";
export type WaveMode = "beats" | "interference" | "standing";

/** The amplitude of the sum of two sinusoids of amplitude 1 whose phases differ by φ (radians). */
export const sumAmplitude = (phi: number) => 2 * Math.abs(Math.cos(phi / 2));

/** A number with up to 2 decimals and no zeros at the end. */
const short = (v: number) => String(Math.round(v * 100) / 100);

/**
 * The lines of TeX of the beats: the beat frequency from the two frequencies, each in the color of its wave (f₁ and its
 * value in the first wave's color, f₂ in the second's, and the beat frequency in the sum's). The formula and the numbers
 * go on two lines, with their equals signs lined up, so the box fits beside the sliders. Each number has one decimal
 * and the width of the widest number the sliders give ("20.0" for a frequency, "16.0" for the difference), so the box
 * keeps its width as the sliders move.
 */
export const beatLines = (f1: number, f2: number) => {
  const hz = (v: number, widest: string) => steadyTex(fixed(v, 1), widest);
  const c1 = (t: string) => texColor(C1, t), c2 = (t: string) => texColor(C2, t), sum = (t: string) => texColor(SUM, t);
  return [
    `${sum("f_{\\text{beat}}")} = \\abs{${c1("f_1")} - ${c2("f_2")}}`,
    `\\phantom{f_{\\text{beat}}} = \\abs{${c1(hz(f1, "20.0"))} - ${c2(hz(f2, "20.0"))}} = ${sum(hz(Math.abs(f1 - f2), "16.0"))} \\text{ Hz}`,
  ];
};

/** Two lines of TeX: `left = first`, and below it `= second`, with the equals signs lined up. */
const twoLines = (left: string, first: string, second: string) => [`${left} = ${first}`, `\\phantom{${left}} = ${second}`];

/**
 * The lines of TeX of the amplitude of the sum of a wave of amplitude 1 and a wave of amplitude a2 whose phases differ by
 * φ: A₁ + A₂ when they agree, |A₁ − A₂| when they are opposite, and otherwise √(A₁² + A₂² + 2 A₁ A₂ cos φ). The formula
 * and the numbers go on two lines, so the box fits beside the slider.
 */
export function amplitudeSumLines(a2: number, phaseDeg: number): string[] {
  const d = ((phaseDeg % 360) + 360) % 360;
  const A2 = fixed(a2, 2);
  const A = "A_{\\text{sum}}";
  if (Math.abs(d) < 1e-9) return twoLines(A, "A_1 + A_2", `1 + ${A2} = ${fixed(1 + a2, 2)}`);
  if (Math.abs(d - 180) < 1e-9) return twoLines(A, "\\abs{A_1 - A_2}", `\\abs{1 - ${A2}} = ${fixed(Math.abs(1 - a2), 2)}`);
  const v = Math.sqrt(1 + a2 * a2 + 2 * a2 * Math.cos((d * Math.PI) / 180));
  return twoLines(A, "\\sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \\cos \\phi}", fixed(v, 2));
}

/**
 * The lines of TeX of interference: the phase difference (from the path difference, with `path`), and the amplitude of
 * the sum. Each formula and its numbers go on two lines, so the box fits beside the slider, and the numbers keep the
 * width of the widest the slider gives, so the box keeps its width as the slider moves.
 */
export function interferenceLines(phaseDeg: number, path?: { difference: number; wavelength: number }): string[] {
  const lines: string[] = [];
  if (path) {
    const widest = fixed(2 * path.wavelength, 2);
    lines.push(...twoLines("\\phi", "360^{\\circ} \\, \\frac{\\Delta d}{\\lambda}",
      `360^{\\circ} \\, \\frac{${steadyTex(fixed(path.difference, 2), widest)}}{${short(path.wavelength)}} = ${steadyTex(String(Math.round(phaseDeg)), "720")}^{\\circ}`));
  }
  const amp = sumAmplitude((phaseDeg * Math.PI) / 180);
  lines.push(...twoLines("A_{\\text{sum}}", "2 \\abs{\\cos(\\phi / 2)}",
    `2 \\abs{\\cos ${steadyTex(fixed(phaseDeg / 2, 1), path ? "360.0" : "180.0")}^{\\circ}} = ${fixed(amp, 2).replace("−", "-")}`));
  return lines;
}

export const waveSum: Widget = env => {
  const p = env.params;
  const mode: WaveMode = p.mode === "interference" || p.mode === "standing" ? p.mode : "beats";
  const o = {
    f1: Number(p.f1 ?? 10), f2: Number(p.f2 ?? 12), phase: Number(p.phase ?? 0),
    difference: Number(p.difference ?? 0.5), wavelength: Number(p.wavelength ?? 1), a2: Number(p.a2 ?? 0.6),
  };
  const usePath = p.path === true;
  // Square, unless the page sets the shape: two plots, one above the other, beside the sliders.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let time = 0;
  const slider = (name: string, range: { min: number; max: number; step: number }, key: "f1" | "f2" | "phase" | "difference" | "a2", unit: string, digits = 0) => {
    const input = addSlider(env, "", { ...range, value: o[key] }, v => { o[key] = v; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `${name} = ${digits ? fixed(o[key], digits) : o[key]}${unit}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
    };
    label();
  };
  if (mode === "beats") {
    slider("f_1", { min: 4, max: 20, step: 0.1 }, "f1", "\\text{ Hz}", 1);
    slider("f_2", { min: 4, max: 20, step: 0.1 }, "f2", "\\text{ Hz}", 1);
  } else if (mode === "interference") {
    // An example about one phase (fixed: true) has no slider.
    if (p.fixed === true) { /* No slider. */ }
    else if (p.amplitude === true) slider("A_2", { min: 0, max: 1.5, step: 0.05 }, "a2", "", 2);
    else if (usePath) slider("\\Delta d", { min: 0, max: 2 * o.wavelength, step: o.wavelength / 20 }, "difference", "\\text{ m}", 2);
    else slider("\\phi", { min: 0, max: 360, step: 5 }, "phase", "^{\\circ}");
  } else addAnimation(env, dt => { time += dt; });

  return () => {
    const s = env.scene;
    const phaseDeg = mode === "interference" ? (usePath ? (360 * o.difference) / o.wavelength : o.phase) : 0;
    if (mode === "beats") showCalc(env, beatLines(o.f1, o.f2), "top-right");
    else if (mode === "interference") {
      if (p.amplitude === true) showCalc(env, [`\\phi = ${Math.round(phaseDeg)}^{\\circ}`, ...amplitudeSumLines(o.a2, phaseDeg)], "top-right");
      else showCalc(env, interferenceLines(phaseDeg, usePath ? { difference: o.difference, wavelength: o.wavelength } : undefined), "top-right");
    } else showCalc(env, [texColor(NODE, "\\text{nodes at } x = 0, \\tfrac{\\lambda}{2}, \\lambda, \\tfrac{3\\lambda}{2}, \\ldots")], "top-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc);
    // Each plot with its title above it, in the page's font.
    const title = s.px(14) * 1.5, gap = s.px(8);
    const room = whole.h - 2 * title - gap;
    // Both plots the same height, over the same y-range, so that they share one scale.
    const y1: [number, number] = [-2.7, 2.7], y2 = y1;
    const top: Rect = { ...whole, y: whole.y + title, h: room / 2 };
    const bottom: Rect = { ...whole, y: top.y + top.h + gap + title, h: room - top.h };
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText("The two waves", whole.x + 4, top.y - title / 2, "#5f6368", titleFont, "left");
    s.haloText("Their sum", whole.x + 4, bottom.y - title / 2, SUM, titleFont, "left");
    s.ctx.textBaseline = "alphabetic";
    // Time (beats) or position (interference, standing) along the horizontal axis.
    const span = mode === "beats" ? 1 : 2;
    const w1 = new Plot2D(s, top, [-0.02 * span, span], y1);
    const w2 = new Plot2D(s, bottom, [-0.02 * span, span], y2);
    const name = mode === "beats" ? { text: "t", tex: "t" } : { text: "x", tex: "x" };
    w1.axes({ yStep: 1, names: [name, { text: "y", tex: "y" }] });
    w2.axes({ yStep: 1, names: [name, { text: "y", tex: "y" }] });
    const n = 600;
    const xs = Array.from({ length: n + 1 }, (_, i) => (span * i) / n);
    let f1: (x: number) => number, f2: (x: number) => number;
    if (mode === "beats") {
      f1 = t => Math.sin(2 * Math.PI * o.f1 * t);
      f2 = t => Math.sin(2 * Math.PI * o.f2 * t);
    } else if (mode === "interference") {
      const phi = (phaseDeg * Math.PI) / 180;
      f1 = x => Math.sin(2 * Math.PI * x);
      const a2 = p.amplitude === true ? o.a2 : 1;
      f2 = x => a2 * Math.sin(2 * Math.PI * x - phi);
    } else {
      // Wavelength 1, moving at 0.25 wavelengths per second, in opposite directions.
      const w = 2 * Math.PI * 0.25;
      f1 = x => Math.sin(2 * Math.PI * x - w * time);
      f2 = x => Math.sin(2 * Math.PI * x + w * time);
    }
    w1.clipped(() => {
      w1.path(xs.map(x => [x, f1(x)] as [number, number]), C1, 1.75);
      // Both solid, so the two waves have equal weight.
      w1.path(xs.map(x => [x, f2(x)] as [number, number]), C2, 1.75);
    });
    w2.clipped(() => {
      if (mode === "beats") {
        // The two waves stacked: the first wave filled from 0 to y₁, and the second filled from y₁ to y₁ + y₂, so the
        // second band ends at the sum. When the waves have the same sign the second band goes on away from 0 (they
        // add); when the signs differ it comes back over the first (they subtract).
        const band = (lo: (t: number) => number, hi: (t: number) => number, color: string) =>
          w2.polygon([...xs.map(t => [t, hi(t)] as [number, number]), ...[...xs].reverse().map(t => [t, lo(t)] as [number, number])], color);
        band(() => 0, f1, "rgba(178, 24, 43, 0.35)");
        band(f1, t => f1(t) + f2(t), "rgba(0, 114, 178, 0.35)");
        const env1 = (t: number) => 2 * Math.abs(Math.cos(Math.PI * (o.f1 - o.f2) * t));
        w2.path(xs.map(t => [t, env1(t)] as [number, number]), "#9aa0a6", 1.25, [4, 4]);
        w2.path(xs.map(t => [t, -env1(t)] as [number, number]), "#9aa0a6", 1.25, [4, 4]);
      }
      w2.path(xs.map(x => [x, f1(x) + f2(x)] as [number, number]), SUM, 2.25);
    });
    if (mode === "standing") for (let k = 0; k <= 2 * span; k++) w2.dot(k / 2, 0, 5, NODE);
    s.finish();
    // With the amplitude slider, the phases decide the kind of interference, whatever the amplitudes.
    const d = ((phaseDeg % 360) + 360) % 360;
    const constructive = p.amplitude === true ? d < 1e-9 : Math.abs(sumAmplitude((phaseDeg * Math.PI) / 180) - 2) < 1e-6;
    const destructive = p.amplitude === true ? Math.abs(d - 180) < 1e-9 : sumAmplitude((phaseDeg * Math.PI) / 180) < 1e-6;
    env.readout.innerHTML = mode !== "interference" ? "" : constructive ? "The phases agree, so the waves add up: constructive interference." : destructive ? (p.amplitude === true && Math.abs(o.a2 - 1) > 1e-9 ? "The phases are opposite, so the waves partly cancel: destructive interference." : "The phases are opposite, so the waves cancel: destructive interference.") : "";
  };
};
