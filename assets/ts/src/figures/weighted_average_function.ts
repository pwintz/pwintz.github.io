// ╭───────────────────────────────────────────────────────────────╮
// │        The weighted average of a function on an interval        │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots over [0, 4]: a weight function w ≥ 0, and below it a function f, drawn thicker and darker where w is larger,
// with a line at the weighted average of f. The reader drags each curve up and down at the whole numbers. A box below the
// plots gives the weighted average, ∫ w f / ∫ w, or says that it is undefined where w is 0 everywhere.
//
// Params (all optional):
//   w, f:  the heights of the two curves at 0, 1, 2, 3, and 4 at the start.

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
import { fitHeight } from "./animation";
import { integrate } from "./functions";
import { INK, clamp, roundTo } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D } from "./plot2d";
import { Widget, fixed, showCalc, texColor } from "./widget";

const END = 4, TOP = 3, DOT = 6.5;
const W = OKABE_ITO.vermillion, F = OKABE_ITO.blue, AVERAGE = OKABE_ITO.bluishGreen;

/**
 * A smooth function through the points (0, ys[0]), (1, ys[1]), …, that between two points stays between their heights
 * (so that it is never negative if the heights aren't): cubic pieces with the slopes of Fritsch and Carlson.
 */
export function smoothThrough(ys: number[]): (x: number) => number {
  const d = ys.slice(1).map((y, i) => y - ys[i]), n = d.length;
  const slope = ys.map((_, i) => {
    if (i === 0) return d[0];
    if (i === n) return d[n - 1];
    return d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  });
  return x => {
    const i = clamp(Math.floor(x), 0, n - 1), t = x - i, u = 1 - t;
    return ys[i] * (1 + 2 * t) * u * u + slope[i] * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - slope[i + 1] * t * t * u;
  };
}

/** ∫ w f and ∫ w over [0, 4], and their quotient (NaN if w is 0 everywhere). */
export function weightedMean(w: number[], f: number[]): { top: number; bottom: number; mean: number } {
  const wx = smoothThrough(w), fx = smoothThrough(f);
  const top = integrate(x => wx(x) * fx(x), 0, END), bottom = integrate(wx, 0, END);
  return { top, bottom, mean: bottom > 1e-9 ? top / bottom : NaN };
}

