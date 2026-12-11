// ╭───────────────────────────────────────────────────────────────╮
// │   Numbers as points that the reader drags, and their mean      │
// ╰───────────────────────────────────────────────────────────────╯
// Each number of a list is a point, at the height of its value, over its place in the list (1, 2, 3, …). The reader
// drags the points up and down (they snap to whole numbers), and a dotted line across the plot marks the mean, with
// its value beside it. The box works out the mean from the numbers, as data_summary.ts does with `words`.
//
// Params:
//   data:  the numbers at the start (default [2, 4, 9]).
//   max:   the top of the plot; the points go from 0 to `max` (default 10).
//   snap:  the step that the values snap to (default 1).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { add, div, fraction } from "../matrix/fraction";
import { decimalText, exactTex, toNumber } from "./exact";
import { snapTo } from "./plane_arrows";
import { Plot2D, canvasRect } from "./plot2d";
import { pointGap, Widget, fixed, showCalc, steadyTex, texColor, texNumber, showReadout } from "./widget";

// In the order of the color guide (/style-guide/color/): the numbers in blue, and their mean in vermillion. The box
// writes them in the same colors, and the rest of it in black.
const POINT = OKABE_ITO.blue, MEAN = OKABE_ITO.vermillion;
const STEM = "rgba(0, 114, 178, 0.35)";

/** The mean of the numbers: exactly ("=") when it ends within 2 decimals, and otherwise rounded to 2 decimals ("≈"). */
export function meanValue(values: number[]): { exact: boolean; value: string } {
  const m = div(values.map(v => fraction(v)).reduce(add, fraction(0)), fraction(values.length));
  const d = decimalText(m, 2);
  return d !== null ? { exact: true, value: d } : { exact: false, value: fixed(toNumber(m), 2) };
}

/**
 * The mean of the numbers, worked out in one line of TeX: mean(2, 4, 9) = (2 + 4 + 9)/3 = 15/3 = 5. Each number is
 * written by `number` and the mean by `mean` (in their colors in the plot); "mean(…)" is in the mean's color too.
 */
export function meanCalc(values: number[], number: (t: string) => string = t => t, mean: (t: string) => string = t => t, largest?: number): string {
  const xs = values.map(v => fraction(v));
  const n = values.length;
  const total = xs.reduce(add, fraction(0));
  // With `largest`, each number keeps the room of the largest value, and the sum n times it, so that the line holds
  // still while the reader drags (see `steadyTex`).
  const room = (t: string, max: number) => (largest === undefined ? t : steadyTex(t, exactTex(fraction(max))));
  // \mathpunct keeps the space after a colored comma, which TeX otherwise sets as a plain symbol.
  const list = xs.map(x => number(room(exactTex(x), largest ?? 0))).join(`\\mathpunct{${mean(",")}} `);
  const sum = xs.map(x => number(room(exactTex(x), largest ?? 0))).join(" + ");
  const { exact, value } = meanValue(values);
  return `${mean("\\operatorname{mean}(")}${list}${mean(")")} = \\frac{${sum}}{${n}} = \\frac{${room(exactTex(total), n * (largest ?? 0))}}{${n}} ${exact ? "=" : "\\approx"} ${mean(texNumber(value))}`;
}

/** The label of the mean's line, with the value written as in the box: "mean = 5", or "mean ≈ 5.33". */
export function meanLabel(values: number[]): { text: string; tex: string } {
  const { exact, value } = meanValue(values);
  return { text: `mean ${exact ? "=" : "≈"} ${value}`, tex: `\\text{mean} ${exact ? "=" : "\\approx"} ${texNumber(value)}` };
}

export const meanPoints: Widget = env => {
  const p = env.params;
  const values = (Array.isArray(p.data) ? p.data : [2, 4, 9]).map(Number);
  const top = Number(p.max ?? 10), snap = Number(p.snap ?? 1);
  const n = values.length;
  const xRange: [number, number] = [0.3, n + 0.7], yRange: [number, number] = [-0.4, top + 0.6];
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, xRange, yRange);

  // Dragging moves a point up and down only: its place in the list stays.
  enableDrag<number>(env.canvas, {
    pick: (px, py) => {
      let best: number | null = null, bestD = 20;
      values.forEach((v, i) => {
        const [hx, hy] = plot.px(i + 1, v);
        const d = Math.hypot(px - hx, py - hy);
        if (d <= bestD) { best = i; bestD = d; }
      });
      return best;
    },
    move: (i, _px, py) => {
      const [, y] = plot.fromPx(0, py);
      const next = Math.max(0, Math.min(top, snapTo(y, snap)));
      if (next === values[i]) return;
      values[i] = next;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    showCalc(env, [`\\displaystyle ${meanCalc(values, t => texColor(POINT, t), t => texColor(MEAN, t), top)}`], "top-left");
    showReadout(env, "");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    plot = new Plot2D(s, canvasRect(s, 4, env.calc), xRange, yRange);
    // No ticks on the x-axis: the places 1, 2, 3 under the points would read as more numbers of the list.
    plot.axes({ xStep: n + 1, yStep: top > 12 ? 2 : 1 });
    values.forEach((v, i) => plot.segment([i + 1, 0], [i + 1, v], STEM, 3));
    // The mean, as a dotted line across the plot, with its value at the right end.
    const m = values.reduce((a, v) => a + v, 0) / n;
    s.ctx.lineCap = "round";
    plot.segment([xRange[0], m], [xRange[1], m], MEAN, 2.5, [0.1, 6]);
    s.ctx.lineCap = "butt";
    // Centered above (or below) the line, far enough from the right edge that all of it is on the canvas (a MathJax
    // label is a little wider than the plain text measured here, hence the room to spare).
    const label = meanLabel(values), font = `${s.px(16)}px serif`;
    s.ctx.font = s.font(font);
    const half = s.ctx.measureText(label.text).width * 0.6;
    const [, ey] = plot.px(xRange[1], m);
    const lx = plot.rect.x + plot.rect.w - half - s.px(6);
    s.labelAway(label, [[lx, ey, 0, -1], [lx, ey, 0, 1]], MEAN, font, 5);
    values.forEach((v, i) => {
      plot.dot(i + 1, v, 7, POINT);
      const [x, y] = plot.px(i + 1, v);
      plot.label({ text: String(v), tex: String(v) }, i + 1, v, POINT, [[x, y, 0, -1], [x, y, 1, 0], [x, y, -1, 0], [x, y, 0, 1]], pointGap(s, 7));
    });
    s.finish();
  };
};
