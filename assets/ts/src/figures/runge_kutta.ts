// ╭───────────────────────────────────────────────────────────────╮
// │     Runge–Kutta methods for x′ = x cos t, x(0) = 1              │
// ╰───────────────────────────────────────────────────────────────╯
// Explicit Runge–Kutta methods (the forward Euler method, the midpoint method, Heun's method, and the classical method
// RK4) applied to the equation x′ = f(t, x) = x cos t with x(0) = 1, whose solution is x(t) = e^{sin t}. A slider sets
// the step size h.
//
// Params:
//   view:    step (default) for one step from (0, 1): over a faint slope field, the solution, the trial points of the
//            method with the slope k_i computed at each one (a short segment in the color of k_i), the dashed lines that
//            lead to each trial point (in the color of the slope that they follow), and the step itself, along the
//            weighted average of the slopes. The box works out each k_i, the new value x_1, the exact value x(h), and the
//            error. Buttons choose the method (from `methods`).
//            Or values for the values x_0, x_1, … of each method in `methods` at the times 0, h, 2h, … up to t_max,
//            with the solution; the box gives the largest error of each method.
//            Or error for the error |x_N − x(2)| at t = 2 against the step size h = 2/N, on logarithmic axes, for each
//            method in `methods`: lines of slope 1, 2, and 4, the orders of the methods. The box gives each error at the
//            chosen h and the factor by which halving h divides it (about 2^p for a method of order p).
//   method:  With `view: step`, the method at the start: euler, midpoint, heun, or rk4 (default).
//   methods: The methods to show or to choose from (default [euler, midpoint, rk4]).
//   h:       The step size at the start (default 0.5 for step and values, 0.1 for error).
//   t_max:   With `view: values`, the end of the time axis (default 2π).

import { OKABE_ITO } from "../common/scene3d";
import { AXIS_COLOR, GRID_COLOR, Plot2D, Rect, canvasRect } from "./plot2d";
import { Widget, addChoices, addSlider, fixed, mathLabel, showCalc, showKey, steadyTex, texColor, texHTML } from "./widget";

export type MethodId = "euler" | "midpoint" | "heun" | "rk4";
export const METHOD_IDS: MethodId[] = ["euler", "midpoint", "heun", "rk4"];

/** The coefficients of an explicit method: a (below the diagonal, row i has i entries), b, and c (the Butcher tableau). */
export interface Tableau { a: number[][]; b: number[]; c: number[] }

export const TABLEAUS: Record<MethodId, Tableau> = {
  euler: { a: [[]], b: [1], c: [0] },
  midpoint: { a: [[], [1 / 2]], b: [0, 1], c: [0, 1 / 2] },
  heun: { a: [[], [1]], b: [1 / 2, 1 / 2], c: [0, 1] },
  rk4: { a: [[], [1 / 2], [0, 1 / 2], [0, 0, 1]], b: [1 / 6, 1 / 3, 1 / 3, 1 / 6], c: [0, 1 / 2, 1 / 2, 1] },
};
export const ORDER: Record<MethodId, number> = { euler: 1, midpoint: 2, heun: 2, rk4: 4 };
const NAME: Record<MethodId, string> = { euler: "Forward Euler", midpoint: "Midpoint", heun: "Heun", rk4: "Classical RK4" };
// Blue for the forward Euler method, as on its own page; then the next colors of the color style guide.
const COLOR: Record<MethodId, string> = { euler: OKABE_ITO.blue, midpoint: OKABE_ITO.vermillion, rk4: OKABE_ITO.bluishGreen, heun: OKABE_ITO.orange };
// A marker shape for each method, so that the methods can be told apart without color.
type Shape = "dot" | "ring" | "square" | "diamond";
const SHAPE: Record<MethodId, Shape> = { euler: "dot", midpoint: "ring", rk4: "square", heun: "diamond" };
const SYMBOL: Record<Shape, string> = { dot: "●", ring: "○", square: "■", diamond: "◆" };
// The slopes k₁, …, k₄ of one step, in the order of the color style guide.
const STAGE_COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen, OKABE_ITO.orange];
const EXACT_COLOR = "#5f6368";
const INK = "#202124";

/** The equation x′ = f(t, x) = x cos t, and its solution e^{sin t} with x(0) = 1. */
export const f = (t: number, x: number) => x * Math.cos(t);
export const exact = (t: number) => Math.exp(Math.sin(t));

