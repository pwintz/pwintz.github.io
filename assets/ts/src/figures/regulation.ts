// ╭───────────────────────────────────────────────────────────────╮
// │   Regulation: holding an output at a set point despite a        │
// │   disturbance                                                   │
// ╰───────────────────────────────────────────────────────────────╯
// The plant ẏ = −y + u + d, starting from y(0) = 0, with a constant set point r and a step disturbance: d(t) = 0 before
// the time t_d and d(t) = D after it. Up to three controllers drive the output y to r:
//   open-loop:  u = r, which reaches r only while d = 0, and settles at r + D after the disturbance;
//   p:          u = r + k(r − y), which settles at r + D/(1 + k); without the feedforward r (feedforward: false),
//               u = k(r − y), which settles at (k r + D)/(1 + k), short of r even when D = 0;
//   pi:         u = k(r − y) + k_i ∫₀ᵗ (r − y) dτ, which settles at r for each D (with k_i = k, its closed loop has
//               poles −1 and −k).
// The upper plot shows the output of each controller over time, with the set point dashed; the lower plot shows d(t).
// The box gives each control law and the value that its output settles at. Sliders set D and k.
//
// Params:
//   controllers: The controllers to show: a list of open-loop, p, pi (default all three).
//   r:           The set point (default 1).
//   d:           The size D of the disturbance at the start (default −0.6; the slider goes from −1 to 1).
//   k:           The gain at the start (default 2; the slider goes from 0.1 to 5).
//   ki:          The integral gain k_i of PI control (default: the same as k, and it follows the slider). When given, it
//                stays fixed, and the box shows its value in the control law.
//   feedforward: Whether P control adds the set point r to its input (default true).
//   t_d:         The time at which the disturbance starts (default 6).
//   t_max:       The end of the time axis (default 14).

import { OKABE_ITO } from "../common/scene3d";
import { AXIS_COLOR, Plot2D, Rect, canvasRect } from "./plot2d";
import { LineStyle, Widget, addSlider, fixed, mathLabel, showCalc, showKey, steadyTex, texColor, texHTML } from "./widget";

export type ControllerId = "open-loop" | "p" | "pi";
export const CONTROLLER_IDS: ControllerId[] = ["open-loop", "p", "pi"];
// Blue for the controller that regulates; then the next colors of the color style guide. Each also has its own dash.
const COLOR: Record<ControllerId, string> = { pi: OKABE_ITO.blue, p: OKABE_ITO.vermillion, "open-loop": OKABE_ITO.bluishGreen };
const DASH: Record<ControllerId, number[]> = { pi: [], p: [9, 3, 2, 3], "open-loop": [6, 4] };
const LINE: Record<ControllerId, LineStyle> = { pi: "solid", p: "dash-dotted", "open-loop": "dashed" };
const NAME: Record<ControllerId, string> = { "open-loop": "Open loop", p: "P control", pi: "PI control" };
/** The control law of the controller, as TeX. */
export function law(id: ControllerId, o: Setup): string {
  if (id === "open-loop") return "u = r";
  if (id === "p") return o.ff === false ? "u = k(r - y)" : "u = r + k(r - y)";
  const ki = o.ki === undefined ? "k" : Number.isInteger(o.ki) ? String(o.ki) : fixed(o.ki, 1);
  return `u = k(r - y) + ${ki} \\int_0^t (r - y) \\, d\\tau`;
}
const SET_POINT_COLOR = "#5f6368";
const DISTURBANCE_COLOR = "#5f6368";

/** The set point r, the disturbance D from the time t_d, the gain k, and optionally the integral gain k_i (else k) and
 * whether P control has the feedforward r (ff, else true). */
export interface Setup { r: number; d: number; k: number; td: number; ki?: number; ff?: boolean }

/** The disturbance at time t: 0 before t_d, and D from t_d on. */
export const disturbance = (t: number, o: Setup) => (t >= o.td ? o.d : 0);

/** The value that the output of the controller settles at, after the disturbance. */
export function settled(id: ControllerId, o: Setup): number {
  if (id === "open-loop") return o.r + o.d;
  if (id === "p") return o.ff === false ? (o.k * o.r + o.d) / (1 + o.k) : o.r + o.d / (1 + o.k);
  return o.r;
}

/**
 * The output y(t) of the closed loop with the controller, from y(0) = 0 (and the integral of the error from 0), at the
 * times 0, dt, …, t_max: RK4 with steps that land on t_d, so that the disturbance's jump falls between two steps.
 */
export function simulate(id: ControllerId, o: Setup, tMax: number, dt = 0.01): { t: number[]; y: number[] } {
  const n = Math.round(tMax / dt), h = tMax / n;
  // The state (y, z), with z the integral of the error r − y; d is constant over each step.
  const rate = ([y, z]: number[], d: number): number[] => {
    const e = o.r - y;
    const ff = o.ff === false ? 0 : o.r;
    const u = id === "open-loop" ? o.r : id === "p" ? ff + o.k * e : o.k * e + (o.ki ?? o.k) * z;
    return [-y + u + d, e];
  };
  const t = [0], y = [0];
  let s = [0, 0];
  for (let i = 0; i < n; i++) {
    const d = disturbance(i * h + h / 2, o);
    const add = (a: number[], b: number[], c: number) => a.map((v, j) => v + c * b[j]);
    const k1 = rate(s, d), k2 = rate(add(s, k1, h / 2), d), k3 = rate(add(s, k2, h / 2), d), k4 = rate(add(s, k3, h), d);
    s = s.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    t.push((i + 1) * h);
    y.push(s[0]);
  }
  return { t, y };
}

