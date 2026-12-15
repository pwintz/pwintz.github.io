// ╭───────────────────────────────────────────────────────────────╮
// │   Data points, their least squares line, and their correlation │
// ╰───────────────────────────────────────────────────────────────╯
// The reader drags data points, labeled (x₁, y₁), (x₂, y₂), …, on a grid (they snap to it), and the figure works out what
// `show` names:
//
//   - line:         the least squares line y = a + b x (labeled so), the line that makes the sum of the squared vertical distances
//                   from the points to it (the residuals, drawn as segments) the smallest, with that sum;
//   - covariance:   Cov = (1/n) Σ (xᵢ − x̄)(yᵢ − ȳ);
//   - correlation:  r = Cov / (σ_x σ_y), from −1 to 1;
//   - interpolant:  the polynomial p of degree at most n − 1 through all n points (none when two points share an x but
//                   not a y), whose squared errors add up to 0, for comparing interpolation with regression.
//
// Params:
//   points:  the points at the start (default [[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]).
//   show:    any of line, covariance, correlation, interpolant (default [line]).
//   snap:    the grid step that the points snap to (default 0.5).
//   notation: data (default), with r, Cov, σ_x, σ_y, x̄, and ȳ, or random-variables, with ρ(X, Y), Cov(X, Y), σ_X, σ_Y,
//            μ_X, and μ_Y, for the coordinates X and Y of a point chosen at random from the data, each point equally
//            likely (as in the undergraduate definitions of covariance and correlation).

import { OKABE_ITO } from "../common/scene3d";
import { lagrange } from "./interpolation";
import { Plot2D, canvasRect } from "./plot2d";
import { dragPoints } from "./plane_arrows";
import { Widget, showCalc, steadyTex, texColor, showReadout } from "./widget";

// The line is in the figure ink, so that the residuals take the second color of the palette and the interpolant the third.
const POINT = OKABE_ITO.blue, LINE = "#2f3542", RESIDUAL = OKABE_ITO.vermillion, INTERPOLANT = OKABE_ITO.bluishGreen;
export type Show = "line" | "covariance" | "correlation" | "interpolant";
export type Notation = "data" | "random-variables";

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
  /** Whether a function passes through every point (no two points share an x but not a y). */
  interpolates: boolean;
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
  return { meanX, meanY, cov, varX, varY, a, b, sse, r, interpolates: interpolant(points) !== null };
}

/**
 * The polynomial of degree at most n − 1 through the points (a point listed twice counts once), or null if two points
 * have the same x and different y's, since then no function passes through both.
 */
export function interpolant(points: [number, number][]): ((x: number) => number) | null {
  const xs: number[] = [], ys: number[] = [];
  for (const [x, y] of points) {
    const i = xs.findIndex(u => Math.abs(u - x) < 1e-12);
    if (i < 0) { xs.push(x); ys.push(y); } else if (Math.abs(ys[i] - y) > 1e-12) return null;
  }
  return x => lagrange(xs, ys, x);
}

/**
 * The part of the line y = a + b x inside the square [lo, hi]², as the x's where it comes in and goes out, or null if it
 * misses the square.
 */
export function visibleRange(a: number, b: number, lo: number, hi: number): [number, number] | null {
  let x0 = lo, x1 = hi;
  if (Math.abs(b) > 1e-12) {
    const [u, v] = [(lo - a) / b, (hi - a) / b].sort((m, n) => m - n);
    x0 = Math.max(x0, u); x1 = Math.min(x1, v);
  } else if (a < lo || a > hi) return null;
  return x0 < x1 ? [x0, x1] : null;
}

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
/** The label of the data point with index i (from 0): (x₁, y₁) for the first. */
export function pointName(i: number): { text: string; tex: string } {
  const k = String(i + 1);
  const sub = k.replace(/\d/g, d => SUBSCRIPTS[Number(d)]);
  return { text: `(x${sub}, y${sub})`, tex: `(x_{${k}}, y_{${k}})` };
}

const d2 = (v: number) => v.toFixed(2).replace(/^-0\.00$/, "0.00");

/**
 * The lines of TeX for what `show` names, in the notation for data or for random variables, with the residuals and the
 * interpolant p in their colors (the rest in the figure ink).
 */
export function fitLines(f: Fit, show: Show[], notation: Notation = "data"): string[] {
  const rv = notation === "random-variables";
  const lines: string[] = [];
  if (show.includes("interpolant")) {
    lines.push(f.interpolates
      ? `\\sum_{i} \\bigl(y_i - ${texColor(INTERPOLANT, "p")}(x_i)\\bigr)^2 = 0.00`
      : `\\text{two points share an } x \\text{, so no function } ${texColor(INTERPOLANT, "p")} \\text{ passes through both}`);
  }
  if (show.includes("line")) {
    if (f.a === null || f.b === null) lines.push("\\text{every } x_i \\text{ is the same, so no line } y = a + b x \\text{ fits}");
    else {
      const sign = f.b < 0 ? "-" : "+";
      // a and b keep room for 2 digits before the point, so that the line holds still while the reader drags.
      lines.push(`y = a + b x = ${steadyTex(d2(f.a), "88.88")} ${sign} ${steadyTex(d2(Math.abs(f.b)), "88.88")} x`);
      lines.push(`\\sum_{i} \\bigl(${texColor(RESIDUAL, "y_i - (a + b x_i)")}\\bigr)^2 = ${d2(f.sse!)}`);
    }
  }
  if (show.includes("covariance")) {
    lines.push(rv
      ? `\\operatorname{Cov}(X, Y) = \\mathbb{E}[(X - \\mu_X)(Y - \\mu_Y)] = ${d2(f.cov)}`
      : `\\operatorname{Cov} = \\frac{1}{n} \\sum_{i} (x_i - \\bar{x})(y_i - \\bar{y}) = ${d2(f.cov)}`);
  }
  if (show.includes("correlation")) {
    const [r, cov, sx, sy] = rv ? ["\\rho(X, Y)", "\\operatorname{Cov}(X, Y)", "\\sigma_X", "\\sigma_Y"] : ["r", "\\operatorname{Cov}", "\\sigma_x", "\\sigma_y"];
    const def = `${r} = \\frac{${cov}}{${sx} ${sy}}`;
    lines.push(f.r === null ? `${def} \\text{ is undefined, since } ${sx} ${sy} = 0` : `${def} = \\frac{${d2(f.cov)}}{(${d2(Math.sqrt(f.varX))})(${d2(Math.sqrt(f.varY))})} = ${d2(f.r)}`);
  }
  return lines;
}

