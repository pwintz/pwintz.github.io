// ╭───────────────────────────────────────────────────────────────╮
// │   A sample path of a Poisson process: the count N_t over time    │
// ╰───────────────────────────────────────────────────────────────╯
// The count N_t of the events up to time t, for one sample of a Poisson process with rate λ: a step function that jumps
// up by 1 at each event, with the events marked on the time axis. A slider sets λ and draws a new sample. A button
// also draws a new sample. The reader drags t along the time axis, with its value beside it, and N_t is labeled beside the point at t. With `mean`, the dashed line λt shows the mean of N_t. The y-axis rescales smoothly to fit the process.
//
// Params (all optional):
//   lambda: the rate λ at the start (default 1).
//   t:      where t starts (default 6).
//   mean:   true to draw the mean λt as a dashed line (default false).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { pmf } from "./discrete_distribution";
import { addMathSlider, clamp } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addButton, controlsAbove, fixed, pointGap } from "./widget";

const PATH = OKABE_ITO.blue, EVENT = OKABE_ITO.vermillion, GUIDE = "rgba(95, 99, 104, 0.8)";
const T = 10, LAMBDA_MAX = 3;
/** How fast the y-axis top eases toward the value that fits the process, per second. */
const Y_EASE = 6;

/** Unit-rate exponential gaps, enough that their sum passes `total`. */
export function unitGaps(total: number, random: () => number = Math.random): number[] {
  const gaps: number[] = [];
  let sum = 0;
  while (sum <= total) {
    const g = -Math.log(1 - random());
    gaps.push(g);
    sum += g;
  }
  return gaps;
}

/** The event times up to `end` of a Poisson process with rate λ, from unit-rate gaps: their running sums, divided by λ. */
export function eventTimes(gaps: number[], lambda: number, end: number): number[] {
  const out: number[] = [];
  let sum = 0;
  for (const g of gaps) {
    sum += g;
    if (sum / lambda > end) break;
    out.push(sum / lambda);
  }
  return out;
}

/** The smallest k with P(X ≤ k) at least `p`, for a Poisson random variable X with mean `mu`. */
export function poissonQuantile(mu: number, p: number): number {
  const o = { n: 0, p: 0, lambda: mu };
  let cdf = 0;
  for (let k = 0; ; k++) {
    cdf += pmf("poisson", o, k);
    if (cdf >= p) return k;
  }
}

/** N_t: the number of the event times that are at most t. */
export const countUpTo = (times: number[], t: number) => times.filter(s => s <= t).length;

export const poissonProcess: Widget = env => {
  const p = env.params;
  let lambda = Number(p.lambda ?? 1), t = Number(p.t ?? 6);
  controlsAbove(env);
  // Enough gaps for the largest rate.
  let gaps = unitGaps(2 * LAMBDA_MAX * T);
  let plot: Plot2D | null = null;
  // The top of the y-axis, which eases toward the top that fits the process (or snaps, when the animation is paused).
  let yTop = -1, yTarget = 0;
  const anim = addAnimation(env, dt => {
    yTop += (yTarget - yTop) * (1 - Math.exp(-Y_EASE * dt));
  }, undefined, { pauseButton: false });
  addMathSlider(env, v => `\\lambda = ${fixed(v, 1)}`, { min: 0.2, max: LAMBDA_MAX, step: 0.1, value: lambda }, v => { lambda = v; gaps = unitGaps(2 * LAMBDA_MAX * T); });
  addButton(env, "New sample", () => { gaps = unitGaps(2 * LAMBDA_MAX * T); env.redraw(); });
  enableDrag<"t">(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const [hx, hy] = plot.px(t, 0);
      return Math.abs(px - hx) < 14 && Math.abs(py - hy) < 20 ? "t" : null;
    },
    move: (_k, px, py) => {
      if (!plot) return;
      t = clamp(Math.round(plot.fromPx(px, py)[0] * 10) / 10, 0, T);
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const times = eventTimes(gaps, lambda, T);
    const n = countUpTo(times, t);
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    // Room below the axis for t's label.
    rect.h -= s.px(16) * 1.8;
    // The top fits the 95th percentile of N_T, the largest count in the range, with room to spare.
    yTarget = Math.max(3, poissonQuantile(lambda * T, 0.95)) + 1;
    if (yTop < 0 || anim.paused()) yTop = yTarget;
    const pl = (plot = new Plot2D(s, rect, [-0.4, T + 0.4], [-1.5, yTop]));
    pl.axes({ xStep: 2, yStep: 5, names: [{ text: "t", tex: "t" }, { text: "N_t", tex: "N_t" }], clearOf: [t] });
    if (p.mean === true) {
      pl.clipped(() => pl.segment([0, 0], [T, lambda * T], GUIDE, 1.5, [7, 5]));
      const end = Math.min(T, (yTop - 2) / lambda);
      pl.label({ text: "λt", tex: "\\lambda t" }, end, lambda * end, GUIDE);
    }
    // The steps: level k from the k-th event to the next, closed on the left and open on the right.
    const edges = [0, ...times, T];
    pl.clipped(() => {
      for (let k = 0; k + 1 < edges.length; k++) pl.segment([edges[k], k], [edges[k + 1], k], PATH, 2.5);
    });
    times.forEach((s0, i) => {
      pl.dot(s0, i, 4, PATH, true);
      pl.dot(s0, i + 1, 4, PATH);
      // The event on the time axis.
      pl.segment([s0, -0.6], [s0, 0.6], EVENT, 2.5);
    });
    // t: a guide up to N_t, and its handle on the axis with its value beside it.
    pl.segment([t, 0], [t, n], GUIDE, 1.25, [4, 4]);
    pl.dot(t, n, 5, PATH);
    pl.pointLabel({ text: `N_t = ${n}`, tex: `N_t = ${n}` }, t, n, PATH, 5);
    pl.dot(t, 0, 6.5, PATH);
    const [hx, hy] = pl.px(t, 0);
    pl.label({ text: `t = ${fixed(t, 1)}`, tex: `t = ${fixed(t, 1).replace("−", "-")}` }, t, 0, PATH, [[hx, hy, 0, 1]], pointGap(s, 6.5));
    s.finish();
  };
};
