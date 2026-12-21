// ╭───────────────────────────────────────────────────────────────╮
// │   A discrete distribution: bars of P(X = k), one worked out    │
// ╰───────────────────────────────────────────────────────────────╯
// The probability mass function of a binomial, Bernoulli, geometric, or Poisson distribution, as a bar over each value
// k, with the bar of one value in color and its probability P(X = k) worked out from the formula in a box over the
// canvas. The reader sets the parameters with sliders beside the canvas, and chooses k by clicking (or dragging over)
// the bars, or with a slider. Optionally, a dashed line marks the mean, which the box also works out.
//
// Params:
//   dist:     binomial (default), bernoulli, geometric, or poisson.
//   n:        the number of trials of a binomial distribution (default 10; the slider goes up to 30).
//   p:        the probability of success (default 0.3).
//   lambda:   the mean λ of a Poisson distribution (default 2; the slider goes up to 10).
//   k:        the value whose probability is worked out (default 3, or 1 for a Bernoulli distribution).
//   mean:     true to mark the mean and work it out (default false).
//   fixed:    true for an example about one distribution: no sliders for its parameters (k can still be chosen).

import { OKABE_ITO, gridStep, tickLabel, ticks } from "../common/scene3d";
import { binomialCoefficient } from "./binomial_coefficient";
import { AXIS_COLOR, GRID_COLOR, Plot2D, canvasRect } from "./plot2d";
import { HoverTips, Widget, addSlider, fixed, mathLabel, showCalc, smallSciTex, steadyTex, texColor, texNumber, showReadout } from "./widget";

export type Dist = "binomial" | "bernoulli" | "geometric" | "poisson";
export interface DistParams { n: number; p: number; lambda: number }

const BAR_COLOR = OKABE_ITO.blue;
const CHOSEN_COLOR = OKABE_ITO.vermillion;
const MEAN_COLOR = OKABE_ITO.bluishGreen;

/** The name of the random variable in each distribution's definition (the geometric one counts trials, N). */
export const variableName = (dist: Dist) => (dist === "geometric" ? "N" : "X");

const factorial = (k: number) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return f; };

/** P(X = k). */
export function pmf(dist: Dist, o: DistParams, k: number): number {
  if (!Number.isInteger(k)) return 0;
  switch (dist) {
    case "binomial": return k < 0 || k > o.n ? 0 : Number(binomialCoefficient(o.n, k)) * o.p ** k * (1 - o.p) ** (o.n - k);
    case "bernoulli": return k === 1 ? o.p : k === 0 ? 1 - o.p : 0;
    case "geometric": return k < 1 ? 0 : (1 - o.p) ** (k - 1) * o.p;
    case "poisson": return k < 0 ? 0 : (o.lambda ** k * Math.exp(-o.lambda)) / factorial(k);
  }
}

export function meanOf(dist: Dist, o: DistParams): number {
  return dist === "binomial" ? o.n * o.p : dist === "bernoulli" ? o.p : dist === "geometric" ? 1 / o.p : o.lambda;
}

/**
 * The values drawn: all of them for a binomial or a Bernoulli distribution, and for the others, the values up to where
 * the probability left over is below 0.005 (at least up to 8, and at most up to 30).
 */
export function shownValues(dist: Dist, o: DistParams): [number, number] {
  if (dist === "binomial") return [0, o.n];
  if (dist === "bernoulli") return [0, 1];
  const first = dist === "geometric" ? 1 : 0;
  let total = 0, k = first;
  for (; k < 30; k++) {
    total += pmf(dist, o, k);
    if (total > 0.995 && k >= 8) break;
  }
  return [first, k];
}

/** A probability with 3 decimals, or in scientific notation when it would round to 0, in TeX. */
export const probTex = (v: number) => smallSciTex(v, 3) ?? texNumber(fixed(v, 3));
/** A parameter such as p = 0.3, with 2 decimals at most, and no zeros at the end. */
export const paramText = (v: number) => String(Number(v.toFixed(2)));

/**
 * The lines of TeX that work out P(X = k): the formula with k's value in it, then with the other numbers, and the
 * probability. Each k is written by `color` (in the color of k).
 */
export function pmfLines(dist: Dist, o: DistParams, k: number, color: (t: string) => string = t => t): string[] {
  const X = variableName(dist);
  const K = color(String(k));
  const P = `P(${X} = ${K})`;
  // The numbers keep their widths as the sliders move: p and 1 − p with 2 decimals, λ with 1 and room for 2 digits
  // before the point, and whole numbers (n, k, and exponents) with room for 2 digits, left-aligned (as exponents are).
  const p = fixed(o.p, 2), q = fixed(1 - o.p, 2), value = `\\approx ${probTex(pmf(dist, o, k))}`;
  const int = (t: string | number) => `{\\rlap{${t}}\\phantom{88}}`;
  if (dist === "bernoulli") return [k === 1 ? `${P} = p = ${p}` : `${P} = 1 - p = ${q}`];
  if (dist === "binomial") {
    return [
      `${P} = \\binom{n}{${int(K)}} p^{${int(K)}} (1 - p)^{n - ${K}}`,
      `= \\binom{${int(o.n)}}{${int(K)}} (${p})^{${int(K)}} (${q})^{${int(o.n - k)}} ${value}`,
    ];
  }
  if (dist === "geometric") return [`${P} = (1 - p)^{${K} - 1} p`, `= (${q})^{${int(k - 1)}} (${p}) ${value}`];
  const lambda = steadyTex(fixed(o.lambda, 1), "10.0");
  return [`${P} = \\frac{\\lambda^{${K}} e^{-\\lambda}}{${K}!}`, `= \\frac{${lambda}^{${int(K)}} e^{-${lambda}}}{${K}!} ${value}`];
}

