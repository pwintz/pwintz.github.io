// ╭───────────────────────────────────────────────────────────────╮
// │          The kernel of a 2 × 2 matrix: the x with Ax = 0        │
// ╰───────────────────────────────────────────────────────────────╯
// In the style of the eigenvalue visualizer (eigen/visualizer.ts): the reader drags a vector x in the plane, and the
// figure draws Ax from the origin too. The kernel N(A) of the singular matrix A is a dashed line through the origin;
// x moves smoothly, but snaps onto the line when it comes close, so it can land on it exactly, and there Ax shrinks to the
// zero vector. The line through x
// parallel to the kernel (x + N(A)) is drawn faintly: every vector on it has the same image Ax. A box calculates Ax.
//
// Params (all optional):
//   matrix:  [[a, b], [c, d]], a singular matrix with a line as its kernel (default [[1, -1], [-1, 1]]).
//   x:       [x1, x2], the vector at the start (default [1.5, 0]).
//   range:   how far each axis runs from the origin at least (default 3); the wider axis shows more, and x can go
//            anywhere in view.
//   snap:    how close x must come to the kernel, in pixels, to snap onto it (default 12).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, showCalc, showKey, texColor, texHTML, showReadout } from "./widget";

type Mat = [[number, number], [number, number]];
const X_COLOR = PLOT_COLORS[0], AX_COLOR = PLOT_COLORS[1], KERNEL = PLOT_COLORS[2], FAINT = "rgba(0, 114, 178, 0.5)";

/** A direction (not 0) along the kernel of a singular 2 × 2 matrix whose kernel is a line, or null otherwise. */
export function kernelDirection(m: Mat): [number, number] | null {
  const [[a, b], [c, d]] = m;
  if (Math.abs(a * d - b * c) > 1e-12) return null;
  // A row that isn't zero gives the line: (a, b) · v = 0 for v = (b, −a).
  if (a !== 0 || b !== 0) return [b, -a];
  if (c !== 0 || d !== 0) return [d, -c];
  return null;
}

/** A number in TeX: whole numbers without decimals, others with up to 2, and no −0. */
export const num = (v: number): string => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

/** A number with 2 decimals, such as "1.50" or "-1.39" (with no −0.00), for the entries of x and Ax. */
export const dec = (v: number): string => {
  const t = v.toFixed(2);
  return Number(t) === 0 ? "0.00" : t;
};

/** The width of a number in TeX's math font, in em: digits 0.5, the minus sign 0.778, and the point 0.278. */
export const texWidth = (t: string): number => [...t].reduce((w, c) => w + (c === "-" ? 0.778 : c === "." ? 0.278 : 0.5), 0);

/**
 * A column vector of numbers with 2 decimals, its entries centered in a column at least as wide as "-0.00", so that
 * the column keeps its width as the numbers change.
 */
export function steadyColumnTex(v: number[]): string {
  const texts = v.map(dec);
  const room = Math.max(texWidth("-0.00"), ...texts.map(texWidth));
  const pad = (t: string) => {
    const side = (room - texWidth(t)) / 2;
    return side > 1e-9 ? `\\kern${side.toFixed(3)}em ${t} \\kern${side.toFixed(3)}em` : t;
  };
  return `\\begin{bmatrix} ${texts.map(pad).join(" \\\\ ")} \\end{bmatrix}`;
}

/**
 * The product A x as TeX: the matrix times the column x, equals the column Ax. With colors, the column x is in `xColor`, and
 * Ax (all of it, on the left, and its column) in `axColor`, as in the drawing.
 */
