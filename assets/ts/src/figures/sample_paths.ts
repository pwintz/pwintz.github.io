// ╭───────────────────────────────────────────────────────────────╮
// │   Sample paths of stochastic processes                          │
// ╰───────────────────────────────────────────────────────────────╯
// Sample paths of a stochastic process over time. New paths are traced one after another without end, each in blue,
// then turning black and fading, with a play/pause button in the corner; while paused, the reader drags a time t along
// the time axis, and the latest path's value at t is labeled. The y-axis rescales smoothly to fit the paths. (With
// `animate: false`, the paths show at once, in colors, with a button that draws new samples.)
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
//   paths:      the number of earlier sample paths that show while one is traced, or of the paths without `animate`
//               (default 5).
//   name:       the process's name on the axis and in the label, in TeX (default: X_t, or W_t, N_t, S_t for one process).
//   mean:       true to draw the mean of a geometric Brownian motion (default false).
//   animate:    true (the default) to trace new sample paths one after another without end, each quickly and in blue, while the
//               older ones, in black, fade, so that the `paths` before the one being traced show (false: every path at
//               once, in colors).

import { enableDrag } from "../common/drag_points";
import { mathHTML } from "../common/mathjax";
import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { addMathSlider, clamp } from "./kit";
import { standardSample } from "./normal_sample";
import { Plot2D, canvasRect } from "./plot2d";
import { countUpTo, eventTimes, unitGaps } from "./poisson_process";
import { Widget, addButton, addSelect, anchorsAround, controlsAbove, fixed, pointGap } from "./widget";

export type ProcessKind = "random-walk" | "poisson" | "brownian" | "gbm";
const NAMES: Record<ProcessKind, string> = { "random-walk": "Random walk", poisson: "Poisson process", brownian: "Brownian motion", gbm: "Geometric Brownian motion" };
const SYMBOL: Record<ProcessKind, string> = { "random-walk": "X_t", poisson: "N_t", brownian: "W_t", gbm: "S_t" };
/** The paths' colors, in turn (the first three for up to three paths, as on most pages). */
const COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.reddishPurple, OKABE_ITO.bluishGreen, OKABE_ITO.orange, OKABE_ITO.skyBlue];
const GUIDE = "rgba(95, 99, 104, 0.8)";
/** The time range of each process: whole steps for the random walk. */
const T_END: Record<ProcessKind, number> = { "random-walk": 30, poisson: 10, brownian: 10, gbm: 10 };
/** The time step of the Brownian paths. */
const DT = 0.01;
const Y_EASE = 6;
/** The seconds to trace each path, with `animate`. */
const TRACE = 1.2;

/** The part of a path's tracing time that a traced path takes to turn from blue to black. */
const TO_BLACK = 0.15;
/** The opacity of the rest of the path being traced, shown while paused. */
const REST_OPACITY = 0.5;
/** The opacity of a traced path once it is black, before it fades. */
const BLACK_OPACITY = 0.5;

/**
 * The color of a traced path `since` (in tracing times) after it finished, as it fades with opacity `alpha`: it turns
 * from blue at full opacity to black at BLACK_OPACITY, in TO_BLACK.
 */
export function finishedColor(since: number, alpha: number): string {
  const u = clamp(since / TO_BLACK, 0, 1);
  return towardBlack(COLORS[0], u, alpha * (1 - (1 - BLACK_OPACITY) * u));
}

/** A "#rrggbb" color mixed toward black by u (0: the color, 1: black), with opacity alpha. */
export function towardBlack(hex: string, u: number, alpha: number): string {
  const n = parseInt(hex.slice(1), 16), k = 1 - clamp(u, 0, 1);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * k);
  return `rgba(${ch(16)}, ${ch(8)}, ${ch(0)}, ${alpha})`;
}
/** How fast the traced paths fade: their opacity is about e^(−FADE_RATE x) once x of their fading time has passed. */
const FADE_RATE = 3;

/**
 * With `animate`, the opacity of path i when c paths' worth of tracing has passed (path i is traced while
 * i ≤ c < i + 1): -1 before it starts, 1 while it is traced, and then fading, fast at first, to 0 when path
 * i + count + 1 starts, so that the `count` paths before the one being traced show.
 */
export function fadeAlpha(c: number, i: number, count: number): number {
  const cur = Math.floor(c);
  if (i > cur) return -1;
  if (i === cur) return 1;
  // An exponential decay, fast at first, shifted down to reach 0 at the end.
  const span = Math.max(1, count), x = Math.min(c - (i + 1), span), floor = Math.exp(-FADE_RATE);
  return (Math.exp(-FADE_RATE * x / span) - floor) / (1 - floor);
}

/** The points of a polyline with x ≤ end, ending with the point on it at x = end (when end is inside it). */
export function truncatePath(pts: [number, number][], end: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < pts.length; k++) {
    const [x, y] = pts[k];
    if (x <= end) { out.push([x, y]); continue; }
    if (k > 0 && end > pts[k - 1][0]) { const [x0, y0] = pts[k - 1]; out.push([end, y0 + ((end - x0) / (x - x0)) * (y - y0)]); }
    break;
  }
  return out;
}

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

