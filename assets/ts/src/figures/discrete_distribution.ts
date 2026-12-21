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
//   summary:  true for a sentence that says what the chosen bar means, such as "The probability that the event
//             happens twice in one unit of time is P(X = 2) ≈ 27%." (default false).

import { OKABE_ITO, gridStep, tickLabel, ticks } from "../common/scene3d";
import { binomialCoefficient } from "./binomial_coefficient";
import { AXIS_COLOR, GRID_COLOR, Plot2D, canvasRect } from "./plot2d";
import { HoverTips, Widget, addSlider, controlsAbove, fixed, mathLabel, smallSciTex, steadyTex, texColor, texHTML, texNumber, showReadout } from "./widget";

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

/** The last value needed for the probability left over to be below 0.005 (at least 8, and at most 30). */
function lastValue(dist: Dist, o: DistParams): number {
  const first = dist === "geometric" ? 1 : 0;
  let total = 0, k = first;
  for (; k < 30; k++) {
    total += pmf(dist, o, k);
    if (total > 0.995 && k >= 8) break;
  }
  return k;
}

/** The largest last value over the parameters the sliders give, for a geometric or Poisson distribution. */
const largestLastValue = (() => {
  const cache = new Map<Dist, number>();
  return (dist: Dist): number => {
    let hi = cache.get(dist);
    if (hi === undefined) {
      hi = 0;
      if (dist === "geometric") {
        for (let p = P_RANGE.min; p <= P_RANGE.max + 1e-9; p += P_RANGE.step) hi = Math.max(hi, lastValue(dist, { n: 0, p, lambda: 1 }));
      } else {
        for (let lambda = POISSON_LAMBDA_RANGE.min; lambda <= POISSON_LAMBDA_RANGE.max + 1e-9; lambda += POISSON_LAMBDA_RANGE.step) hi = Math.max(hi, lastValue(dist, { n: 0, p: 0, lambda }));
      }
      cache.set(dist, hi);
    }
    return hi;
  };
})();

/**
 * The values drawn: all of them for a binomial or a Bernoulli distribution. For the others, the same values for every
 * parameter the sliders give (so the number of bars doesn't change), up to the largest last value over those parameters.
 */