/** One step of the method from (t, x) with step h: the trial values y_i, the slopes k_i = f(t + c_i h, y_i), and the new value. */
export function rkStep(tab: Tableau, g: (t: number, x: number) => number, t: number, x: number, h: number): { y: number[]; k: number[]; next: number } {
  const y: number[] = [], k: number[] = [];
  tab.b.forEach((_, i) => {
    y.push(x + h * tab.a[i].reduce((sum, a, j) => sum + a * k[j], 0));
    k.push(g(t + tab.c[i] * h, y[i]));
  });
  return { y, k, next: x + h * tab.b.reduce((sum, b, i) => sum + b * k[i], 0) };
}

/** The values x₀ = 1, x₁, …, x_N of the method for x′ = x cos t, at the times 0, h, …, N h, for N steps. */
export function rkValues(id: MethodId, h: number, steps: number): number[] {
  const out = [1];
  for (let n = 0; n < steps; n++) out.push(rkStep(TABLEAUS[id], f, n * h, out[n], h).next);
  return out;
}

/** The error |x_N − x(T)| of N steps of size T/N. */
export const errorAt = (id: MethodId, T: number, steps: number) => Math.abs(rkValues(id, T / steps, steps)[steps] - exact(T));

/** The end time of the error view. */
export const ERROR_TIME = 2;

/** A positive number in TeX in scientific notation with one decimal, such as 1.2 \times 10^{-4}. */
export function sciTex(v: number): string {
  if (!(v > 0)) return "0";
  let p = Math.floor(Math.log10(v)), m = v / 10 ** p;
  if (Number(m.toFixed(1)) >= 10) { m /= 10; p += 1; }
  return p === 0 ? m.toFixed(1) : `${m.toFixed(1)} \\times 10^{${p}}`;
}

/** An error in TeX: with 3 decimals down to 0.001, and in scientific notation below. */
export const errorTex = (v: number) => (v >= 0.001 ? `{${v.toFixed(3)}}` : sciTex(v));

/** The TeX of each slope k_i, and of the update, for one step from (t₀, x₀) (written with h/2, since no \frac inline). */
export const STAGE_TEX: Record<MethodId, string[]> = {
  euler: ["f(t_0, x_0)"],
  midpoint: ["f(t_0, x_0)", "f(t_0 + h/2,\\, x_0 + (h/2) k_1)"],
  heun: ["f(t_0, x_0)", "f(t_0 + h,\\, x_0 + h k_1)"],
  rk4: ["f(t_0, x_0)", "f(t_0 + h/2,\\, x_0 + (h/2) k_1)", "f(t_0 + h/2,\\, x_0 + (h/2) k_2)", "f(t_0 + h,\\, x_0 + h k_3)"],
};
export const UPDATE_TEX: Record<MethodId, string> = {
  euler: "x_0 + h k_1",
  midpoint: "x_0 + h k_2",
  heun: "x_0 + (h/2)(k_1 + k_2)",
  rk4: "x_0 + (h/6)(k_1 + 2 k_2 + 2 k_3 + k_4)",
};

/** The box's lines for one step of the method from (0, 1) with step h: each slope, the new value, the exact value, and the error. */
export function stepLines(id: MethodId, h: number): string[] {
  const { k, next } = rkStep(TABLEAUS[id], f, 0, 1, h);
  const n3 = (v: number) => steadyTex(fixed(v, 3), "8.888");
  const kName = (i: number) => texColor(STAGE_COLORS[i], `k_${i + 1}`);
  const paint = (tex: string) => tex.replace(/k_(\d)/g, (_, d) => kName(Number(d) - 1));
  return [
    ...k.map((v, i) => `${kName(i)} = ${paint(STAGE_TEX[id][i])} = ${texColor(STAGE_COLORS[i], n3(v))}`),
    `x_1 = ${paint(UPDATE_TEX[id])} = ${n3(next)}`,
    `x(h) = e^{\\sin h} = ${n3(exact(h))}`,
    `\\abs{x_1 - x(h)} = ${errorTex(Math.abs(next - exact(h)))}`,
  ];
}

