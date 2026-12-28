// ╭───────────────────────────────────────────────────────────────╮
// │   Euler's methods on the test equation x′ = λx, step by step    │
// ╰───────────────────────────────────────────────────────────────╯
// The solution x(t) = e^{λt} of x′ = λx with x(0) = 1, and the values x₀, x₁, x₂, … that the forward Euler method
// (x_{k+1} = x_k + h λ x_k) and the backward Euler method (x_{k+1} = x_k + h λ x_{k+1}) give at the times t_k = k h, as
// dots joined by the straight steps. Sliders beside the canvas set the step size h and λ. A box works out the factor
// that multiplies x_k at each step: 1 + hλ for the forward method, and 1/(1 − hλ) for the backward method. When the
// solution decays (λ < 0) but h is so large that |1 + hλ| > 1, the forward values grow, and a line below says so.
//
// Params:
//   method:  forward (default), backward, or both.
//   lambda:  λ at the start (default −2; the slider goes from −6 to 3, or farther to reach λ).
//   h:       the step size at the start (default 0.25; the slider goes from 0.05 to 1.5).
//   t_max:   the end of the time axis (default 4; with `system: rotation`, 2π, one turn of the solution).
//   system:  scalar (default) for x′ = λx, or rotation for the system x′ = A x in the plane with A = [0, −1; 1, 0] and
//            x(0) = (1, 0), whose solution (cos t, sin t) goes around the unit circle. The figure then shows the phase
//            plane: the circle, and the values x₀, x₁, … joined by the straight steps, which spiral out (forward) or in
//            (backward). The box works out the matrix that multiplies x_k at each step, I + hA or (I − hA)⁻¹, and a
//            slider sets h (no λ).
//            Or step for one step of x′ = λx from x₀ = 1 (λ < 0): over a faint slope field, the solution and the two
//            steps, the forward one along the slope at its start and the backward one along the slope at its end. The
//            box compares the slopes λx₀ and λx₁ with the exact average slope (x(h) − x₀)/h, and a slider sets h.
//            Or cubic for the nonlinear equation x′ = −x³ with x(0) = x0, whose solution x0/√(1 + 2 x0² t) decays to
//            0; the box works out the first step of each method, and a slider sets h.
//   x0:      With `system: cubic`, the starting value (default 2).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addSlider, fixed, mathLabel, showCalc, showKey, steadyTex, texColor, texHTML, showReadout } from "./widget";

export type Method = "forward" | "backward";
// Blue and then vermillion, the first two colors of the color style guide. The backward values are also hollow dots, so
// the two methods can be told apart without color.
const COLORS: Record<Method, string> = { forward: OKABE_ITO.blue, backward: OKABE_ITO.vermillion };
const RING: Record<Method, boolean> = { forward: false, backward: true };
const SYMBOL: Record<Method, string> = { forward: "●", backward: "○" };
const EXACT_COLOR = "#5f6368";

/** The factor that multiplies x_k at each step of the method, for x′ = λx with step h. */
export const stepFactor = (method: Method, h: number, lambda: number) => (method === "forward" ? 1 + h * lambda : 1 / (1 - h * lambda));

/**
 * Whether the backward Euler step for x′ = λx has no solution: if hλ = 1, then x_{k+1} = x_k + hλ x_{k+1} says
 * x_k = 0, so there is no x_{k+1} for x_k ≠ 0. (A tolerance, since the sliders' values are sums of decimal steps.)
 */
export const backwardUndefined = (h: number, lambda: number) => Math.abs(1 - h * lambda) < 1e-9;

/** The values x₀ = 1, x₁, …, at the times 0, h, 2h, … up to t_max. */
export function eulerValues(method: Method, h: number, lambda: number, tMax: number): number[] {
  if (method === "backward" && backwardUndefined(h, lambda)) return [1];
  const r = stepFactor(method, h, lambda);
  const n = Math.floor(tMax / h + 1e-9);
  return Array.from({ length: n + 1 }, (_, k) => r ** k);
}

/** A number in TeX with 2 decimals, or as an integer when it is one. */
const t2 = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2)).replace(/^-0(\.0+)?$/, "0");

/** TeX unchanged: the default for `paint`, which colors the values of the method (such as x_k) in the figure's color. */
const plain = (t: string) => t;

/**
 * The lines of TeX that work out one step of the method: from the method's rule (with `rule`), and then with the
 * numbers, such as "= (1 + 0.25(−2)) x_k = 0.50 x_k". `paint` colors the values x_k and x_{k+1} (only those symbols,
 * so the rest of each equation stays in the default ink). The backward method's numbers go on a line of their own, so
 * the box stays narrow enough for the canvas.
 */
