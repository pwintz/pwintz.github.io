// ╭───────────────────────────────────────────────────────────────╮
// │   The set {1/n : n ≥ 1} on the real line, with a zoom at 0      │
// ╰───────────────────────────────────────────────────────────────╯
// The points 1/n as dots on the real line, labeled where there is room, and 0, which is not in the set, as a hollow
// dot. The points crowd together toward 0, so a slider zooms in on 0: at every scale, there are more points of the set
// between 0 and the points in view.
//
// Params (all optional):
//   name:      (TeX) the set's name, beside 0 (default S).
//   max_zoom:  the largest zoom, as a power of 10 (default 2, for a factor of 100, past which the dots in
//              view run together).

import { OKABE_ITO, tickLabel, ticks } from "../common/scene3d";
import { addMathSlider, begin2D } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect, stepFor } from "./plot2d";
import { Widget, controlsAbove, pointGap } from "./widget";

const SET = OKABE_ITO.blue, NOT_IN_SET = "#000";
const RADIUS = 4.5;
// The part of the line in view before zooming, which keeps 0 at the same place on the canvas at every zoom.
const VIEW: [number, number] = [-0.13, 1.16];

/**
 * The indices n of the points 1/n to draw, from the largest point at most `max` down toward 0: every point, until they
 * are closer than `gap` together, and then points about `gap` apart, down to `gap` from 0. (With a gap below a pixel,
 * the points left out would only cover the ones drawn.)
 */
export function drawnIndices(max: number, gap: number): number[] {
  const out: number[] = [];
  let n = Math.max(1, Math.ceil(1 / max - 1e-9));
  while (1 / n > gap) {
    out.push(n);
    n = Math.max(n + 1, Math.ceil(1 / (1 / n - gap)));
  }
  return out;
}

/**
 * The indices n of the points 1/n to label, at least `gap` from each other and from 0. Round indices (1, 2, 5, 10, 20,
 * …, then the other multiples of powers of 10) go first, so that the labels stay put while the reader zooms.
 */
export function labeledIndices(max: number, gap: number): number[] {
  const least = Math.max(1, Math.ceil(1 / max - 1e-9)), most = Math.floor(1 / gap + 1e-9);
  const placed: number[] = [];
  const place = (n: number) => {
    if (n >= least && n <= most && placed.every(m => Math.abs(1 / m - 1 / n) >= gap)) placed.push(n);
  };
  const powers: number[] = [];
  for (let p = 1; p <= most; p *= 10) powers.push(p);
  for (const digits of [[1, 2, 5], [3, 4, 6, 7, 8, 9]]) for (const p of powers) for (const d of digits) place(d * p);
  // Then the others, from the largest point on, while neighboring points are far enough apart to have room for a label.
  for (let n = least; n <= most && 1 / n - 1 / (n + 1) >= gap / 4; n++) place(n);
  return placed.sort((a, b) => a - b);
}

/** A zoom factor for the slider, to two significant digits, such as 1, 3.2, or 450. */
export const zoomText = (power: number): string => String(Number((10 ** power).toPrecision(2)));

export const reciprocals: Widget = env => {
  const name = String(env.params.name ?? "S");
  let power = 0;
  controlsAbove(env);
  const slider = addMathSlider(env, d => `\\text{Zoom: } ${zoomText(d)}\\times`,
    { min: 0, max: Number(env.params.max_zoom ?? 2), step: 0.01, value: power }, d => { power = d; });
  slider.parentElement!.classList.add("dict-figure__slider--wide");
  slider.setAttribute("aria-label", "Zoom in on 0");

  return () => {
    const s = begin2D(env), scale = 10 ** power;
    const [x0, x1] = VIEW.map(x => x / scale);
    const pl = new Plot2D(s, canvasRect(s, 4), [x0, x1], [-0.65, 1]);
    const unit = pl.rect.w / (x1 - x0);

    // The real line, with ticks and their numbers below it (0 has its own label, which they keep clear of).
    pl.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
    const font = `${s.px(12)}px system-ui, sans-serif`, step = stepFor(x1 - x0);
    for (const t of ticks(x0, x1, step)) {
      const [px, py] = pl.px(t, 0);
      if (px < pl.px(0, 0)[0] + Math.max(s.px(46), 56) || px > pl.rect.x + pl.rect.w - s.px(16)) continue;
      pl.segment(pl.fromPx(px, py - 7), pl.fromPx(px, py + 7), AXIS_COLOR, 1.25);
      s.haloText(tickLabel(t, step), px, py + s.px(20), AXIS_COLOR, font);
    }
    const [ex, ey] = pl.px(x1, 0);
    pl.label({ text: "ℝ", tex: "\\reals" }, x1, 0, AXIS_COLOR, [[ex - s.px(9), ey, 0, -1]], 8);

    for (const n of drawnIndices(x1, 0.5 / unit)) pl.dot(1 / n, 0, RADIUS, SET);
    for (const n of labeledIndices(x1 - s.px(32) / unit, s.px(38) / unit)) {
      pl.label({ text: `1/${n}`, tex: n === 1 ? "1" : `\\frac{1}{${n}}` }, 1 / n, 0, SET, [[...pl.px(1 / n, 0), 0, -1]], pointGap(s, RADIUS));
    }
    // 0, over the points that crowd against it.
    pl.dot(0, 0, RADIUS + 1, NOT_IN_SET, true);
    pl.label({ text: `0 ∉ ${name}`, tex: `0 \\notin ${name}` }, 0, 0, NOT_IN_SET, [[...pl.px(0, 0), 0, 1]], pointGap(s, RADIUS + 1));

    s.finish();
  };
};