/** The box's lines: the plant, and each control law with the value that its output settles at. */
export function regulationLines(ids: ControllerId[], o: Setup): string[] {
  const v = (x: number) => steadyTex(fixed(x, 2), "-8.88");
  const limit: Record<ControllerId, string> = {
    "open-loop": "r + D", p: o.ff === false ? "(k r + D)/(1 + k)" : "r + D/(1 + k)", pi: "r",
  };
  return [
    "\\dot{y} = -y + u + d",
    ...ids.map(id => `${texColor(COLOR[id], `\\text{${NAME[id]}}`)}\\text{: } ${law(id, o)}, \\quad y \\to ${limit[id]} = ${texColor(COLOR[id], v(settled(id, o)))}`),
  ];
}

const controllerList = (p: Record<string, unknown>): ControllerId[] => {
  const raw = p.controllers === undefined ? CONTROLLER_IDS : ([] as unknown[]).concat(p.controllers);
  const ids = raw.map(String).filter((c): c is ControllerId => (CONTROLLER_IDS as string[]).includes(c));
  return ids.length ? ids : ["pi"];
};

export const regulation: Widget = env => {
  const p = env.params;
  const ids = controllerList(p);
  const tMax = Number(p.t_max ?? 14);
  const o: Setup = {
    r: Number(p.r ?? 1), d: Number(p.d ?? -0.6), k: Number(p.k ?? 2), td: Number(p.t_d ?? 6),
    ki: p.ki === undefined ? undefined : Number(p.ki), ff: p.feedforward === undefined ? true : p.feedforward !== false,
  };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "5 / 6";
  const slider = (name: string, key: "d" | "k", range: { min: number; max: number; step: number }) => {
    const input = addSlider(env, "", { ...range, value: o[key] }, v => { o[key] = v; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `${name} = ${fixed(o[key], 1)}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); }
      env.redraw();
    };
    label();
  };
  slider("D", "d", { min: -1, max: 1, step: 0.1 });
  if (ids.some(id => id !== "open-loop")) slider("k", "k", { min: 0.1, max: 5, step: 0.1 });

  return () => {
    const s = env.scene;
    showCalc(env, regulationLines(ids, o), "top-left");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "dashed", color: SET_POINT_COLOR, label: `set point ${tex("r")}` },
      ...ids.map(id => ({ line: LINE[id], color: COLOR[id], label: `${NAME[id]}` })),
    ], "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc, env.key);
    const titleFont = `bold ${s.px(13)}px system-ui, sans-serif`, title = s.px(13) * 1.6, gap = s.px(14);
    const lower = Math.max(s.px(60), whole.h * 0.22);
    const outRect: Rect = { x: whole.x, y: whole.y + title, w: whole.w, h: whole.h - 2 * title - gap - lower };
    const dRect: Rect = { x: whole.x, y: outRect.y + outRect.h + gap + title, w: whole.w, h: lower };
    s.ctx.textBaseline = "middle";
    s.haloText("Output y(t)", whole.x + s.px(30), outRect.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.haloText("Disturbance d(t)", whole.x + s.px(30), dRect.y - title / 2, AXIS_COLOR, titleFont, "left");
    s.ctx.textBaseline = "alphabetic";

    const tr: [number, number] = [-0.03 * tMax, tMax * 1.02];
    const out = new Plot2D(s, outRect, tr, [-0.25, 2.25]);
    out.axes({ names: [{ text: "t", tex: "t" }, { text: "y", tex: "y" }], yStep: 0.5 });
    const dist = new Plot2D(s, dRect, tr, [-1.2, 1.2]);
    // No numbers on its time axis, which the reader takes from the plot above (they would run into d(t) at −0.6).
    dist.axes({ names: [{ text: "t", tex: "t" }, { text: "d", tex: "d" }], xStep: 1e3, yStep: 1 });

    // The set point, and the time at which the disturbance starts, in both plots.
    out.segment([0, o.r], [tr[1], o.r], SET_POINT_COLOR, 1.5, [6, 5]);
    for (const g of [out, dist]) g.segment([o.td, g.yRange[0]], [o.td, g.yRange[1]], "rgba(95, 99, 104, 0.45)", 1, [3, 4]);
    dist.path([[0, 0], [o.td, 0], [o.td, o.d], [tr[1], o.d]], DISTURBANCE_COLOR, 2.5);
    out.clipped(() => {
      // The controller that regulates last, so it is on top.
      for (const id of [...ids].reverse()) {
        const { t, y } = simulate(id, o, tMax);
        out.path(t.map((v, i) => [v, y[i]] as [number, number]).filter((_, i) => i % 4 === 0 || i === t.length - 1), COLOR[id], 2.5, DASH[id], true);
      }
    });
    s.finish();
  };
};