export const regression: Widget = env => {
  const p = env.params;
  const show = (Array.isArray(p.show) ? p.show : ["line"]).filter((v): v is Show => ["line", "covariance", "correlation", "interpolant"].includes(v as string));
  const notation: Notation = p.notation === "random-variables" ? "random-variables" : "data";
  const start = ((p.points as number[][] | undefined) ?? [[1, 1], [2, 3], [3, 2], [4, 4], [5, 5]]);
  const pts: Record<string, [number, number]> = Object.fromEntries(start.map((q, i) => [String(i), [Number(q[0]), Number(q[1])] as [number, number]]));
  const LO = -0.5, HI = 6.5;
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [LO, HI], [LO, HI]);
  dragPoints(env, () => plot, pts, Number(p.snap ?? 0.5));

  return () => {
    const s = env.scene;
    const points = Object.values(pts);
    const f = fit(points);
    showCalc(env, fitLines(f, show, notation), "top-left");
    showReadout(env, "");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    plot = new Plot2D(s, rect, [LO, HI], [LO, HI]);
    plot.axes({ xStep: 1, yStep: 1, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    if (show.includes("line") && f.a !== null && f.b !== null) {
      const { a, b } = f;
      plot.clipped(() => {
        // Labels keep clear of the residuals and the line.
        for (const [x, y] of points) plot.path([[x, y], [x, a + b * x]], RESIDUAL, 2, [4, 3], true);
        plot.path([[-1, a - b], [8, a + 8 * b]], LINE, 2.5, [], true);
      });
    }
    const poly = show.includes("interpolant") ? interpolant(points) : null;
    if (poly) {
      plot.clipped(() => plot.path(Array.from({ length: 601 }, (_, i) => {
        const x = -0.5 + (7 * i) / 600;
        return [x, poly(x)] as [number, number];
      }), INTERPOLANT, 2.5, [], true));
    }
    if (show.includes("covariance") || show.includes("correlation")) {
      // The means, as faint lines: a point up and to the right of both, or down and to the left of both, adds to the
      // covariance.
      plot.segment([f.meanX, -1], [f.meanX, 8], "rgba(95, 99, 104, 0.6)", 1.25, [6, 4]);
      plot.segment([-1, f.meanY], [8, f.meanY], "rgba(95, 99, 104, 0.6)", 1.25, [6, 4]);
      const [mx, my] = plot.px(f.meanX, 6.3);
      s.labelAway(notation === "data" ? { text: "x̄", tex: "\\bar{x}" } : { text: "μ_X", tex: "\\mu_X" }, [[mx, my, 1, 0]], "#5f6368", `${s.px(15)}px serif`, 4);
      const [nx, ny] = plot.px(6.3, f.meanY);
      s.labelAway(notation === "data" ? { text: "ȳ", tex: "\\bar{y}" } : { text: "μ_Y", tex: "\\mu_Y" }, [[nx, ny, 0, -1]], "#5f6368", `${s.px(15)}px serif`, 4);
    }
    const DOT = 6;
    for (const [x, y] of points) {
      plot.dot(x, y, DOT, POINT);
      // The labels keep clear of the other dots, too.
      const [px, py] = plot.px(x, y);
      s.avoidSegment(px - DOT, py, px + DOT, py);
      s.avoidSegment(px, py - DOT, px, py + DOT);
    }
    // The line's label, on either side of the line, near where it leaves the plot on the right (or farther in, if
    // a dot or the residuals are in the way there).
    const seen = show.includes("line") && f.a !== null && f.b !== null ? visibleRange(f.a, f.b, LO, HI) : null;
    if (seen) {
      const { a, b } = f as { a: number; b: number };
      const anchors = [0.85, 0.7, 0.55, 0.15].flatMap(t => {
        const x = seen[0] + t * (seen[1] - seen[0]);
        const [px, py] = plot.px(x, a + b * x);
        // Diagonally away from the line, so that the label's corner nearest the line is the one that keeps the gap and
        // the rest of the label is farther from it: up and to the left of a line that rises, up and to the right of one
        // that falls, and the other way below it.
        const up: [number, number] = b >= 0 ? [-Math.SQRT1_2, -Math.SQRT1_2] : [Math.SQRT1_2, -Math.SQRT1_2];
        return [[px, py, up[0], up[1]], [px, py, -up[0], -up[1]]] as [number, number, number, number][];
      });
      plot.label({ text: "y = a + bx", tex: "y = a + b x" }, 0, 0, LINE, anchors, 4);
    }
    points.forEach(([x, y], i) => plot.pointLabel(pointName(i), x, y, POINT, DOT));
    s.finish();
  };
};