export function shownValues(dist: Dist, o: DistParams): [number, number] {
  if (dist === "binomial") return [0, o.n];
  if (dist === "bernoulli") return [0, 1];
  return [dist === "geometric" ? 1 : 0, largestLastValue(dist)];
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
const POISSON_LAMBDA_RANGE = { min: 0.1, max: 10, step: 0.1 };

/**
 * The top of the y-axis for a binomial or Bernoulli distribution with n trials: the largest probability over all the
 * values of p that the sliders give, so that the axis changes only when n does. Null for the other distributions, whose
 * axes fit the bars.
 */
export function fixedYTop(dist: Dist, n: number): number | null {
  if (dist !== "binomial" && dist !== "bernoulli") return null;
  let top = 0;
  for (let p = P_RANGE.min; p <= P_RANGE.max + 1e-9; p += P_RANGE.step)
    for (let k = 0; k <= (dist === "bernoulli" ? 1 : n); k++) top = Math.max(top, pmf(dist, { n, p, lambda: 1 }, k));
  return top;
}

/** A probability as a percentage: whole percents from 10%, one decimal from 0.1%, and "less than 0.1%" below that. */
export function percent(v: number): string {
  const pct = 100 * v;
  if (pct === 0) return "0%";
  if (pct < 0.1) return "less than 0.1%";
  return `${pct >= 10 ? pct.toFixed(0) : pct.toFixed(1)}%`;
}

/** How many times, in words: "once," "twice," or "3 times." */
const times = (k: number) => (k === 1 ? "once" : k === 2 ? "twice" : `${k} times`);

/** The sentence (HTML) that says what the probability of the chosen value k means for the distribution. */
export function summarySentence(dist: Dist, o: DistParams, k: number): string {
  const v = pmf(dist, o, k), X = variableName(dist);
  const pct = percent(v);
  const value = `<i>P</i>(<i>${X}</i> = ${k}) ${pct.startsWith("less") ? "&lt; 0.1%" : `${v === 0 ? "=" : "≈"} ${pct}`}`;
  switch (dist) {
    case "poisson":
      return `The probability that the event ${k === 0 ? "does not happen" : `happens ${times(k)}`} in one unit of time is ${value}.`;
    case "binomial":
      return `The probability of exactly ${k} success${k === 1 ? "" : "es"} in ${o.n} trials is ${value}.`;
    case "bernoulli":
      return `The probability of ${k === 1 ? "success" : "failure"} is ${value}.`;
    case "geometric":
      return `The probability that the first success is on trial ${k} is ${value}.`;
  }
}

export const discreteDistribution: Widget = env => {
  const params = env.params;
  const dist: Dist = (["binomial", "bernoulli", "geometric", "poisson"] as const).find(d => d === params.dist) ?? "binomial";
  const o: DistParams = { n: Number(params.n ?? 10), p: Number(params.p ?? 0.3), lambda: Number(params.lambda ?? 2) };
  let k = Number(params.k ?? (dist === "bernoulli" ? 1 : 3));
  const X = variableName(dist);
  const tips = new HoverTips(env, 14);
  controlsAbove(env);
  // The calculations, in a row below the canvas.
  const calc = document.createElement("div");
  calc.className = "dict-figure__below";
  calc.hidden = true;
  env.canvas.parentElement!.append(calc);
  let calcShown = "";
  const showBelow = (lines: string[]) => {
    // Displayed (\displaystyle) by default, so that fractions and sums are full size.
    const html = lines.map(l => `<span>${texHTML(env, `\\displaystyle ${l}`)}</span>`).join("");
    calc.hidden = lines.length === 0;
    if (html !== calcShown) { calcShown = html; calc.innerHTML = html; }
  };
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
    if (dist === "poisson") slider("\\lambda", POISSON_LAMBDA_RANGE, () => o.lambda, v => { o.lambda = v; }, 1);
    else slider("p", P_RANGE, () => o.p, v => { o.p = v; }, 2);
  }
  // Clicking or dragging over the bars chooses k.
  let plot: Plot2D | null = null;
  const choose = (e: PointerEvent) => {
    if (!plot || (e.type === "pointermove" && e.buttons === 0)) return;
    const r = env.canvas.getBoundingClientRect();
    const [x] = plot.fromPx(e.clientX - r.left, e.clientY - r.top);
    const [lo, hi] = shownValues(dist, o);
    const next = Math.min(hi, Math.max(lo, Math.round(x)));
    if (next !== k) { k = next; env.redraw(); }
  };
  env.canvas.addEventListener("pointerdown", choose);
  env.canvas.addEventListener("pointermove", choose);
  env.canvas.style.cursor = "pointer";

  return () => {
    const s = env.scene;
    const [lo, hi] = shownValues(dist, o);
    k = Math.min(hi, Math.max(lo, k));
    const color = (t: string) => texColor(CHOSEN_COLOR, t);
    showBelow([...pmfLines(dist, o, k, color), ...(params.mean === true ? [meanLine(dist, o)] : [])]);

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const values = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const top = Math.max(...values.map(v => pmf(dist, o, v)));
    // The y-axis is left of the bars (not through the bar of k = 0), with its tick labels in a margin on its left.
    const rect = canvasRect(s, 4, env.calc);
    const tickFont = `${s.px(12)}px system-ui, sans-serif`;
    // The axis fits the tallest bar that the sliders can give for the current n (constant as p changes), with a little room above it.
    const scaleTop = (params.fixed === true ? null : fixedYTop(dist, o.n)) ?? top;
    const yStep = gridStep(scaleTop / 2);
    const yTicks = ticks(0, scaleTop * 1.1, yStep);
    const yEnd = 1.1 * scaleTop;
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
    // The probability of the chosen value, above its bar.
    const yk = pmf(dist, o, k), [kx, ky] = plot.px(k, yk);
    plot.label({ text: `P(${X} = ${k}) = ${fixed(yk, 3)}`, tex: `P(${X} = ${k}) = ${probTex(yk)}` }, k, yk, CHOSEN_COLOR, [[kx, ky, 0, -1]]);
    if (params.mean === true) {
      const m = meanOf(dist, o);
      const mTop = 0.9 * yEnd;
      plot.segment([m, 0], [m, mTop], MEAN_COLOR, 2, [6, 4]);
      const [mx, my] = plot.px(m, mTop);
      plot.label({ text: `E[${X}]`, tex: `\\mathbb{E}[${X}]` }, m, mTop, MEAN_COLOR, [[mx, my, 1, 0.4], [mx, my, -1, 0.4]]);
    }
    s.finish();
    tips.update();
    showReadout(env, params.summary === true ? summarySentence(dist, o, k) : "");
  };
};