export function productTex(m: Mat, x: [number, number], xColor?: string, axColor?: string): string {
  const paint = (color: string | undefined, t: string) => (color ? texColor(color, t) : t);
  const mat = `\\begin{bmatrix} ${m.map(r => r.map(num).join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;
  const ax = [m[0][0] * x[0] + m[0][1] * x[1], m[1][0] * x[0] + m[1][1] * x[1]];
  return `${paint(axColor, "A \\vect{x}")} = ${mat} ${paint(xColor, steadyColumnTex(x))} = ${paint(axColor, steadyColumnTex(ax))}`;
}

export const kernelMap: Widget = env => {
  const p = env.params;
  const m = ((p.matrix as number[][] | undefined) ?? [[1, -1], [-1, 1]]).map(r => r.map(Number)) as Mat;
  const dir = kernelDirection(m) ?? [1, 0];
  const len = Math.hypot(dir[0], dir[1]);
  const k: [number, number] = [dir[0] / len, dir[1] / len];
  const R = Number(p.range ?? 3), snap = Number(p.snap ?? 12);
  const x = ((p.x as number[] | undefined) ?? [1.5, 0]).map(Number) as [number, number];
  const range: [number, number] = [-R, R];
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, range, range);

  // x stays in the plot as drawn (wider than `range` along the longer side of the canvas), a little in from its edges.
  const limX = () => 0.95 * plot.xRange[1], limY = () => 0.95 * plot.yRange[1];
  const clampTo = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));
  /** The point (a, b), kept in view, and moved onto the kernel when it is within `snap` pixels of it. */
  const place = (a: number, b: number): [number, number] => {
    const along = a * k[0] + b * k[1];
    const off = Math.hypot(a - along * k[0], b - along * k[1]);
    const unit = plot.px(1, 0)[0] - plot.px(0, 0)[0];
    if (off * unit <= snap) {
      // Kept in view along the line, so that it stays on the line.
      const reach = Math.min(Math.abs(k[0]) > 1e-9 ? limX() / Math.abs(k[0]) : Infinity, Math.abs(k[1]) > 1e-9 ? limY() / Math.abs(k[1]) : Infinity);
      const t = Math.max(-reach, Math.min(reach, along));
      return [t * k[0], t * k[1]];
    }
    return [clampTo(a, limX()), clampTo(b, limY())];
  };
  enableDrag(env.canvas, {
    pick: (px, py) => {
      const [hx, hy] = plot.px(x[0], x[1]);
      return Math.hypot(px - hx, py - hy) <= 16 ? "x" : null;
    },
    move: (_t, px, py) => {
      const [a, b] = plot.fromPx(px, py);
      const next = place(a, b);
      if (next[0] === x[0] && next[1] === x[1]) return;
      [x[0], x[1]] = next;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const ax: [number, number] = [m[0][0] * x[0] + m[0][1] * x[1], m[1][0] * x[0] + m[1][1] * x[1]];
    const inKernel = Math.hypot(ax[0], ax[1]) < 1e-9;
    showCalc(env, [productTex(m, x, X_COLOR, AX_COLOR)], "top-left");
    const tex = (t: string) => texHTML(env, t);
    showKey(env, [
      { line: "dashed", color: KERNEL, label: `Kernel ${tex("\\nullspace{A}")}: the vectors that ${tex("A")} maps to ${tex("\\vect{0}")}` },
      // Both entries, always, with the same words, so that the key keeps its height and the plot its size (on the
      // kernel, the line through x is the kernel itself).
      { line: "dotted", color: FAINT, label: `The vectors with the same image as ${tex("\\vect{x}")}` },
    ], "bottom-right");
    showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The calculation keeps its height (its columns keep their widths) and the key keeps its entries, so the plot
    // keeps its size as x moves.
    const rect = canvasRect(s, 4, env.calc, env.key);
    const [ex, ey] = equalRanges(range, range, rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1 });
    const far = 3 * (ex[1] - ex[0]);
    plot.clipped(() => {
      // The vectors with the same image as x: the line x + N(A), when x is not on the kernel.
      if (!inKernel) plot.segment([x[0] - far * k[0], x[1] - far * k[1]], [x[0] + far * k[0], x[1] + far * k[1]], FAINT, 1.5, [3, 4]);
      plot.segment([-far * k[0], -far * k[1]], [far * k[0], far * k[1]], KERNEL, 2.5, [8, 5]);
    });
    // The kernel's name, near where its line leaves the view.
    const t = 0.82 * Math.min(Math.abs(k[0]) > 1e-9 ? ex[1] / Math.abs(k[0]) : Infinity, Math.abs(k[1]) > 1e-9 ? ey[1] / Math.abs(k[1]) : Infinity);
    const lx = k[0] >= 0 ? t * k[0] : -t * k[0], ly = k[0] >= 0 ? t * k[1] : -t * k[1];
    const [kx, ky] = plot.px(lx, ly);
    // Beside the line, off it: along a normal (in canvas coordinates), the upper one first.
    let nx = k[1], ny = k[0];
    if (ny > 0 || (ny === 0 && nx > 0)) { nx = -nx; ny = -ny; }
    plot.label({ text: "N(A)", tex: "\\nullspace{A}" }, lx, ly, KERNEL, [[kx, ky, nx, ny], [kx, ky, -nx, -ny]], 8);

    const arrow = (v: [number, number], color: string, width: number) => {
      const [x0, y0] = plot.px(0, 0), [x1, y1] = plot.px(v[0], v[1]);
      const l = Math.hypot(x1 - x0, y1 - y0);
      if (l < 1) return;
      const ux = (x1 - x0) / l, uy = (y1 - y0) / l, h = Math.min(s.px(12), l * 0.45);
      const ctx = s.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.rect.x, plot.rect.y, plot.rect.w, plot.rect.h);
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 - ux * h * 0.8, y1 - uy * h * 0.8);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - ux * h - uy * h * 0.45, y1 - uy * h + ux * h * 0.45);
      ctx.lineTo(x1 - ux * h + uy * h * 0.45, y1 - uy * h - ux * h * 0.45);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
      s.avoidSegment(x0, y0, x1, y1);
    };
    // Ax, then x over it.
    if (inKernel) {
      plot.dot(0, 0, 6, AX_COLOR);
      const [ox, oy] = plot.px(0, 0);
      plot.label({ text: "Ax = 0", tex: "A \\vect{x} = \\vect{0}" }, 0, 0, AX_COLOR, [[ox, oy, -nx, -ny], [ox, oy, nx, ny]], 8);
    } else {
      arrow(ax, AX_COLOR, 2.75);
      const inView = Math.abs(ax[0]) < ex[1] && Math.abs(ax[1]) < ey[1];
      if (inView) plot.label({ text: "Ax", tex: "A \\vect{x}" }, ax[0], ax[1], AX_COLOR);
    }
    arrow(x, X_COLOR, 2.75);
    plot.dot(x[0], x[1], 6, X_COLOR);
    plot.label({ text: "x", tex: "\\vect{x}" }, x[0], x[1], X_COLOR);
    s.finish();
  };
};