export const weightedAverageFunction: Widget = env => {
  const heights = (v: unknown, fallback: number[]) => (Array.isArray(v) && v.length === END + 1 ? v.map(Number) : fallback);
  const ys = { w: heights(env.params.w, [0.4, 0.7, 1.4, 2.4, 1.2]), f: heights(env.params.f, [2.5, 1.4, 0.6, 1.5, 2.6]) };
  let plots: { w: Plot2D; f: Plot2D } | null = null;

  enableDrag<{ curve: "w" | "f"; i: number }>(env.canvas, {
    pick: (px, py) => {
      if (!plots) return null;
      for (const curve of ["w", "f"] as const) {
        const { rect: r } = plots[curve];
        if (py < r.y - 10 || py > r.y + r.h + 10) continue;
        const i = Math.round(plots[curve].fromPx(px, 0)[0]);
        return i >= 0 && i <= END && Math.abs(plots[curve].px(i, 0)[0] - px) < 24 ? { curve, i } : null;
      }
      return null;
    },
    move: ({ curve, i }, _, py) => {
      ys[curve][i] = clamp(roundTo(plots![curve].fromPx(0, py)[1], 0.05), 0, TOP);
      env.redraw();
    },
  });

  return () => {
    const { top, bottom, mean } = weightedMean(ys.w, ys.f), defined = !Number.isNaN(mean);
    const ends = `_{0}^{${END}}`, w = texColor(W, "w(x)"), f = texColor(F, "f(x)");
    showCalc(env, [
      `\\displaystyle \\frac{\\int${ends} ${w} \\, ${f} \\, \\dx}{\\int${ends} ${w} \\, \\dx} \\approx \\frac{${fixed(top)}}{${fixed(bottom)}} `
        + (defined ? `\\approx ${texColor(AVERAGE, fixed(mean))}` : texColor(DARK_RED, "\\text{ is undefined}")),
    ], "bottom-left");

    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const text = s.px(15), small = s.px(12), title = text * 2, ticks = small * 1.8, h = clamp(s.width * 0.24, 100, 150);
    if (fitHeight(env, s.width, 4 + 2 * (title + h + ticks) + (env.calc.hidden ? 0 : env.calc.offsetHeight + 14), s.height)) { env.redraw(); return; }
    const x = small * 2.2, plot = (i: number) => new Plot2D(s, { x, y: 4 + title + i * (title + h + ticks), w: s.width - x - 16, h }, [-0.12, END + 0.12], [0, TOP * 1.06]);
    plots = { w: plot(0), f: plot(1) };
    const ctx = s.ctx, tickFont = `${small}px system-ui, sans-serif`, bold = `bold ${text}px system-ui, sans-serif`;
    const write = (words: string, px: number, py: number, color: string, font: string, align: CanvasTextAlign = "center") => {
      ctx.textBaseline = "middle";
      s.haloText(words, px, py, color, font, align);
      ctx.textBaseline = "alphabetic";
    };
    const axes = (p: Plot2D, header: string, name: string, color: string) => {
      const { rect: r, xRange: [x0, x1], yRange: [, y1] } = p;
      for (let q = 1; q <= TOP; q++) { p.segment([x0, q], [x1, q], GRID_COLOR, 1); write(String(q), r.x - 5, p.px(0, q)[1], AXIS_COLOR, tickFont, "right"); }
      for (let q = 0; q <= END; q++) { p.segment([q, 0], [q, y1], GRID_COLOR, 1); write(String(q), p.px(q, 0)[0], r.y + r.h + small * 0.95, AXIS_COLOR, tickFont); }
      p.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
      p.segment([x0, 0], [x0, y1], AXIS_COLOR, 1.5);
      write(header, r.x + r.w / 2, r.y - title * 0.55, INK, bold);
      s.labelAway({ text: name, tex: name }, [[r.x, r.y - title * 0.5, 1, 0]], color, `${text}px serif`, 0);
    };
    const along = (y: (x: number) => number) => Array.from({ length: 241 }, (_, k) => [(END * k) / 240, y((END * k) / 240)] as [number, number]);
    const wx = smoothThrough(ys.w), fx = smoothThrough(ys.f), most = Math.max(...ys.w, 1e-9);

    // The weight function.
    axes(plots.w, "Weight", "w(x)", W);
    const wPts = along(wx);
    plots.w.polygon([[0, 0], ...wPts, [END, 0]], "rgba(213, 94, 0, 0.2)");
    plots.w.path(wPts, W, 2.5);

    // The function, thicker and darker where its values count more.
    axes(plots.f, "Function", "f(x)", F);
    const fPts = along(fx);
    for (let k = 0; k + 4 < fPts.length; k += 4) {
      const share = wx(fPts[k + 2][0]) / most;
      ctx.globalAlpha = 0.25 + 0.75 * share;
      plots.f.path(fPts.slice(k, k + 5), F, 2 + 7 * share);
    }
    ctx.globalAlpha = 1;
    if (defined) {
      const [, y] = plots.f.px(0, mean), r = plots.f.rect;
      plots.f.segment([plots.f.xRange[0], mean], [plots.f.xRange[1], mean], AVERAGE, 2.5, [7, 4]);
      // The label goes over the line where the graph of f is farthest from it.
      const spots = [0.75, 1, 1.5, 2, 2.5, 3, 3.25], far = (q: number) => Math.min(...[-0.5, -0.25, 0, 0.25, 0.5].map(e => Math.abs(fx(q + e) - mean - 0.25)));
      const spot = spots.reduce((best, q) => (far(q) > far(best) + 0.02 ? q : best));
      write(`weighted average ${fixed(mean)}`, clamp(plots.f.px(spot, 0)[0], r.x + text * 6, r.x + r.w - text * 6), y - text * 0.85, "#00674A", bold);
    }
    for (const [p, heights, color] of [[plots.w, ys.w, W], [plots.f, ys.f, F]] as const) heights.forEach((y, i) => p.dot(i, y, DOT, color));
    for (const p of [plots.w, plots.f]) write("↕ Drag", p.rect.x + p.rect.w, p.rect.y - title * 0.5, AXIS_COLOR, tickFont, "right");
    s.finish();
  };
};
