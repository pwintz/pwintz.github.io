// ╭───────────────────────────────────────────────────────────────╮
// │   A random sample: from a population, or from a distribution    │
// ╰───────────────────────────────────────────────────────────────╯
// Two views, chosen by `view`:
//
//   population:    a population of 300 members as dots, scattered over a field. The members of a random sample are
//                  filled in blue and larger; the rest are gray. A slider above the field sets the sample's size n, and
//                  a button draws a new sample. The sample is the first n members of a random order of the population,
//                  so that a larger n adds members to the sample and a smaller n drops the last ones. A box below the
//                  field gives the chance that each member is chosen, n out of 300. Buttons above choose where the
//                  sample comes from: the whole population (a random sample), or only the 100 members in the top-left
//                  corner (outlined, dashed), which gives the members there the chance n out of 100 and the rest no
//                  chance, so that the sample is not a random sample of the population.
//   distribution:  the density of a distribution μ (normal, uniform, or exponential, chosen with buttons), and a
//                  random sample X₁, …, Xₙ from μ: the values as dots along the axis, and their histogram, scaled like
//                  a density, behind the curve. A slider sets n, and a button draws a new sample. Each Xᵢ is μ's
//                  quantile at a uniform random number uᵢ, so that changing μ moves the same sample. A box below the
//                  plot gives the first values.
//
// Params (all optional):
//   view:  population (default) or distribution.
//   n:     the sample's size at the start (default 20).
//   from:  (population) where the sample comes from at the start: whole (default) or corner.

import { OKABE_ITO } from "../common/scene3d";
import { begin2D } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, addButton, addChoices, addControlGroup, addSlider, controlsAbove, fixed, mathLabel, showCalc, showKey, steadyTex, texHTML } from "./widget";

/** A random number generator that gives the same numbers in [0, 1) for the same seed (mulberry32). */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The numbers 0, …, count − 1 in a random order (the Fisher–Yates shuffle). */
export function randomOrder(count: number, random: () => number = Math.random): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * The places of the population's members in the unit square: a grid of `cols` × `rows` cells, each member at a random
 * place in the middle of its cell, so that the members look scattered but never cover one another.
 */
export function populationPlaces(cols: number, rows: number, random: () => number): [number, number][] {
  const out: [number, number][] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) out.push([(i + 0.2 + 0.6 * random()) / cols, (j + 0.2 + 0.6 * random()) / rows]);
  }
  return out;
}

