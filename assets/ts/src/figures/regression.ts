// ╭───────────────────────────────────────────────────────────────╮
// │   Data points, their least squares line, and their correlation │
// ╰───────────────────────────────────────────────────────────────╯
// The reader drags data points (xᵢ, yᵢ) on a grid (they snap to it), and the figure works out what `show` names:
//
//   - line:         the least squares line y = a + b x, the line that makes the sum of the squared vertical distances
//                   from the points to it (the residuals, drawn as segments) the smallest, with that sum;
//   - covariance:   Cov = (1/n) Σ (xᵢ − x̄)(yᵢ − ȳ);
//   - correlation:  r = Cov / (σ_x σ_y), from −1 to 1.
//
// Params:
//   points:  the points at the start (default [[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]).
//   show:    any of line, covariance, correlation (default [line]).
//   snap:    the grid step that the points snap to (default 0.5).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect } from "./plot2d";
import { dragPoints } from "./plane_arrows";
import { Widget, showCalc, steadyTex, texColor, showReadout } from "./widget";

const POINT = OKABE_ITO.blue, LINE = OKABE_ITO.orange, RESIDUAL = OKABE_ITO.vermillion;
export type Show = "line" | "covariance" | "correlation";

export interface Fit {
  meanX: number; meanY: number;
  /** The covariance and the variances, dividing by n. */
  cov: number; varX: number; varY: number;
  /** The least squares line y = a + b x (null when every x is the same). */
  a: number | null; b: number | null;
  /** The sum of the squared residuals (null without a line). */
  sse: number | null;
  /** The correlation (null when either variance is 0). */
  r: number | null;
}

export function fit(points: [number, number][]): Fit {
  const n = points.length;
  const meanX = points.reduce((s, p) => s + p[0], 0) / n, meanY = points.reduce((s, p) => s + p[1], 0) / n;
  const cov = points.reduce((s, p) => s + (p[0] - meanX) * (p[1] - meanY), 0) / n;
  const varX = points.reduce((s, p) => s + (p[0] - meanX) ** 2, 0) / n, varY = points.reduce((s, p) => s + (p[1] - meanY) ** 2, 0) / n;
  const b = varX > 1e-12 ? cov / varX : null;
  const a = b === null ? null : meanY - b * meanX;
  const sse = a === null || b === null ? null : points.reduce((s, p) => s + (p[1] - (a + b * p[0])) ** 2, 0);
  const r = varX > 1e-12 && varY > 1e-12 ? cov / Math.sqrt(varX * varY) : null;
  return { meanX, meanY, cov, varX, varY, a, b, sse, r };
}

const d2 = (v: number) => v.toFixed(2).replace(/^-0\.00$/, "0.00");

/** The lines of TeX for what `show` names. */
export function fitLines(f: Fit, show: Show[]): string[] {
  const lines: string[] = [];
  if (show.includes("line")) {
    if (f.a === null || f.b === null) lines.push("\\text{every } x_i \\text{ is the same, so no line } y = a + b x \\text{ fits}");
    else {
      const sign = f.b < 0 ? "-" : "+";
      // a and b keep room for 2 digits before the point, so that the line holds still while the reader drags.
      lines.push(`y = a + b x = ${steadyTex(d2(f.a), "88.88")} ${sign} ${steadyTex(d2(Math.abs(f.b)), "88.88")} x`);
      lines.push(`\\sum_{i} \\bigl(y_i - (a + b x_i)\\bigr)^2 = ${d2(f.sse!)}`);
    }
  }
  if (show.includes("covariance")) lines.push(`\\operatorname{Cov} = \\frac{1}{n} \\sum_{i} (x_i - \\bar{x})(y_i - \\bar{y}) = ${d2(f.cov)}`);
  if (show.includes("correlation")) {
    lines.push(f.r === null ? "r = \\frac{\\operatorname{Cov}}{\\sigma_x \\sigma_y} \\text{ is undefined, since } \\sigma_x \\sigma_y = 0" : `r = \\frac{\\operatorname{Cov}}{\\sigma_x \\sigma_y} = \\frac{${d2(f.cov)}}{(${d2(Math.sqrt(f.varX))})(${d2(Math.sqrt(f.varY))})} = ${d2(f.r)}`);
  }
  return lines;
}

export const regression: Widget = env => {
  const p = env.params;
  const show = (Array.isArray(p.show) ? p.show : ["line"]).filter((v): v is Show => ["line", "covariance", "correlation"].includes(v as string));
  const start = ((p.points as number[][] | undefined) ?? [[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]);
  const pts: Record<string, [number, number]> = Object.fromEntries(start.map((q, i) => [String(i), [Number(q[0]), Number(q[1])] as [number, number]]));
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-0.5, 6.5], [-0.5, 6.5]);
  dragPoints(env, () => plot, pts, Number(p.snap ?? 0.5));

  return () => {
    const s = env.scene;
    const points = Object.values(pts);
    const f = fit(points);
    showCalc(env, fitLines(f, show).map(l => (l.startsWith("y =") ? texColor(LINE, l) : l.startsWith("\\sum") ? texColor(RESIDUAL, l) : l)), "top-left");
    showReadout(env, "");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    plot = new Plot2D(s, rect, [-0.5, 6.5], [-0.5, 6.5]);
    plot.axes({ xStep: 1, yStep: 1, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    if (show.includes("line") && f.a !== null && f.b !== null) {
      const { a, b } = f;
      plot.clipped(() => {
        for (const [x, y] of points) plot.segment([x, y], [x, a + b * x], RESIDUAL, 2, [4, 3]);
        plot.segment([-1, a - b], [8, a + 8 * b], LINE, 2.5);
      });
    }
    if (show.includes("covariance") || show.includes("correlation")) {
      // The means, as faint lines: a point up and to the right of both, or down and to the left of both, adds to the
      // covariance.
      plot.segment([f.meanX, -1], [f.meanX, 8], "rgba(95, 99, 104, 0.6)", 1.25, [6, 4]);
      plot.segment([-1, f.meanY], [8, f.meanY], "rgba(95, 99, 104, 0.6)", 1.25, [6, 4]);
      const [mx, my] = plot.px(f.meanX, 6.3);
      s.labelAway({ text: "x̄", tex: "\\bar{x}" }, [[mx, my, 1, 0]], "#5f6368", `${s.px(15)}px serif`, 4);
      const [nx, ny] = plot.px(6.3, f.meanY);
      s.labelAway({ text: "ȳ", tex: "\\bar{y}" }, [[nx, ny, 0, -1]], "#5f6368", `${s.px(15)}px serif`, 4);
    }
    for (const [x, y] of points) plot.dot(x, y, 6, POINT);
    s.finish();
  };
};