/** The line of TeX that works out the mean. */
export function meanLine(dist: Dist, o: DistParams): string {
  // p with 2 decimals and n with room for 2 digits, so that the line keeps its width as the sliders move.
  const X = variableName(dist), p = fixed(o.p, 2);
  const value = paramText(meanOf(dist, o));
  if (dist === "binomial") return `\\mathbb{E}[${X}] = n p = ${steadyTex(String(o.n), "30")}(${p}) = ${value}`;
  if (dist === "bernoulli") return `\\mathbb{E}[${X}] = p = ${p}`;
  if (dist === "geometric") return `\\mathbb{E}[${X}] = \\frac{1}{p} = \\frac{1}{${p}} ${Number.isInteger(meanOf(dist, o) * 100) ? "=" : "\\approx"} ${fixed(meanOf(dist, o), 2).replace(/\.?0+$/, "")}`;
  return `\\mathbb{E}[${X}] = \\lambda = ${paramText(o.lambda)}`;
}

// The ranges of the sliders.
const N_RANGE = { min: 1, max: 30, step: 1 };
const P_RANGE = { min: 0.05, max: 0.95, step: 0.05 };

/**
 * The fixed top of the y-axis for a binomial or Bernoulli distribution: the largest probability that the sliders can
 * give, so the axis doesn't rescale as the parameters change and the reader can see the probabilities shift. Null for
 * the other distributions, whose axes fit the bars.
 */
export function fixedYTop(dist: Dist): number | null {
  if (dist !== "binomial" && dist !== "bernoulli") return null;
  let top = 0;
  const ns = dist === "bernoulli" ? [1] : Array.from({ length: N_RANGE.max - N_RANGE.min + 1 }, (_, i) => N_RANGE.min + i);
  for (let p = P_RANGE.min; p <= P_RANGE.max + 1e-9; p += P_RANGE.step)
    for (const n of ns)
      for (let k = 0; k <= n; k++) top = Math.max(top, pmf(dist, { n, p, lambda: 1 }, k));
  return top;
}

