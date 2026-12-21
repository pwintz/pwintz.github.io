// ╭───────────────────────────────────────────────────────────────╮
// │   Sample paths of stochastic processes                          │
// ╰───────────────────────────────────────────────────────────────╯
// Sample paths of a stochastic process over time, drawn like the Poisson-process figure (./poisson_process.ts): the
// paths, a button that draws new samples, a time t that the reader drags along the time axis, with each path's value
// at t marked (and, for one path, labeled), and a y-axis that rescales smoothly to fit the paths.
//
// The processes:
//   random-walk:  a simple random walk, up or down 1 at each whole time, with probability 1/2 each.
//   poisson:      a Poisson process with rate 1 (see poisson_process.ts for one with a rate slider).
//   brownian:     a Brownian motion W_t, from steps of a normal random walk with a small time step.
//   gbm:          a geometric Brownian motion S_t = S_0 exp((μ − σ²/2) t + σ W_t), with S_0 = 1, and sliders for μ and
//                 σ when it is the only process (which reshape the same sample); with `mean`, the dashed curve E[S_t] = S_0 e^{μt}.
// With several `processes`, a menu picks one (as on the stochastic-process page, to compare kinds of processes).
//
// Params (all optional):
//   processes:  the processes, in the menu's order (default ["brownian"]); one hides the menu.
//   paths:      the number of sample paths (default 1).
//   name:       the process's name on the axis and in the label, in TeX (default: X_t, or W_t, N_t, S_t for one process).
//   mean:       true to draw the mean of a geometric Brownian motion (default false).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { addMathSlider, clamp } from "./kit";
import { standardSample } from "./normal_sample";
import { Plot2D, canvasRect } from "./plot2d";
import { countUpTo, eventTimes, unitGaps } from "./poisson_process";
import { Widget, addButton, addSelect, controlsAbove, fixed, pointGap } from "./widget";

export type ProcessKind = "random-walk" | "poisson" | "brownian" | "gbm";
const NAMES: Record<ProcessKind, string> = { "random-walk": "Random walk", poisson: "Poisson process", brownian: "Brownian motion", gbm: "Geometric Brownian motion" };
const SYMBOL: Record<ProcessKind, string> = { "random-walk": "X_t", poisson: "N_t", brownian: "W_t", gbm: "S_t" };
const COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.reddishPurple];
const GUIDE = "rgba(95, 99, 104, 0.8)";
/** The time range of each process: whole steps for the random walk. */
const T_END: Record<ProcessKind, number> = { "random-walk": 30, poisson: 10, brownian: 10, gbm: 10 };
/** The time step of the Brownian paths. */
const DT = 0.01;
const Y_EASE = 6;

/** The randomness behind one sample path of every kind, so that a change of kind or of a slider keeps the sample. */
export interface Draws { normals: number[]; gaps: number[]; flips: boolean[] }

export function newDraws(random: () => number = Math.random): Draws {
  const n = Math.round(T_END.brownian / DT);
  return {
    normals: standardSample(n, random).map(p => p.z),
    gaps: unitGaps(2 * T_END.poisson, random),
    flips: Array.from({ length: T_END["random-walk"] }, () => random() < 0.5),
  };
}

/** The Brownian path at the times k DT, k = 0, 1, …: the running sums of √DT times the normals, from 0. */
export function brownianPath(normals: number[]): number[] {
  const w = [0];
  for (const z of normals) w.push(w[w.length - 1] + Math.sqrt(DT) * z);
  return w;
}

/** The random walk at the whole times 0, 1, …: the running sums of ±1. */
export function walkPath(flips: boolean[]): number[] {
  const x = [0];
  for (const up of flips) x.push(x[x.length - 1] + (up ? 1 : -1));
  return x;
}

/** The geometric Brownian motion with S_0 = 1 at the Brownian path's times. */
export const gbmPath = (w: number[], mu: number, sigma: number) => w.map((wt, k) => Math.exp((mu - sigma * sigma / 2) * k * DT + sigma * wt));

/** A path's points to draw, as a polyline (steps for the Poisson process are drawn separately), and its value at t. */
function pathOf(kind: ProcessKind, d: Draws, o: { mu: number; sigma: number }): { pts: [number, number][]; at: (t: number) => number; events?: number[] } {
  if (kind === "random-walk") {
    const x = walkPath(d.flips);
    return { pts: x.map((v, k) => [k, v]), at: t => x[Math.floor(t + 1e-9)] };
  }
  if (kind === "poisson") {
    const times = eventTimes(d.gaps, 1, T_END.poisson);
    return { pts: [], at: t => countUpTo(times, t), events: times };
  }
  const w = brownianPath(d.normals), v = kind === "gbm" ? gbmPath(w, o.mu, o.sigma) : w;
  return { pts: v.map((y, k) => [k * DT, y]), at: t => v[Math.round(t / DT)] };
}

