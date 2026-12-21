// ╭───────────────────────────────────────────────────────────────╮
// │   A random sample from a normal distribution, as a strip of dots │
// ╰───────────────────────────────────────────────────────────────╯
// A random sample of a normally distributed quantity, drawn as dots along a number line (each dot shifted up or down at
// random, so that the dots don't cover one another): they crowd around the mean μ and thin out symmetrically on both
// sides. Sliders above the plot set μ and the standard deviation σ, which move and stretch the same sample; a button
// draws a new sample. A line marks μ, and a bracket marks μ − σ to μ + σ. No density curve, for a level whose text
// doesn't use one.
//
// Params (all optional):
//   mu, sigma:  μ and σ at the start (default 0 and 1).
//   n:          the sample's size (default 300).

import { OKABE_ITO } from "../common/scene3d";
import { addMathSlider, begin2D } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, addButton, controlsAbove, fixed } from "./widget";

const DOT = "rgba(0, 114, 178, 0.55)", MEAN = OKABE_ITO.vermillion, SPREAD = OKABE_ITO.bluishGreen;
const XR: [number, number] = [-8, 8];

/** n standard normal numbers (by the Box–Muller method), each with a jitter in [0, 1) for its height. */
export function standardSample(n: number, random: () => number = Math.random): { z: number; jitter: number }[] {
  const out: { z: number; jitter: number }[] = [];
  for (let i = 0; i < n; i++) {
    const u = 1 - random(), v = random();
    out.push({ z: Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v), jitter: random() });
  }
  return out;
}

export const normalSample: Widget = env => {
  const p = env.params;
  let mu = Number(p.mu ?? 0), sigma = Number(p.sigma ?? 1);
  const n = Number(p.n ?? 300);
  let sample = standardSample(n);
  controlsAbove(env);
  addMathSlider(env, v => `\\mu = ${fixed(v, 1).replace("−", "-")}`, { min: -3, max: 3, step: 0.1, value: mu }, v => { mu = v; env.redraw(); });
  addMathSlider(env, v => `\\sigma = ${fixed(v, 1)}`, { min: 0.3, max: 2, step: 0.1, value: sigma }, v => { sigma = v; env.redraw(); });
  addButton(env, "New sample", () => { sample = standardSample(n); env.redraw(); });

  return () => {
    const s = begin2D(env), rect = canvasRect(s, 4);
    const pl = new Plot2D(s, rect, XR, [-0.75, 1.4]);
    // A number line (no y-axis: the heights of the dots mean nothing), with ticks at the whole numbers.
    pl.segment([XR[0], 0], [XR[1], 0], AXIS_COLOR, 1.5);
    const font = `${s.px(12)}px system-ui, sans-serif`;
    for (let t = XR[0] + 1; t < XR[1]; t++) {
      pl.segment([t, -0.04], [t, 0.04], AXIS_COLOR, 1.25);
      const [tx, ty] = pl.px(t, 0);
      s.haloText(String(t).replace("-", "−"), tx, ty + s.px(16), AXIS_COLOR, font);
    }
    // The dots, in a band above the axis.
    for (const { z, jitter } of sample) {
      const x = mu + sigma * z;
      if (x > XR[0] && x < XR[1]) pl.dot(x, 0.15 + 0.9 * jitter, 3, DOT);
    }
    // μ: a line through the band.
    pl.segment([mu, -0.05], [mu, 1.2], MEAN, 2.5);
    pl.label({ text: "μ", tex: "\\mu" }, mu, 1.2, MEAN, [[...pl.px(mu, 1.2), 0, -1]], 4);
    // μ − σ to μ + σ: a bracket below the axis.
    const y = -0.45;
    pl.segment([mu - sigma, y], [mu + sigma, y], SPREAD, 2.5);
    for (const e of [mu - sigma, mu + sigma]) pl.segment([e, y - 0.08], [e, y + 0.08], SPREAD, 2.5);
    pl.label({ text: "σ", tex: "\\sigma" }, mu - sigma / 2, y, SPREAD, [[...pl.px(mu - sigma / 2, y), 0, 1]], 4);
    pl.label({ text: "σ", tex: "\\sigma" }, mu + sigma / 2, y, SPREAD, [[...pl.px(mu + sigma / 2, y), 0, 1]], 4);
    s.finish();
  };
};