/** A marker of the method's shape at the canvas point (x, y). */
function marker(ctx: CanvasRenderingContext2D, shape: Shape, x: number, y: number, r: number, color: string): void {
  ctx.beginPath();
  if (shape === "square") ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
  else if (shape === "diamond") { ctx.moveTo(x, y - r * 1.25); ctx.lineTo(x + r * 1.25, y); ctx.lineTo(x, y + r * 1.25); ctx.lineTo(x - r * 1.25, y); ctx.closePath(); }
  else ctx.arc(x, y, r, 0, 2 * Math.PI);
  if (shape === "ring") {
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.fill();
  }
}

const methodList = (p: Record<string, unknown>): MethodId[] => {
  const raw = p.methods === undefined ? ["euler", "midpoint", "rk4"] : ([] as unknown[]).concat(p.methods);
  const ids = raw.map(String).filter((m): m is MethodId => (METHOD_IDS as string[]).includes(m));
  return ids.length ? ids : ["rk4"];
};

/** A slider for h, labeled in TeX, that redraws the figure. `toH` maps the slider's value to h (and `fromH` back). */
function hSlider(env: Parameters<Widget>[0], o: { h: number }, range: { min: number; max: number; step: number }, toH = (v: number) => v, fromH = (h: number) => h, digits = 2): void {
  const input = addSlider(env, "", { ...range, value: fromH(o.h) }, v => { o.h = toH(v); label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `h = ${fixed(o.h, digits)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
    env.redraw();
  };
  label();
}

const exactPath = (t0: number, t1: number) =>
  Array.from({ length: 241 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / 240; return [t, exact(t)] as [number, number]; });

/** One step of the chosen method from (0, 1), over the slope field. */
const stepFigure: Widget = env => {
  const p = env.params;
  const methods = methodList(p);
  let id: MethodId = methods.includes(p.method as MethodId) ? (p.method as MethodId) : methods.includes("rk4") ? "rk4" : methods[0];
  const o = { h: Number(p.h ?? 1) };
  // Taller than wide: the box of calculations takes the top of the canvas.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "5 / 6";
  if (methods.length > 1) addChoices(env, "Method:", methods.map(m => [m, NAME[m]] as [MethodId, string]), id, v => { id = v; });
  hSlider(env, o, { min: 0.1, max: 1.5, step: 0.05 });
  // Fixed bounds, so the plot holds still while h is dragged.
  const tr: [number, number] = [-0.1, 1.6], xr: [number, number] = [0.7, 3.3];

  return () => {
    const s = env.scene;
    const { h } = o;
    const tab = TABLEAUS[id];
    const { y, k, next } = rkStep(tab, f, 0, 1, h);
    showCalc(env, stepLines(id, h), "top-left");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex("x(t) = e^{\\sin t}") },
      { line: "solid", color: INK, label: `the step to ${tex("x_1")}` },
      { line: "dashed", color: AXIS_COLOR, label: "trial steps" },
    ], "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const plot = new Plot2D(s, rect, tr, xr);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    const [ppx, ppy] = [rect.w / (tr[1] - tr[0]), rect.h / (xr[1] - xr[0])];
    // A segment of the given half-length on the screen through (t, x) with the given slope.
    const slopeSegment = (t: number, x: number, slope: number, half: number): [[number, number], [number, number]] => {
      const d = Math.hypot(ppx, ppy * slope);
      return [[t - half / d, x - (half * slope) / d], [t + half / d, x + (half * slope) / d]];
    };
    plot.clipped(() => {
      // The slope field of x′ = x cos t: short segments of equal length on the screen.
      for (let t = 0; t <= tr[1]; t += 0.2) {
        for (let x = 0.75; x <= xr[1]; x += 0.25) {
          const [a, b] = slopeSegment(t, x, f(t, x), s.px(8));
          plot.segment(a, b, "rgba(95, 99, 104, 0.3)", 1.2);
        }
      }
      plot.path(exactPath(0, tr[1]), EXACT_COLOR, 2, [], true);
      // The end of the step.
      plot.segment([h, xr[0]], [h, xr[1]], "rgba(95, 99, 104, 0.5)", 1, [4, 4]);
      // The trial steps: from (0, 1) to each trial point, along the slope that leads there (if only one does).
      tab.b.forEach((_, i) => {
        if (tab.c[i] === 0) return;
        const used = tab.a[i].map((a, j) => (a !== 0 ? j : -1)).filter(j => j >= 0);
        plot.segment([0, 1], [tab.c[i] * h, y[i]], used.length === 1 ? STAGE_COLORS[used[0]] : AXIS_COLOR, 1.5, [5, 4]);
      });
      // The slope at each trial point.
      tab.b.forEach((_, i) => {
        const [a, b] = slopeSegment(tab.c[i] * h, y[i], k[i], s.px(26));
        plot.segment(a, b, STAGE_COLORS[i], 3.5);
        s.avoidSegment(...plot.px(...a), ...plot.px(...b));
      });
      tab.b.forEach((_, i) => plot.dot(tab.c[i] * h, y[i], 4, STAGE_COLORS[i], true));
      // The step, and the exact value at its end.
      plot.segment([0, 1], [h, next], INK, 2.5);
      s.avoidSegment(...plot.px(0, 1), ...plot.px(h, next));
      plot.dot(h, exact(h), 4.5, EXACT_COLOR);
      plot.dot(0, 1, 4.5, INK);
      plot.dot(h, next, 4.5, INK);
    });
    plot.pointLabel({ text: "x₁", tex: "x_1" }, h, next, INK, 4.5, next >= exact(h) ? "n" : "s");
    plot.pointLabel({ text: "x(h)", tex: "x(h)" }, h, exact(h), EXACT_COLOR, 4.5, next >= exact(h) ? "s" : "n");
    plot.pointLabel({ text: "x₀", tex: "x_0" }, 0, 1, INK, 4.5, "se");
    tab.b.forEach((_, i) => {
      const [, b] = slopeSegment(tab.c[i] * h, y[i], k[i], s.px(26));
      plot.label({ text: `k${"₁₂₃₄"[i]}`, tex: `k_${i + 1}` }, b[0], b[1], STAGE_COLORS[i]);
    });
    s.finish();
  };
};

/** The values of the methods up to t_max, with the solution. */
const valuesFigure: Widget = env => {
  const p = env.params;
  const methods = methodList(p);
  const tMax = Number(p.t_max ?? 2 * Math.PI);
  const o = { h: Number(p.h ?? 0.5) };
  // Taller than wide: the box takes the top of the canvas and the key the bottom.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "5 / 6";
  hSlider(env, o, { min: 0.1, max: 1.5, step: 0.05 });

  return () => {
    const s = env.scene;
    const { h } = o;
    const steps = Math.floor(tMax / h + 1e-9);
    const values = methods.map(m => rkValues(m, h, steps));
    const worst = values.map(v => Math.max(...v.map((x, n) => Math.abs(x - exact(n * h)))));
    showCalc(env, [
      "\\text{largest error: } \\max_n \\abs{x_n - x(t_n)}",
      ...methods.map((m, i) => `${texColor(COLOR[m], `\\text{${NAME[m]}}`)}\\text{: } ${errorTex(worst[i])}`),
    ], "top-right");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex("x(t) = e^{\\sin t}") },
      ...methods.map(m => ({ symbol: SYMBOL[SHAPE[m]], color: COLOR[m], label: NAME[m] })),
    ], "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    // Fixed bounds, so the plot holds still while h is dragged; the forward Euler values beyond them are cut off.
    const plot = new Plot2D(s, rect, [-0.04 * tMax, tMax * 1.03], [-0.2, 3]);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    plot.clipped(() => {
      plot.path(exactPath(0, tMax), EXACT_COLOR, 2, [], true);
      methods.forEach((m, i) => {
        plot.path(values[i].map((x, n) => [n * h, x] as [number, number]), COLOR[m], 1.75);
        values[i].forEach((x, n) => marker(s.ctx, SHAPE[m], ...plot.px(n * h, x), 4, COLOR[m]));
      });
    });
    s.finish();
  };
};

/** The error at t = 2 against the step size, on logarithmic axes. */
const errorFigure: Widget = env => {
  const p = env.params;
  const methods = methodList(p);
  const T = ERROR_TIME;
  // h = T/N for N = 2, …, 200 steps (h from 1 down to 0.01).
  const steps = Array.from({ length: 199 }, (_, i) => i + 2);
  const errors = methods.map(m => steps.map(n => errorAt(m, T, n)));
  const toH = (v: number) => T / Math.round(T / 10 ** v);
  const o = { h: toH(Math.log10(Number(p.h ?? 0.1))) };
  // Taller than wide: the box takes the top of the canvas and the key the bottom.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "5 / 6";
  hSlider(env, o, { min: -2, max: 0, step: 0.01 }, toH, h => Math.log10(h), 3);
  const [e0, e1] = [-2, 0], [d0, d1] = [-11, 0];

  return () => {
    const s = env.scene;
    const n = Math.round(T / o.h);
    const now = methods.map(m => errorAt(m, T, n)), half = methods.map(m => errorAt(m, T, 2 * n));
    showCalc(env, methods.map((m, i) =>
      `${texColor(COLOR[m], `\\text{${NAME[m]}}`)}\\text{: } e(h) = ${errorTex(now[i])},\\ e(h)/e(h/2) = ${steadyTex(fixed(now[i] / half[i], 1), "88.8")}`,
    ), "top-left");
    showKey(env, methods.map(m => ({ symbol: SYMBOL[SHAPE[m]], color: COLOR[m], label: `${NAME[m]} (order ${ORDER[m]})` })), "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc, env.key);
    const tickFont = `${s.px(11)}px system-ui, sans-serif`, nameFont = `${s.px(12)}px system-ui, sans-serif`;
    s.ctx.font = s.font(tickFont);
    const left = s.ctx.measureText("10⁻¹⁰").width + s.px(10) + s.px(12) * 1.6, bottom = s.px(11) * 1.6 + s.px(12) * 1.8;
    const rect: Rect = { x: whole.x + left, y: whole.y + s.px(6), w: whole.w - left - s.px(10), h: whole.h - bottom - s.px(6) };
    const plot = new Plot2D(s, rect, [e0, e1], [d0, d1]);
    const sup = (k: number) => String(k).replace("-", "⁻").replace(/\d/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]);
    const power = (k: number) => (k === 0 ? "1" : `10${sup(k)}`);
    // The grid: a line at each power of 10 (fainter ones between on the h-axis), labeled every other power on the error axis.
    for (let e = e0; e < e1; e++) for (let d = 2; d <= 9; d++) plot.segment([e + Math.log10(d), d0], [e + Math.log10(d), d1], "rgba(90, 110, 140, 0.07)", 1);
    for (let e = e0; e <= e1; e++) plot.segment([e, d0], [e, d1], GRID_COLOR, 1);
    for (let d = d0; d <= d1; d++) plot.segment([e0, d], [e1, d], GRID_COLOR, 1);
    plot.polygon([[e0, d0], [e1, d0], [e1, d1], [e0, d1]], "rgba(0, 0, 0, 0)", AXIS_COLOR, 1);
    s.ctx.textBaseline = "middle";
    for (let d = d1; d >= d0; d -= 2) s.haloText(power(d), rect.x - 6, plot.px(e0, d)[1], AXIS_COLOR, tickFont, "right");
    s.ctx.textBaseline = "top";
    for (let e = e0; e <= e1; e++) s.haloText(power(e), plot.px(e, d0)[0], rect.y + rect.h + 5, AXIS_COLOR, tickFont, "center");
    s.haloText("step size h", rect.x + rect.w / 2, rect.y + rect.h + 5 + s.px(11) * 1.6, AXIS_COLOR, nameFont, "center");
    s.ctx.textBaseline = "alphabetic";
    s.ctx.save();
    s.ctx.translate(whole.x + s.px(12) * 0.8, rect.y + rect.h / 2);
    s.ctx.rotate(-Math.PI / 2);
    s.ctx.textBaseline = "middle";
    s.haloText(`error at t = ${T}`, 0, 0, AXIS_COLOR, nameFont, "center");
    s.ctx.restore();

    plot.clipped(() => {
      methods.forEach((m, i) => plot.path(steps.map((k, j) => [Math.log10(T / k), Math.log10(errors[i][j])] as [number, number]), COLOR[m], 2.25));
      const e = Math.log10(o.h);
      plot.segment([e, d0], [e, d1], AXIS_COLOR, 1.25, [5, 4]);
      methods.forEach((m, i) => marker(s.ctx, SHAPE[m], ...plot.px(e, Math.log10(now[i])), 5, COLOR[m]));
    });
    s.finish();
  };
};

export const rungeKutta: Widget = env => {
  if (env.params.view === "values") return valuesFigure(env);
  if (env.params.view === "error") return errorFigure(env);
  return stepFigure(env);
};