/** The process's name in TeX: the `name` param, or else the symbol of the one process, or else X_t. */
const processName = (kinds: ProcessKind[], name: unknown) => String(name ?? (kinds.length === 1 ? SYMBOL[kinds[0]] : "X_t"));

export const samplePaths: Widget = env => {
  const p = env.params;
  const kinds = ((p.processes as ProcessKind[] | undefined) ?? ["brownian"]).filter(k => k in NAMES);
  let kind = kinds[0];
  const count = Number(p.paths ?? 5);
  const animate = p.animate !== false;
  const colorOf = (i: number) => COLORS[i % COLORS.length];
  // With `animate`, the seconds of tracing, and the index of the first path in `draws` (the older ones have faded).
  let clock = 0, base = 0;
  let draws = Array.from({ length: count }, () => newDraws());
  const o = { mu: 0.1, sigma: 0.3 };
  let t = 0.6 * T_END[kind];
  let plot: Plot2D | null = null;
  // Whether t shows (with `animate`, only while paused).
  let showT = true;
  let yLo = 0, yHi = 1, snapY = true, target: [number, number] = [0, 1];
  controlsAbove(env);
  const anim = addAnimation(env, dt => {
    clock += dt;
    const a = 1 - Math.exp(-Y_EASE * dt);
    yLo += (target[0] - yLo) * a;
    yHi += (target[1] - yHi) * a;
  }, animate ? "top-right" : undefined, { pauseButton: animate });
  if (kinds.length > 1) addSelect(env, "Process", kinds.map(k => [k, NAMES[k]] as [ProcessKind, string]), kind, k => { kind = k; t = Math.min(t, T_END[k]); snapY = true; });
  // The sliders of a geometric Brownian motion, on its own page (in the menu of processes, it keeps μ and σ as they start).
  if (kinds.length === 1 && kinds[0] === "gbm") {
    addMathSlider(env, v => `\\mu = ${fixed(v).replace("−", "-")}`, { min: -0.3, max: 0.3, step: 0.01, value: o.mu }, v => { o.mu = v; env.redraw(); });
    addMathSlider(env, v => `\\sigma = ${fixed(v)}`, { min: 0, max: 0.6, step: 0.01, value: o.sigma }, v => { o.sigma = v; env.redraw(); });
  }
  // Readers who ask for reduced motion see `count` paths at once, in colors, until they press Play; the traced paths
  // need no button for new samples.
  const tracing = () => animate && !(anim.paused() && clock === 0);
  if (!animate || anim.paused()) {
    const button = addButton(env, "", () => {
      draws = Array.from({ length: count }, () => newDraws());
      clock = 0; base = 0; snapY = true;
      env.redraw();
    });
    // Named by the process's symbol, such as "New sample of W_t".
    const label = () => { button.innerHTML = `${count > 1 ? "New samples" : "New sample"} of ${mathHTML(processName(kinds, p.name), label)}`; };
    label();
  }
  enableDrag<"t">(env.canvas, {
    pick: (px, py) => {
      if (!plot || !showT) return null;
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
    const name = processName(kinds, p.name);
    const traced = tracing(), c = clock / TRACE;
    if (traced) {
      // The paths still showing, the one being traced, and the next one, so that the y-range fits each path before it
      // is drawn.
      while (base + draws.length <= Math.floor(c) + 1) draws.push(newDraws());
      while (base < Math.floor(c) && fadeAlpha(c, base, count) <= 0) { draws.shift(); base++; }
    }
    const paths = draws.map(d => pathOf(kind, d, o));
    // The y-range: the extent of every path in `draws` (including the next one to trace) and of the mean, with room to
    // spare, eased toward when it changes.
    const ys = paths.flatMap(q => (q.events ? [0, q.events.length] : q.pts.map(pt => pt[1])));
    if (kind === "gbm" && p.mean === true) ys.push(Math.exp(o.mu * T));
    let lo = Math.min(0, ...ys), hi = Math.max(1, ...ys);
    const pad = 0.12 * (hi - lo);
    target = [kind === "poisson" || kind === "gbm" ? lo - pad * 0.5 : lo - pad, hi + pad];
    if (snapY || anim.paused()) { [yLo, yHi] = target; snapY = false; }
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4);
    rect.h -= s.px(16) * 1.8;
    const pl = (plot = new Plot2D(s, rect, [-0.04 * T, 1.04 * T], [yLo, yHi]));
    // With `animate`, t shows only while paused.
    showT = !traced || anim.paused();
    const tt = t;
    pl.axes({ names: [{ text: "t", tex: "t" }, { text: name, tex: name }], clearOf: showT ? [tt] : [] });
    if (kind === "gbm" && p.mean === true) {
      const pts: [number, number][] = [];
      for (let k = 0; k <= 100; k++) pts.push([(k / 100) * T, Math.exp(o.mu * (k / 100) * T)]);
      pl.clipped(() => pl.path(pts, GUIDE, 1.5, [7, 5], true));
    }
    // Each path's opacity (-1: not drawn yet), and the time it is drawn up to: with `animate`, the one being traced in
    // part (while paused, the rest of it shows faintly, so that t can be anywhere), the older ones in full.
    // While paused, a path that just finished is black at once (its turn from blue doesn't stop partway).
    const cur = Math.floor(c), paused = anim.paused();
    const alphas = paths.map((_q, i) => (traced ? fadeAlpha(c, base + i, count) : 1));
    const ends = paths.map((_q, i) => (traced && base + i === cur ? (c - cur) * T : alphas[i] < 0 ? -1 : T));
    const drawPath = (q: (typeof paths)[number], end: number, color: string, avoid: boolean) => {
      pl.clipped(() => {
        if (q.events) {
          const edges = [0, ...q.events.filter(e => e <= end), end];
          for (let k = 0; k + 1 < edges.length; k++) pl.path([[edges[k], k], [edges[k + 1], k]], color, 2.5, [], avoid);
        } else pl.path(truncatePath(q.pts, end), color, kind === "random-walk" ? 2 : 1.75, [], avoid);
      });
      if (q.events) q.events.filter(e => e <= end).forEach((e, k) => { pl.dot(e, k, 3.5, color, true); pl.dot(e, k + 1, 3.5, color); });
      if (kind === "random-walk") q.pts.filter(([x]) => x <= end).forEach(([x, y]) => pl.dot(x, y, 2.5, color));
    };
    const colors = paths.map((_q, i) => (!traced ? colorOf(i) : base + i === cur ? COLORS[0] : finishedColor(paused ? Math.max(c - (base + i + 1), TO_BLACK) : c - (base + i + 1), alphas[i])));
    paths.forEach((q, i) => {
      const end = ends[i];
      if (end < 0 || alphas[i] <= 0) return;
      const head = traced && base + i === cur;
      const color = colors[i];
      // Labels keep clear of the path being traced (or of the one path).
      const avoid = head || (!traced && paths.length === 1);
      if (head && paused) drawPath(q, T, towardBlack(COLORS[0], 0, REST_OPACITY), true);
      drawPath(q, end, color, avoid);
      if (head) pl.dot(end, q.at(end), 5, color);
    });
    // Labels keep clear of the play/pause button over the canvas: its edges and diagonals are marked to avoid.
    const over = env.canvas.parentElement?.querySelector<HTMLElement>(".dict-figure__button--over");
    if (over && !over.hidden) {
      const x0 = over.offsetLeft, y0 = over.offsetTop, x1 = x0 + over.offsetWidth, y1 = y0 + over.offsetHeight;
      for (const [a, b, c2, d] of [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0], [x0, y0, x1, y1], [x1, y0, x0, y1]]) s.avoidSegment(a, b, c2, d);
    }
    // The mean's label, after the paths, so that it keeps clear of the path being traced (and of the button).
    if (kind === "gbm" && p.mean === true) {
      pl.label({ text: "E[S_t] = S_0 e^(μt)", tex: "\\mathbb{E}[S_t] = S_0 e^{\\mu t}" }, T, Math.exp(o.mu * T), GUIDE, anchorsAround(...pl.px(0.8 * T, Math.exp(0.8 * o.mu * T))), 6);
    }
    // t: a guide up through the paths, each drawn path's value at t (with `animate`, only the one being traced), and t's
    // handle on the axis.
    if (!showT) { s.finish(); return; }
    const shown = paths.map((q, i) => ({ v: q.at(tt), i })).filter(({ i }) => (traced && paused && base + i === cur ? T : ends[i]) >= tt && alphas[i] > 0 && (!traced || base + i === cur));
    const values = shown.map(({ v }) => v);
    const bottom = yLo;
    pl.segment([tt, bottom], [tt, Math.max(bottom, ...values)], GUIDE, 1.25, [4, 4]);
    shown.forEach(({ v, i }) => pl.dot(tt, v, traced ? 4 : 5, colors[i]));
    // The value at t of the one path (or, with `animate`, of the one being traced) is labeled.
    const labeled = traced ? shown.find(({ i }) => base + i === cur) : values.length === 1 ? shown[0] : undefined;
    if (labeled) {
      const digits = kind === "random-walk" || kind === "poisson" ? 0 : 2;
      const v = fixed(labeled.v, digits).replace("−", "-");
      pl.pointLabel({ text: `${name} = ${v}`, tex: `${name} = ${v}` }, tt, labeled.v, COLORS[0], 5);
    }
    pl.dot(tt, bottom, 6.5, GUIDE);
    const [hx, hy] = pl.px(tt, bottom), tv = fixed(tt, kind === "random-walk" ? 0 : 1);
    pl.label({ text: `t = ${tv}`, tex: `t = ${tv}` }, tt, bottom, GUIDE, [[hx, hy, 0, 1]], pointGap(s, 6.5));
    s.finish();
  };
};