export function stepLines(method: Method, h: number, lambda: number, rule = true, paint = plain): string[] {
  const xk = paint("x_k"), xk1 = paint("x_{k+1}");
  // Each number with 2 decimals and as wide as its largest size (h and λ one digit before the point, and the factor two),
  // so that the lines hold still while the reader moves the sliders.
  const hl = `${steadyTex(fixed(h, 2), "8.88")}(${steadyTex(fixed(lambda, 2), "8.88")})`;
  const factor = (v: number) => steadyTex(fixed(v, 2), "88.88");
  if (method === "forward") {
    const numbers = `(1 + ${hl}) ${xk} = ${factor(stepFactor("forward", h, lambda))} ${xk}`;
    return rule ? [`${xk1} = ${xk} + h \\lambda ${xk} = (1 + h \\lambda) ${xk}`, `\\phantom{x_{k+1}} = ${numbers}`] : [`${xk1} = ${numbers}`];
  }
  const numbers = backwardUndefined(h, lambda)
    ? `\\frac{${xk}}{1 - ${hl}} = \\frac{${xk}}{0}, \\text{ which is undefined}`
    : `\\frac{${xk}}{1 - ${hl}} = ${factor(stepFactor("backward", h, lambda))} ${xk}`;
  return rule
    ? [`${xk1} = ${xk} + h \\lambda ${xk1}, \\text{ so }`, `${xk1} = \\frac{${xk}}{1 - h \\lambda}`, `\\phantom{x_{k+1}} = ${numbers}`]
    : [`${xk1} = ${numbers}`];
}

/** The matrix [a, b; c, d] (as [[a, b], [c, d]]) that multiplies x_k at each step of the method, for x′ = A x with A = [0, −1; 1, 0]. */
export function rotationStepMatrix(method: Method, h: number): [[number, number], [number, number]] {
  if (method === "forward") return [[1, -h], [h, 1]];       // I + hA
  const d = 1 + h * h;                                       // (I − hA)⁻¹ = [1, −h; h, 1] / (1 + h²)
  return [[1 / d, -h / d], [h / d, 1 / d]];
}

/** The values x₀ = (1, 0), x₁, …, for x′ = A x with A = [0, −1; 1, 0], at the times 0, h, 2h, … up to t_max. */
export function rotationValues(method: Method, h: number, tMax: number): [number, number][] {
  const [[a, b], [c, d]] = rotationStepMatrix(method, h);
  const n = Math.floor(tMax / h + 1e-9);
  const out: [number, number][] = [[1, 0]];
  for (let k = 0; k < n; k++) {
    const [x, y] = out[k];
    out.push([a * x + b * y, c * x + d * y]);
  }
  return out;
}

/** The lines of TeX that work out one step of the method for x′ = A x, as `stepLines` does for x′ = λx. */
export function rotationStepLines(method: Method, h: number, rule = true, paint = plain): string[] {
  const xk = paint("x_k"), xk1 = paint("x_{k+1}");
  const [[a, b], [c, d]] = rotationStepMatrix(method, h);
  // Two decimals throughout (the 1s of I + hA are exact), so the entries keep their widths as h changes.
  const f = (v: number) => (v === 1 ? "1" : v.toFixed(2));
  const matrix = `\\begin{bmatrix} ${f(a)} & ${f(b)} \\\\ ${f(c)} & ${f(d)} \\end{bmatrix} ${xk}`;
  if (method === "forward") {
    return rule ? [`${xk1} = ${xk} + h A ${xk} = (I + h A) ${xk}`, `\\phantom{x_{k+1}} = ${matrix}`] : [`${xk1} = ${matrix}`];
  }
  return rule
    ? [`${xk1} = ${xk} + h A ${xk1}, \\text{ so }`, `${xk1} = (I - h A)^{-1} ${xk}`, `\\phantom{x_{k+1}} = ${matrix}`]
    : [`${xk1} = ${matrix}`];
}