/** The standard normal quantile Φ⁻¹(u), for 0 < u < 1 (Acklam's rational approximation, accurate to about 1e−9). */
export function normalQuantile(u: number): number {
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const low = 0.02425;
  if (u < low) {
    const q = Math.sqrt(-2 * Math.log(u));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (u > 1 - low) return -normalQuantile(1 - u);
  const q = u - 0.5, r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

export type DistributionId = "normal" | "uniform" | "exponential";
export interface Distribution {
  /** The name on its button, as TeX. */
  tex: string;
  density: (x: number) => number;
  quantile: (u: number) => number;
  /** The plot's range of x, the histogram's bin width, and the top of the plot's range of y. */
  x: [number, number];
  bin: number;
  yMax: number;
}
export const DISTRIBUTIONS: Record<DistributionId, Distribution> = {
  normal: {
    tex: "\\text{normal } N(0, 1)", density: x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), quantile: normalQuantile,
    x: [-4, 4], bin: 0.5, yMax: 0.62,
  },
  uniform: {
    tex: "\\text{uniform on } [0, 1]", density: x => (x >= 0 && x <= 1 ? 1 : 0), quantile: u => u,
    x: [-0.5, 1.5], bin: 0.125, yMax: 1.55,
  },
  exponential: {
    tex: "\\text{exponential with rate } 1", density: x => (x >= 0 ? Math.exp(-x) : 0), quantile: u => -Math.log(1 - u),
    x: [-0.5, 5.5], bin: 0.5, yMax: 1.55,
  },
};

/**
 * The indices of the members in the top-left corner of a population placed by `populationPlaces(cols, rows, …)`: the
 * first `cornerCols` columns of the first `cornerRows` rows.
 */
export function cornerMembers(cols: number, cornerCols: number, cornerRows: number): number[] {
  const out: number[] = [];
  for (let j = 0; j < cornerRows; j++) for (let i = 0; i < cornerCols; i++) out.push(j * cols + i);
  return out;
}

/** The heights of a histogram of `values` with bins of width `bin` starting at `from`, scaled like a density (total area 1). */
export function densityHistogram(values: number[], from: number, bin: number, bins: number): number[] {
  const heights = new Array<number>(bins).fill(0);
  for (const v of values) {
    const i = Math.floor((v - from) / bin);
    if (i >= 0 && i < bins) heights[i] += 1;
  }
  return heights.map(h => (values.length ? h / (values.length * bin) : 0));
}

const COUNT_COLS = 20, COUNT_ROWS = 15, POPULATION = COUNT_COLS * COUNT_ROWS;
const CORNER_COLS = 10, CORNER_ROWS = 10, CORNER = cornerMembers(COUNT_COLS, CORNER_COLS, CORNER_ROWS);
const CORNER_LINE = "rgba(60, 64, 67, 0.6)";
const CHOSEN = OKABE_ITO.blue, OTHER = "rgba(95, 99, 104, 0.4)";
const SAMPLE = OKABE_ITO.vermillion, BARS = "rgba(213, 94, 0, 0.18)", BAR_EDGE = "rgba(213, 94, 0, 0.55)", DENSITY = OKABE_ITO.blue;
const MAX_N = { population: 100, distribution: 200 };

export const randomSample: Widget = env => {
  const p = env.params;
  const view = p.view === "distribution" ? "distribution" : "population";
  let n = Math.max(1, Math.min(MAX_N[view], Math.round(Number(p.n ?? 20))));
  let dist: DistributionId = "normal";
  // The population's places stay the same on every visit; the samples are new each time.
  const places = populationPlaces(COUNT_COLS, COUNT_ROWS, seededRandom(20261225));
  let order = randomOrder(POPULATION), cornerOrder = randomOrder(CORNER.length);
  let source: "whole" | "corner" = p.from === "corner" ? "corner" : "whole";
  let uniforms = Array.from({ length: MAX_N.distribution }, () => Math.random());
  const jitter = Array.from({ length: MAX_N.distribution }, () => Math.random());
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";

  // The settings go above the drawing: the distribution (for that view), then the sample's size and a new sample.
  controlsAbove(env);
  if (view === "distribution") {
    const g = addControlGroup(env, `Distribution ${mathLabel("\\mu")}`);
    const row = addChoices(env, "", (Object.keys(DISTRIBUTIONS) as DistributionId[]).map(id => [id, mathLabel(DISTRIBUTIONS[id].tex)] as [DistributionId, string]), dist, v => { dist = v; });
    row.classList.add("dict-figure__choices--full-size");
    row.querySelector(".dict-figure__choices-label")?.remove();
    g.append(row);
  }
  if (view === "population") {
    const g = addControlGroup(env, "Sample chosen from");
    const row = addChoices(env, "", [["whole", "the whole population"], ["corner", "one corner only"]], source, v => { source = v as typeof source; });
    row.classList.add("dict-figure__choices--full-size");
    row.querySelector(".dict-figure__choices-label")?.remove();
    g.append(row);
  }
  const sampleGroup = addControlGroup(env, "Sample");
  const slider = addSlider(env, "", { min: 1, max: MAX_N[view], step: 1, value: n }, v => { n = v; label(); });
  const sliderLabel = slider.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const tex = `\\text{Sample size } n = ${n}`;
    if (tex !== shown) { shown = tex; sliderLabel.innerHTML = mathLabel(tex); }
  };
  label();
  sampleGroup.append(slider.parentElement!);
  const button = addButton(env, "New sample", () => {
    order = randomOrder(POPULATION);
    cornerOrder = randomOrder(CORNER.length);
    uniforms = uniforms.map(() => Math.random());
    env.redraw();
  });
  sampleGroup.append(button);
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = begin2D(env);
    if (view === "population") {
      const corner = source === "corner";
      const pool = corner ? CORNER.length : POPULATION, chance = n / pool;
      showCalc(env, [corner
        ? `\\displaystyle \\text{chance of being chosen} = \\frac{${n}}{${pool}} = ${fixed(100 * chance, 0)}\\% \\text{ in the corner, } 0 \\text{ outside it}`
        : `\\displaystyle \\text{chance that each member is chosen} = \\frac{${n}}{${pool}} \\approx ${fixed(100 * chance, 1)}\\%`,
      ], "bottom-left");
      showKey(env, [
        { symbol: "●", color: CHOSEN, label: "in the sample" },
        { symbol: "●", color: "#9aa0a6", label: "not in the sample" },
      ], "top-right");
      const rect = canvasRect(s, 4, env.calc, env.key);
      const chosen = new Set(corner ? cornerOrder.slice(0, n).map(k => CORNER[k]) : order.slice(0, n));
      const at = (i: number): [number, number] => [rect.x + places[i][0] * rect.w, rect.y + places[i][1] * rect.h];
      const r = Math.max(2.5, Math.min(rect.w / COUNT_COLS, rect.h / COUNT_ROWS) * 0.16);
      const ctx = s.ctx;
      // The corner that a sample from one corner only comes from: its cells, outlined (dashed).
      if (corner) {
        ctx.save();
        ctx.strokeStyle = CORNER_LINE;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(rect.x + 1, rect.y + 1, (rect.w * CORNER_COLS) / COUNT_COLS - 1, (rect.h * CORNER_ROWS) / COUNT_ROWS - 1);
        ctx.restore();
      }
      for (let i = 0; i < POPULATION; i++) {
        if (chosen.has(i)) continue;
        const [x, y] = at(i);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fillStyle = OTHER;
        ctx.fill();
      }
      for (const i of chosen) {
        const [x, y] = at(i);
        ctx.beginPath();
        ctx.arc(x, y, r * 1.6, 0, 2 * Math.PI);
        ctx.fillStyle = CHOSEN;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      s.finish();
      return;
    }

    // ── A sample from a distribution ──
    const d = DISTRIBUTIONS[dist];
    const values = uniforms.slice(0, n).map(u => d.quantile(Math.min(1 - 1e-12, Math.max(1e-12, u))));
    const shownValues = values.slice(0, 3).map((v, i) => `X_{${i + 1}} = ${steadyTex(fixed(v, 2).replace("−", "-"), "-0.00")}`);
    showCalc(env, [`${shownValues.join(", \\; ")}${n > 3 ? ", \\; \\dots" : ""}`], "bottom-left");
    showKey(env, [
      { line: "solid", color: DENSITY, label: `density of ${T("\\mu")}` },
      { symbol: "▮", color: BAR_EDGE, label: `histogram of ${T("X_1, \\dots, X_n")}` },
      { symbol: "●", color: SAMPLE, label: `values of ${T("X_1, \\dots, X_n")}` },
    ], "top-right");
    const whole = canvasRect(s, 4, env.calc, env.key);
    // Room below the plot for the labels of the ticks; the values' dots go in a band between the axis and the labels.
    const axisRoom = s.px(12) * 1.8, bottom = -0.2 * d.yMax;
    const pl = new Plot2D(s, { ...whole, h: whole.h - axisRoom }, d.x, [bottom, d.yMax]);
    // The histogram, scaled like a density.
    const bins = Math.ceil((d.x[1] - d.x[0]) / d.bin);
    const from = d.x[0];
    densityHistogram(values, from, d.bin, bins).forEach((h, i) => {
      if (h <= 0) return;
      const a = from + i * d.bin, b = a + d.bin, top = Math.min(h, d.yMax);
      pl.polygon([[a, 0], [b, 0], [b, top], [a, top]], BARS, BAR_EDGE, 1);
    });
    // The axis, with ticks at the whole numbers, labeled below the band of dots.
    pl.segment([d.x[0], 0], [d.x[1], 0], AXIS_COLOR, 1.5);
    const font = `${s.px(12)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "top";
    // (None at the ends of the axis, where the labels would stick out of the plot.)
    for (let t = Math.ceil(d.x[0] + 0.1); t <= Math.floor(d.x[1] - 0.1); t++) {
      const [tx, ty] = pl.px(t, bottom);
      pl.segment([t, 0], [t, -0.03 * d.yMax], AXIS_COLOR, 1.25);
      s.haloText(String(t).replace("-", "−"), tx, ty + s.px(3), AXIS_COLOR, font);
    }
    s.ctx.textBaseline = "alphabetic";
    // The density, with its jumps drawn as vertical segments.
    const steps = 600, curve: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const x = d.x[0] + ((d.x[1] - d.x[0]) * i) / steps;
      const y = d.density(x);
      const prev = curve[curve.length - 1];
      if (prev && Math.abs(prev[1] - y) > 0.2 * d.yMax) curve.push([x, prev[1]]);
      curve.push([x, y]);
    }
    pl.clipped(() => pl.path(curve, DENSITY, 2.5));
    // The values, as dots in a band below the axis (each at a random height, so that they don't cover one another).
    values.forEach((v, i) => pl.dot(v, -0.05 * d.yMax - 0.12 * d.yMax * jitter[i], 3, SAMPLE));
    s.finish();
  };
};
