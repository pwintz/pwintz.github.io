// ╭───────────────────────────────────────────────────────────────╮
// │   Random events flowing through a pipe, counted in bins, and     │
// │   the histogram of the counts beside the Poisson distribution    │
// ╰───────────────────────────────────────────────────────────────╯
// Animated. Events happen at random times, independently of each other, at an average rate of λ per unit of time (a
// Poisson process), and flow as dots along a pipe from left to right, so that the spacing of the dots is the spacing of
// the times. The pipe is cut into bins of width w (shaded in turn), each with its number of dots above it. As each bin
// reaches the end of the pipe, it flashes green and its count goes into the histogram below, where the part that it adds
// to the top of its bar flashes too: a blue bar over each count k for the fraction of the bins with k events, beside an orange mark for the Poisson probability P(X = k) with mean λw. As more bins are counted, the
// bars approach the marks. Sliders set λ and w (which start the counting over), and a button counts 100 more bins at
// once. A box gives the mean λw and the number of bins counted.
//
// Params (all optional):
//   lambda:  the rate λ at the start (default 2).
//   w:       the width of the bins at the start (default 1).
//   speed:   the speed of the animation at the start, in units of time per second (default 1.2).

import { OKABE_ITO } from "../common/scene3d";
import { addAnimation } from "./animation";
import { pmf } from "./discrete_distribution";
import { AXIS_COLOR, GRID_COLOR, Plot2D, Rect, canvasRect } from "./plot2d";
import { FigureEnv, Widget, addButton, addSlider, controlsAbove, fixed, mathLabel, showCalc, showKey, texHTML } from "./widget";

/** A sample of a Poisson random variable with mean `mu`: the number of arrival times, with exponential gaps, before `mu`. */
export function poissonSample(mu: number, random: () => number = Math.random): number {
  let k = 0, t = -Math.log(1 - random());
  while (t < mu) { k++; t -= Math.log(1 - random()); }
  return k;
}

/** The arrival times after `from`, up to `to`, of a Poisson process with rate λ: gaps that are exponential with rate λ. */
export function arrivals(lambda: number, from: number, to: number, random: () => number = Math.random): number[] {
  const out: number[] = [];
  let t = from - Math.log(1 - random()) / lambda;
  while (t < to) { out.push(t); t -= Math.log(1 - random()) / lambda; }
  return out;
}

/** The number of the times in the bin [j w, (j + 1) w). */
export const binCount = (times: number[], w: number, j: number) => times.filter(t => t >= j * w && t < (j + 1) * w).length;

/**
 * The Poisson probabilities P(X = k) with mean μ for k = 0, …, kMax − 1, and, last, P(X ≥ kMax), to match the histogram,
 * whose last bar holds every count from kMax up.
 */
export function poissonBuckets(mu: number, kMax: number): number[] {
  const probs = Array.from({ length: kMax }, (_, k) => pmf("poisson", { n: 0, p: 0, lambda: mu }, k));
  return [...probs, Math.max(0, 1 - probs.reduce((a, b) => a + b, 0))];
}

/**
 * The part of a bar to flash, from `low` to `top`, for the `added` part at its top: as tall as `added`, but at least
 * `minPx` pixels (with `unitPx` pixels per unit), so that a thin part is still easy to see, and never below 0.
 */
export function flashSpan(top: number, added: number, unitPx: number, minPx: number): { low: number; top: number } {
  return { low: Math.max(0, top - Math.max(added, minPx / unitPx)), top };
}

/** The largest count shown in the histogram for the mean μ: far enough out that the rest of the probabilities are tiny. */
export const maxCount = (mu: number) => Math.max(4, Math.ceil(mu + 4 * Math.sqrt(mu) + 2));

const BAR = OKABE_ITO.blue, MARK = OKABE_ITO.vermillion, DOT = "#2f3542";
const VIEW = 8;        // The length of time that the pipe shows.
const MAX_W = 3;       // The longest bin length the slider allows; the arrivals kept for the pipe reach back this far.
const SPEED = 1.2;     // The speed of the animation at the start, in units of time per second.
const FLASH = 0.9;     // How long a counted bin flashes, in units of time.
const GREEN = OKABE_ITO.bluishGreen;

/** A slider labeled with TeX that shows its value, rewritten as the value changes. */
function texSlider(env: FigureEnv, words: string, tex: (v: number) => string, o: { min: number; max: number; step: number; value: number }, input: (v: number) => void): void {
  let shown = "";
  const show = (v: number) => {
    const t = tex(v);
    if (t !== shown) { shown = t; span.innerHTML = `${words} ${mathLabel(t)}`; }
  };
  const slider = addSlider(env, "", o, v => { input(v); show(v); });
  const span = slider.previousElementSibling as HTMLElement;
  show(o.value);
}