/** The figure for x′ = A x with A = [0, −1; 1, 0]: the phase plane, with the unit circle and the values of the methods. */
const rotationFigure: Widget = env => {
  const p = env.params;
  const methods: Method[] = p.method === "both" ? ["forward", "backward"] : p.method === "backward" ? ["backward"] : ["forward"];
  const tMax = Number(p.t_max ?? 2 * Math.PI);
  let h = Number(p.h ?? 0.25);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const input = addSlider(env, "", { min: 0.05, max: 1, step: 0.05, value: h }, v => { h = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `h = ${fixed(h, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  return () => {
    const s = env.scene;
    showCalc(env, methods.flatMap(m => rotationStepLines(m, h, methods.length === 1, t => texColor(COLORS[m], t)).map(l => `\\displaystyle ${l}`)), "top-right");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex("x(t) = (\\cos t, \\sin t)") },
      ...methods.map(m => ({ symbol: SYMBOL[m], color: COLORS[m], label: `${m === "forward" ? "Forward" : "Backward"} Euler` })),
    ], "bottom-right");
    // The distance from the origin, which the solution keeps at 1, changes by the factor √(1 + h²) at each step.
    const factor = Math.sqrt(1 + h * h);
    showReadout(env, methods.map(m => m === "forward"
      ? `Forward: |<i>x</i>| grows by √(1 + <i>h</i>²) = ${fixed(factor, 2)} per step.`
      : `Backward: |<i>x</i>| shrinks by √(1 + <i>h</i>²) = ${fixed(factor, 2)} per step.`).join("<br>"), "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    const values = methods.map(m => rotationValues(m, h, tMax));
    // The plot reaches the circle and the values (up to a distance of 4, beyond which the values are cut off).
    const reach = Math.min(4, Math.max(1.2, ...values.flat().map(([x, y]) => Math.hypot(x, y) * 1.1)));
    const [xr, yr] = equalRanges([-reach, reach], [-reach, reach], rect.w, rect.h);
    const plot = new Plot2D(s, rect, xr, yr);
    plot.axes({ names: [{ text: "x₁", tex: "x_1" }, { text: "x₂", tex: "x_2" }] });
    plot.clipped(() => {
      plot.path(Array.from({ length: 201 }, (_, i) => [Math.cos((2 * Math.PI * i) / 200), Math.sin((2 * Math.PI * i) / 200)] as [number, number]), EXACT_COLOR, 2, [], true);
      methods.forEach((m, i) => {
        plot.path(values[i], COLORS[m], 2);
        values[i].forEach(([x, y]) => plot.dot(x, y, 4, COLORS[m], RING[m]));
      });
    });
    s.finish();
  };
};

/** The slopes of one step of x′ = λx from x₀ = 1: λx₀ (forward), the exact average slope (e^{hλ} − 1)/h, and λx₁ (backward). */
export function stepSlopes(h: number, lambda: number): { forward: number; exact: number; backward: number } {
  return { forward: lambda, exact: (Math.exp(h * lambda) - 1) / h, backward: lambda * stepFactor("backward", h, lambda) };
}

/** One step of the method for x′ = −x³: x − h x³ (forward), or the real root y of y + h y³ = x (backward). */
export function cubicStep(method: Method, h: number, x: number): number {
  if (method === "forward") return x - h * x ** 3;
  // Newton's method from y = x decreases to the root monotonically: for x > 0, the function y + h y³ − x is increasing
  // and convex for y > 0, and is positive at y = x (and the same for x < 0, with signs reversed).
  let y = x;
  for (let i = 0; i < 60; i++) {
    const next = y - (y + h * y ** 3 - x) / (1 + 3 * h * y * y);
    if (Math.abs(next - y) < 1e-14) return next;
    y = next;
  }
  return y;
}

/** The values x₀, x₁, … of the method for x′ = −x³, at the times 0, h, 2h, … up to t_max. */
export function cubicValues(method: Method, h: number, x0: number, tMax: number): number[] {
  const n = Math.floor(tMax / h + 1e-9);
  const out = [x0];
  for (let k = 0; k < n; k++) out.push(cubicStep(method, h, out[k]));
  return out;
}

/** The lines of TeX that work out the first step of the method for x′ = −x³ from x₀. */
export function cubicStepLines(method: Method, h: number, x0: number, paint = plain): string[] {
  const x1 = cubicStep(method, h, x0);
  // x₀ and h in the middle of the line with 2 decimals and room for one digit before the point.
  const mid = (v: number) => steadyTex(fixed(v, 2), "8.88");
  const v1 = paint("x_1");
  if (method === "forward") return [`${v1} = x_0 - h x_0^3 = ${mid(x0)} - ${mid(h)}(${mid(x0)})^3 = ${paint(t2(x1))}`];
  return [`${v1} + h ${v1}^3 = x_0, \\text{ so } ${v1} = ${paint(t2(x1))}`];
}

/** A slider for h, from `min` to `max`, labeled in TeX, that redraws the figure. */
function hSlider(env: Parameters<Widget>[0], o: { h: number }, max: number): void {
  const input = addSlider(env, "", { min: 0.05, max, step: 0.05, value: o.h }, v => { o.h = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `h = ${fixed(o.h, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();
}

const methodsOf = (p: Record<string, unknown>): Method[] =>
  p.method === "both" ? ["forward", "backward"] : p.method === "backward" ? ["backward"] : ["forward"];

/** The figure for one step of x′ = λx from x₀ = 1, over the slope field, with the slopes compared in the box. */
const stepFigure: Widget = env => {
  const p = env.params;
  const lambda = Number(p.lambda ?? -2);
  const o = { h: Number(p.h ?? 0.75) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  hSlider(env, o, 1.5);
  // Fixed bounds, so the plot doesn't jump while h is dragged; values beyond them are cut off.
  const tr: [number, number] = [-0.1, 1.6], xr: [number, number] = [-1.25, 1.35];

  return () => {
    const s = env.scene;
    const { h } = o;
    const sl = stepSlopes(h, lambda);
    // Only the name of each slope and its value in the color of its line; the formulas in the default ink.
    const named = (color: string, name: string, formula: string, value: number) =>
      `${texColor(color, `\\text{${name}}`)}\\text{: } ${formula} = ${texColor(color, value.toFixed(2))}`;
    showCalc(env, [
      named(COLORS.forward, "forward slope", "\\lambda x_0", sl.forward),
      named(EXACT_COLOR, "exact average slope", "\\frac{x(h) - x_0}{h}", sl.exact),
      named(COLORS.backward, "backward slope", "\\lambda x_1", sl.backward),
    ].map(l => `\\displaystyle ${l}`), "top-right");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex(`x(t) = e^{${t2(lambda)} t}`) },
      { symbol: "●", color: COLORS.forward, label: "Forward Euler step" },
      { symbol: "○", color: COLORS.backward, label: "Backward Euler step" },
    ], "bottom-left");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    const plot = new Plot2D(s, rect, tr, xr);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    plot.clipped(() => {
      // The slope field of x′ = λx: short segments of equal length on the screen, so steep ones don't look longer.
      const [ppx, ppy] = [rect.w / (tr[1] - tr[0]), rect.h / (xr[1] - xr[0])];
      const len = s.px(9);
      for (let t = 0; t <= tr[1]; t += 0.2) {
        for (let x = -1.2; x <= 1.3; x += 0.2) {
          const slope = lambda * x;
          const d = Math.hypot(ppx, ppy * slope);
          const [dt, dx] = [len / d, (len * slope) / d];
          plot.segment([t - dt, x - dx], [t + dt, x + dx], "rgba(95, 99, 104, 0.35)", 1.2);
        }
      }
      plot.path(Array.from({ length: 161 }, (_, i) => [(tr[1] * i) / 160, Math.exp((lambda * tr[1] * i) / 160)] as [number, number]), EXACT_COLOR, 2, [], true);
      plot.dot(h, Math.exp(lambda * h), 4, EXACT_COLOR);
      for (const m of ["forward", "backward"] as Method[]) {
        const x1 = stepFactor(m, h, lambda);
        plot.segment([0, 1], [h, x1], COLORS[m], 2.5);
        plot.dot(h, x1, 4.5, COLORS[m], RING[m]);
      }
      plot.dot(0, 1, 4.5, EXACT_COLOR);
      // The time t = h of the end of the step.
      plot.segment([h, xr[0]], [h, xr[1]], "rgba(95, 99, 104, 0.5)", 1, [4, 4]);
    });
    s.finish();
  };
};

/** The figure for x′ = −x³ with x(0) = x0: the solution and the values of the methods. */
const cubicFigure: Widget = env => {
  const p = env.params;
  const methods = methodsOf(p);
  const tMax = Number(p.t_max ?? 4);
  const x0 = Number(p.x0 ?? 2);
  const o = { h: Number(p.h ?? 0.3) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  hSlider(env, o, 0.8);

  return () => {
    const s = env.scene;
    const { h } = o;
    showCalc(env, methods.flatMap(m => cubicStepLines(m, h, x0, t => texColor(COLORS[m], t)).map(l => `\\displaystyle ${l}`)), "top-right");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex(`x(t) = \\frac{${t2(x0)}}{\\sqrt{1 + ${t2(2 * x0 * x0)} t}}`) },
      ...methods.map(m => ({ symbol: SYMBOL[m], color: COLORS[m], label: `${m === "forward" ? "Forward" : "Backward"} Euler` })),
    ], "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    // Fixed bounds (from −x0 to x0, with room), so the plot doesn't jump while h is dragged; larger values are cut off.
    const plot = new Plot2D(s, rect, [-0.15 * tMax / 4, tMax * 1.04], [-1.25 * x0, 1.25 * x0]);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    plot.clipped(() => {
      plot.path(Array.from({ length: 201 }, (_, i) => {
        const t = (tMax * i) / 200;
        return [t, x0 / Math.sqrt(1 + 2 * x0 * x0 * t)] as [number, number];
      }), EXACT_COLOR, 2, [], true);
      for (const m of methods) {
        // The values stop at the first one far off the plot (cut off there), since the forward values can overflow.
        const all = cubicValues(m, h, x0, tMax);
        const far = all.findIndex(v => !(Math.abs(v) < 1e3));
        const xs = (far < 0 ? all : all.slice(0, far + 1)).map(v => (Math.abs(v) < 1e3 ? v : Math.sign(v) * 1e3 || 1e3));
        plot.path(xs.map((v, k) => [k * h, v] as [number, number]), COLORS[m], 2);
        xs.forEach((v, k) => plot.dot(k * h, v, 4, COLORS[m], RING[m]));
      }
    });
    s.finish();
  };
};

export const eulerMethod: Widget = env => {
  if (env.params.system === "rotation") return rotationFigure(env);
  if (env.params.system === "step") return stepFigure(env);
  if (env.params.system === "cubic") return cubicFigure(env);
  const p = env.params;
  const methods: Method[] = p.method === "both" ? ["forward", "backward"] : p.method === "backward" ? ["backward"] : ["forward"];
  const tMax = Number(p.t_max ?? 4);
  const o = { h: Number(p.h ?? 0.25), lambda: Number(p.lambda ?? -2) };
  // Square, unless the page sets the shape: the box of calculations takes the top of the canvas.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const slider = (name: string, range: { min: number; max: number; step: number }, key: "h" | "lambda") => {
    const input = addSlider(env, "", { ...range, value: o[key] }, v => { o[key] = v; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `${name} = ${fixed(o[key], 2)}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
    };
    label();
  };
  slider("h", { min: 0.05, max: 1.5, step: 0.05 }, "h");
  // The slider reaches λ from the front matter, even outside its usual range (such as λ = −10 for a stiff equation).
  slider("\\lambda", { min: Math.min(-6, Math.floor(o.lambda)), max: Math.max(3, Math.ceil(o.lambda)), step: 0.1 }, "lambda");

  return () => {
    const s = env.scene;
    const { h, lambda } = o;
    // With both methods, one short line each; with one, its rule and then the numbers.
    showCalc(env, methods.flatMap(m => stepLines(m, h, lambda, methods.length === 1, t => texColor(COLORS[m], t)).map(l => `\\displaystyle ${l}`)), "top-right");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "solid", color: EXACT_COLOR, label: tex("x(t) = e^{\\lambda t}") },
      ...methods.map(m => ({ symbol: SYMBOL[m], color: COLORS[m], label: `${m === "forward" ? "Forward" : "Backward"} Euler` })),
    ], "bottom-right");
    const grows = methods.includes("forward") && lambda < 0 && Math.abs(1 + h * lambda) > 1;
    showReadout(env, grows ? `|1 + <i>h</i>λ| = ${fixed(Math.abs(1 + h * lambda), 2)} > 1: the forward Euler values grow.` : "", "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    // The y-axis reaches the solution and the values (up to ±8, beyond which the values are cut off).
    const all = [Math.exp(lambda * tMax), ...methods.flatMap(m => eulerValues(m, h, lambda, tMax))];
    const top = Math.max(1.2, Math.min(8, Math.max(...all) * 1.1));
    const bottom = Math.max(-8, Math.min(-0.3, Math.min(...all) * 1.1));
    const plot = new Plot2D(s, rect, [-0.15 * tMax / 4, tMax * 1.04], [bottom, top]);
    plot.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    plot.clipped(() => {
      plot.path(Array.from({ length: 201 }, (_, i) => [(tMax * i) / 200, Math.exp((lambda * tMax * i) / 200)] as [number, number]), EXACT_COLOR, 2, [], true);
      for (const m of methods) {
        const xs = eulerValues(m, h, lambda, tMax);
        plot.path(xs.map((v, k) => [k * h, v] as [number, number]), COLORS[m], 2);
        xs.forEach((v, k) => plot.dot(k * h, v, 4, COLORS[m], RING[m]));
      }
    });
    s.finish();
  };
};