export const samplePaths: Widget = env => {
  const p = env.params;
  const kinds = ((p.processes as ProcessKind[] | undefined) ?? ["brownian"]).filter(k => k in NAMES);
  let kind = kinds[0];
  const count = Number(p.paths ?? 1);
  let draws = Array.from({ length: count }, () => newDraws());
  const o = { mu: 0.1, sigma: 0.3 };
  let t = 0.6 * T_END[kind];
  let plot: Plot2D | null = null;
  let yLo = 0, yHi = -1, target: [number, number] = [0, 1];
  controlsAbove(env);
  const anim = addAnimation(env, dt => {
    const a = 1 - Math.exp(-Y_EASE * dt);
    yLo += (target[0] - yLo) * a;
    yHi += (target[1] - yHi) * a;
  }, undefined, { pauseButton: false });
  if (kinds.length > 1) addSelect(env, "Process", kinds.map(k => [k, NAMES[k]] as [ProcessKind, string]), kind, k => { kind = k; t = Math.min(t, T_END[k]); yHi = -1; });
  // The sliders of a geometric Brownian motion, on its own page (in the menu of processes, it keeps μ and σ as they start).
  if (kinds.length === 1 && kinds[0] === "gbm") {
    addMathSlider(env, v => `\\mu = ${fixed(v).replace("−", "-")}`, { min: -0.3, max: 0.3, step: 0.01, value: o.mu }, v => { o.mu = v; env.redraw(); });
    addMathSlider(env, v => `\\sigma = ${fixed(v)}`, { min: 0.05, max: 0.6, step: 0.01, value: o.sigma }, v => { o.sigma = v; env.redraw(); });
  }
  addButton(env, count > 1 ? "New samples" : "New sample", () => { draws = Array.from({ length: count }, () => newDraws()); env.redraw(); });
  enableDrag<"t">(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const [hx, hy] = plot.px(t, plot.yRange[0]);
      return Math.abs(px - hx) < 14 && Math.abs(py - hy) < 24 ? "t" : null;
    },
    move: (_k, px, py) => {
      if (!plot) return;
      const step = kind === "random-walk" ? 1 : 0.1;
      t = clamp(Math.round(plot.fromPx(px, py)[0] / step) * step, 0, T_END[kind]);
      env.redraw();
    },
  });

  return () => {
    const s = env.scene, T = T_END[kind];
    const name = String(p.name ?? (kinds.length === 1 ? SYMBOL[kind] : "X_t"));
    const paths = draws.map(d => pathOf(kind, d, o));
    // The y-range: the paths' extent (and the mean's), with room to spare, eased toward when it changes.
    const ys = paths.flatMap(q => (q.events ? [0, q.events.length] : q.pts.map(pt => pt[1])));
    if (kind === "gbm" && p.mean === true) ys.push(Math.exp(o.mu * T));
    let lo = Math.min(0, ...ys), hi = Math.max(1, ...ys);
    const pad = 0.12 * (hi - lo);
    target = [kind === "poisson" || kind === "gbm" ? lo - pad * 0.5 : lo - pad, hi + pad];
    if (yHi < yLo || anim.paused()) [yLo, yHi] = target;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4);
    rect.h -= s.px(16) * 1.8;
    const pl = (plot = new Plot2D(s, rect, [-0.04 * T, 1.04 * T], [yLo, yHi]));
    pl.axes({ names: [{ text: "t", tex: "t" }, { text: name, tex: name }], clearOf: [t] });
    if (kind === "gbm" && p.mean === true) {
      const pts: [number, number][] = [];
      for (let k = 0; k <= 100; k++) pts.push([(k / 100) * T, Math.exp(o.mu * (k / 100) * T)]);
      pl.clipped(() => pl.path(pts, GUIDE, 1.5, [7, 5]));
      pl.label({ text: "E[S_t]", tex: "\\mathbb{E}[S_t]" }, T, Math.exp(o.mu * T), GUIDE, [[...pl.px(T, Math.exp(o.mu * T)), -0.3, -1]], 6);
    }
    paths.forEach((q, i) => {
      const color = COLORS[i % COLORS.length];
      pl.clipped(() => {
        if (q.events) {
          const edges = [0, ...q.events, T];
          for (let k = 0; k + 1 < edges.length; k++) pl.segment([edges[k], k], [edges[k + 1], k], color, 2.5);
        } else pl.path(q.pts, color, kind === "random-walk" ? 2 : 1.75);
      });
      if (q.events) q.events.forEach((e, k) => { pl.dot(e, k, 3.5, color, true); pl.dot(e, k + 1, 3.5, color); });
      if (kind === "random-walk") q.pts.forEach(([x, y]) => pl.dot(x, y, 2.5, color));
    });
    // t: a guide up through the paths, each path's value at t, and t's handle on the axis.
    const values = paths.map(q => q.at(t));
    const bottom = yLo;
    pl.segment([t, bottom], [t, Math.max(...values)], GUIDE, 1.25, [4, 4]);
    values.forEach((v, i) => pl.dot(t, v, 5, COLORS[i % COLORS.length]));
    if (values.length === 1) {
      const digits = kind === "random-walk" || kind === "poisson" ? 0 : 2;
      const v = fixed(values[0], digits).replace("−", "-");
      pl.pointLabel({ text: `${name} = ${v}`, tex: `${name} = ${v}` }, t, values[0], COLORS[0], 5);
    }
    pl.dot(t, bottom, 6.5, GUIDE);
    const [hx, hy] = pl.px(t, bottom), tv = fixed(t, kind === "random-walk" ? 0 : 1);
    pl.label({ text: `t = ${tv}`, tex: `t = ${tv}` }, t, bottom, GUIDE, [[hx, hy, 0, 1]], pointGap(s, 6.5));
    s.finish();
  };
};