/** Green at the opacity `alpha` for the first half of FLASH units of time after a bin is counted (`age`), then fading out. */
function fade(age: number, alpha: number): string {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(GREEN.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${(alpha * Math.min(1, Math.max(0, 2 * (1 - age / FLASH)))).toFixed(3)})`;
}

export const poissonArrivals: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3.2";
  // The controls go above the canvas, so that the pipe, the box of calculations, and the key get the figure's whole width.
  controlsAbove(env);
  const o = { lambda: Number(env.params.lambda ?? 2), w: Number(env.params.w ?? 1), speed: Number(env.params.speed ?? SPEED) };
  // The state: the current time, the arrival times generated so far (up to `now`), the next bin to count, and the
  // histogram of the counts.
  let now = 0, times: number[] = [], next = 0, hist: number[] = [], total = 0;
  // The bins counted in the last FLASH units of time, which flash: each bin's number, its bar, and when it was counted.
  let flashes: { j: number; k: number; at: number }[] = [];
  // Start the counting over, keeping the arrivals (the dots) as they are.
  const resetCounts = () => {
    // The first bin to count is the first one that starts inside the pipe.
    next = Math.floor(-VIEW / o.w) + 1;
    hist = new Array(maxCount(o.lambda * o.w) + 1).fill(0);
    total = 0;
    flashes = [];
  };
  // Make new arrivals (a new process, for a new rate) and start the counting over.
  const reset = () => {
    // The pipe starts full: arrivals over the last VIEW units of time.
    now = 0;
    times = arrivals(o.lambda, -VIEW - MAX_W, 0);
    resetCounts();
  };
  const record = (k: number) => {
    const bar = Math.min(k, hist.length - 1);
    hist[bar]++;
    total++;
    return bar;
  };
  reset();

  texSlider(env, "Rate", v => `\\lambda = ${fixed(v, 1)}`, { min: 0.5, max: 8, step: 0.1, value: o.lambda }, v => { o.lambda = v; reset(); });
  texSlider(env, "Animation speed", v => `\\text{speed} = ${fixed(v, 1)}`, { min: 0.1, max: 4, step: 0.1, value: o.speed }, v => { o.speed = v; });
  texSlider(env, "Bin length (time)", v => `w = ${fixed(v)}`, { min: 0.25, max: 3, step: 0.05, value: o.w }, v => { o.w = v; resetCounts(); });
  addAnimation(env, dt => {
    const later = now + dt * o.speed;
    times.push(...arrivals(o.lambda, now, later));
    now = later;
    // A bin is counted once its front reaches the end of the pipe on the right, and flashes as it leaves.
    while (now - next * o.w >= VIEW) {
      flashes.push({ j: next, k: record(binCount(times, o.w, next)), at: now });
      next++;
    }
    flashes = flashes.filter(f => now - f.at < FLASH);
    times = times.filter(t => t > now - VIEW - MAX_W);
  }, undefined, { pauseButton: false });
  addButton(env, "Count 100 more bins", () => {
    for (let i = 0; i < 100; i++) record(poissonSample(o.lambda * o.w));
    env.redraw();
  });

  return () => {
    const s = env.scene;
    const mu = o.lambda * o.w;
    showCalc(env, [
      `\\text{mean } \\lambda w = (${fixed(o.lambda, 1)})(${fixed(o.w)}) = ${fixed(mu)}`,
      `\\text{bins counted: } ${total}`,
    ], "top-left");
    showKey(env, [
      { symbol: "■", color: BAR, label: "fraction of bins with <i>k</i> events" },
      { symbol: "▬", color: MARK, label: `Poisson ${texHTML(env, "P(X = k)")}` },
    ], "top-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4, env.calc, env.key);
    const tickFont = `${s.px(12)}px system-ui, sans-serif`;
    const countRoom = s.px(14) * 1.6, pipeH = Math.max(s.px(26), whole.h * 0.13);
    const pipeRect: Rect = { x: whole.x + 6, y: whole.y + countRoom, w: whole.w - 12, h: pipeH };
    // The pipe: times from now − VIEW (right) to now (left), so that the dots flow to the right.
    const pipe = new Plot2D(s, pipeRect, [0, VIEW], [0, 1]);
    const xOf = (t: number) => now - t;
    pipe.clipped(() => {
      const first = Math.floor((now - VIEW) / o.w) - 1, last = Math.ceil(now / o.w);
      for (let j = first; j <= last; j++) {
        const [a, b] = [xOf((j + 1) * o.w), xOf(j * o.w)];
        pipe.polygon([[a, 0], [b, 0], [b, 1], [a, 1]], j % 2 === 0 ? "rgba(0, 114, 178, 0.10)" : "rgba(0, 114, 178, 0.03)");
        pipe.segment([b, 0], [b, 1], GRID_COLOR, 1.5);
      }
      // The bins being counted, in green that fades.
      for (const f of flashes) {
        const [a, b] = [xOf((f.j + 1) * o.w), xOf(f.j * o.w)];
        pipe.polygon([[a, 0], [b, 0], [b, 1], [a, 1]], fade(now - f.at, 0.45));
      }
      for (const t of times) {
        const x = xOf(t);
        // Each dot at its own height, from its time, so that dots close in time stay apart.
        const y = 0.2 + 0.6 * ((Math.abs(Math.sin(t * 12.9898) * 43758.5453)) % 1);
        if (x >= 0 && x <= VIEW) pipe.dot(x, y, s.px(4), DOT);
      }
    });
    pipe.polygon([[0, 0], [VIEW, 0], [VIEW, 1], [0, 1]], "transparent", AXIS_COLOR, 1.5);
    // Each bin's count above it, for the bins whose middles are in the pipe and that have finished filling.
    s.ctx.textBaseline = "bottom";
    for (let j = Math.floor((now - VIEW) / o.w); j <= Math.floor(now / o.w); j++) {
      const mid = xOf((j + 0.5) * o.w);
      if (mid < 0.15 || mid > VIEW - 0.15 || (j + 1) * o.w > now) continue;
      s.haloText(String(binCount(times, o.w, j)), pipe.px(mid, 1)[0], pipeRect.y - 2, AXIS_COLOR, tickFont);
    }
    s.ctx.textBaseline = "top";
    s.haloText("new events", pipeRect.x, pipeRect.y + pipeH + 3, AXIS_COLOR, tickFont, "left");
    s.haloText("counted bins leave →", pipeRect.x + pipeRect.w, pipeRect.y + pipeH + 3, AXIS_COLOR, tickFont, "right");
    s.ctx.textBaseline = "alphabetic";

    // The histogram, and the Poisson probabilities beside it.
    const kMax = hist.length - 1;
    const probs = poissonBuckets(mu, kMax);
    const yTop = Math.min(1, 1.45 * Math.max(...probs));
    const top = pipeRect.y + pipeH + s.px(12) * 1.8 + s.px(10);
    const below = s.px(12) * 1.6 + s.px(15) * 1.7, left = s.px(40);
    const histRect: Rect = { x: whole.x + left, y: top, w: whole.w - left - 6, h: whole.y + whole.h - top - below };
    const h = new Plot2D(s, histRect, [-0.7, kMax + 0.7], [0, yTop]);
    const step = yTop > 0.5 ? 0.2 : yTop > 0.25 ? 0.1 : 0.05;
    s.ctx.textBaseline = "middle";
    for (let v = 0; v <= yTop + 1e-9; v += step) {
      h.segment([-0.7, v], [kMax + 0.7, v], GRID_COLOR, 1);
      s.haloText(fixed(v), histRect.x - 5, h.px(0, v)[1], AXIS_COLOR, tickFont, "right");
    }
    const kStep = kMax > 20 ? 5 : kMax > 10 ? 2 : 1;
    s.ctx.textBaseline = "top";
    // The last bar holds every count from kMax up.
    for (let k = 0; k <= kMax; k++) {
      if (k % kStep !== 0 && k !== kMax) continue;
      if (k !== kMax && kMax - k < kStep) continue;
      s.haloText(k === kMax ? `${k}+` : String(k), h.px(k, 0)[0], h.px(k, 0)[1] + 4, AXIS_COLOR, tickFont);
    }
    s.ctx.textBaseline = "alphabetic";
    h.segment([-0.7, 0], [kMax + 0.7, 0], AXIS_COLOR, 1.5);
    const [cx, cy] = h.px(kMax / 2, 0);
    s.labelAway({ text: "k", tex: "k" }, [[cx, cy + s.px(12) * 1.6, 0, 1]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    h.clipped(() => {
      for (let k = 0; k <= kMax; k++) {
        const frac = total ? hist[k] / total : 0;
        h.polygon([[k - 0.32, 0], [k + 0.32, 0], [k + 0.32, frac], [k - 0.32, frac]], BAR);
      }
      // The part that the bins just counted added to the top of each bar, in green that fades (at least 3 pixels tall).
      for (let k = 0; k <= kMax; k++) {
        const fresh = flashes.filter(f => f.k === k);
        if (!fresh.length || !total) continue;
        const span = flashSpan(hist[k] / total, fresh.length / total, h.px(0, 0)[1] - h.px(0, 1)[1], s.px(3));
        h.polygon([[k - 0.32, span.low], [k + 0.32, span.low], [k + 0.32, span.top], [k - 0.32, span.top]],
          fade(now - Math.max(...fresh.map(f => f.at)), 0.9));
      }
      for (let k = 0; k <= kMax; k++) h.segment([k - 0.42, probs[k]], [k + 0.42, probs[k]], MARK, 3.5);
    });
    s.finish();
  };
};