export const discreteDistribution: Widget = env => {
  const params = env.params;
  const dist: Dist = (["binomial", "bernoulli", "geometric", "poisson"] as const).find(d => d === params.dist) ?? "binomial";
  const o: DistParams = { n: Number(params.n ?? 10), p: Number(params.p ?? 0.3), lambda: Number(params.lambda ?? 2) };
  let k = Number(params.k ?? (dist === "bernoulli" ? 1 : 3));
  const X = variableName(dist);
  const tips = new HoverTips(env, 14);
  // Square, unless the page sets the shape: the box of calculations takes the top of the canvas.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";

  // A slider whose label shows its value, such as "p = 0.30".
  const slider = (name: string, range: { min: number; max: number; step: number }, get: () => number, set: (v: number) => void, digits = 0) => {
    const input = addSlider(env, "", { ...range, value: get() }, v => { set(v); label(); });
    const span = input.previousElementSibling as HTMLElement;
    // Rewritten only when the value changes: dictionary_figures.ts typesets a new label on the next frame.
    let shown = "";
    const label = () => {
      const text = `${name} = ${digits ? fixed(get(), digits) : get()}`;
      if (text === shown) return;
      shown = text;
      span.innerHTML = mathLabel(text);
      env.redraw();
    };
    label();
    return { input, label };
  };
  // An example about one distribution (fixed: true) shows it, without sliders that change its parameters.
  if (params.fixed !== true) {
    if (dist === "binomial") slider("n", N_RANGE, () => o.n, v => { o.n = v; });
    if (dist === "poisson") slider("\\lambda", { min: 0.1, max: 10, step: 0.1 }, () => o.lambda, v => { o.lambda = v; }, 1);
    else slider("p", P_RANGE, () => o.p, v => { o.p = v; }, 2);
  }
  const kSlider = slider("k", { min: 0, max: 30, step: 1 }, () => k, v => { k = v; });

  // Clicking or dragging over the bars chooses k.
  let plot: Plot2D | null = null;
  const choose = (e: PointerEvent) => {
    if (!plot || (e.type === "pointermove" && e.buttons === 0)) return;
    const r = env.canvas.getBoundingClientRect();
    const [x] = plot.fromPx(e.clientX - r.left, e.clientY - r.top);
    const [lo, hi] = shownValues(dist, o);
    const next = Math.min(hi, Math.max(lo, Math.round(x)));
    if (next !== k) { k = next; kSlider.input.value = String(k); kSlider.label(); env.redraw(); }
  };
  env.canvas.addEventListener("pointerdown", choose);
  env.canvas.addEventListener("pointermove", choose);
  env.canvas.style.cursor = "pointer";

  return () => {
    const s = env.scene;
    const [lo, hi] = shownValues(dist, o);
    k = Math.min(hi, Math.max(lo, k));
    kSlider.input.min = String(lo);
    kSlider.input.max = String(hi);
    kSlider.input.value = String(k);
    kSlider.label();
    const color = (t: string) => texColor(CHOSEN_COLOR, t);
    showCalc(env, [...pmfLines(dist, o, k, color).map(l => `\\displaystyle ${l}`), ...(params.mean === true ? [`\\displaystyle ${meanLine(dist, o)}`] : [])], "top-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const values = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const top = Math.max(...values.map(v => pmf(dist, o, v)));
    // The y-axis is left of the bars (not through the bar of k = 0), with its tick labels in a margin on its left.
    const rect = canvasRect(s, 4, env.calc);
    const tickFont = `${s.px(12)}px system-ui, sans-serif`;
    // The axis fits the bars when the parameters can't change.
    const fixedTop = params.fixed === true ? null : fixedYTop(dist);
    const yStep = gridStep((fixedTop ?? top) / 2);
    const yTicks = fixedTop === null ? ticks(0, top * 1.1, yStep) : ticks(0, 1.1 * fixedTop, yStep);
    // The top of the y-axis, with room above the tallest bar (or the fixed top) for the axis's name.
    const yEnd = fixedTop === null ? 1.2 * top : 1.2 * fixedTop;
    s.ctx.font = s.font(tickFont);
    const margin = Math.max(...yTicks.map(t => s.ctx.measureText(tickLabel(t, yStep)).width)) + 10;
    // Room below the axis for the values of k, and below them for the label "k = 3".
    const below = s.px(12) * 1.6 + s.px(15) * 1.9;
    // Room above the tallest bar for the y-axis's name, beside the axis.
    plot = new Plot2D(s, { x: rect.x + margin, y: rect.y + 4, w: rect.w - margin - s.px(18), h: rect.h - below - 4 }, [lo - 0.7, hi + 0.7], [0, yEnd]);
    const [x0] = plot.xRange;
    for (const t of yTicks) {
      plot.segment([x0, t], [plot.xRange[1], t], GRID_COLOR, 1);
      const [px, py] = plot.px(x0, t);
      s.ctx.textBaseline = "middle";
      s.haloText(tickLabel(t, yStep), px - 6, py, AXIS_COLOR, tickFont, "right");
    }
    const kStep = hi - lo > 20 ? 5 : hi - lo > 10 ? 2 : 1;
    for (const v of values) {
      if (v % kStep !== 0) continue;
      const [px, py] = plot.px(v, 0);
      s.ctx.textBaseline = "top";
      s.haloText(String(v), px, py + 4, AXIS_COLOR, tickFont);
    }
    s.ctx.textBaseline = "alphabetic";
    plot.segment([x0, 0], [plot.xRange[1], 0], AXIS_COLOR, 1.5);
    plot.segment([x0, 0], [x0, yEnd], AXIS_COLOR, 1.5);
    // The axes' names: k after the last value, and P(X = k) above the y-axis.
    // "k = 3" centered below the values of k, with the value in the color of its bar and room after it for the widest k, so "k =" holds still.
    const [cx, cy] = plot.px((plot.xRange[0] + plot.xRange[1]) / 2, 0), [nx, ny] = plot.px(x0, yEnd);
    s.labelAway({ text: `k = ${k}`, tex: `k = ${texColor(CHOSEN_COLOR, `\\rlap{${k}}\\phantom{${hi}}`)}` }, [[cx, cy + s.px(12) * 1.6, 0, 1]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    s.labelAway({ text: `P(${X} = k)`, tex: `P(${X} = k)` }, [[nx, ny, 1, 0.35]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    tips.clear();
    const half = 0.35;
    for (const v of values) {
      const y = pmf(dist, o, v);
      plot.polygon([[v - half, 0], [v + half, 0], [v + half, y], [v - half, y]], v === k ? CHOSEN_COLOR : BAR_COLOR);
      const [tx, ty] = plot.px(v, y);
      tips.add(tx, ty, `<i>P</i>(<i>${X}</i> = ${v}) ≈ ${fixed(y, 3)}`);
    }
    if (params.mean === true) {
      const m = meanOf(dist, o);
      const mTop = 0.9 * yEnd;
      plot.segment([m, 0], [m, mTop], MEAN_COLOR, 2, [6, 4]);
      const [mx, my] = plot.px(m, mTop);
      plot.label({ text: `E[${X}]`, tex: `\\mathbb{E}[${X}]` }, m, mTop, MEAN_COLOR, [[mx, my, 1, 0.4], [mx, my, -1, 0.4]]);
    }
    s.finish();
    tips.update();
    showReadout(env, "");
  };
};
