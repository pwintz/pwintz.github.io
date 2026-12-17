// ╭───────────────────────────────────────────────────────────────╮
// │   The Lie derivative of one vector field along another, and     │
// │   the loop whose gap it measures                                │
// ╰───────────────────────────────────────────────────────────────╯
// The plane ℝ² with a point x that the reader drags (it snaps to a grid), and, at x, the vectors f(x) and g(x) of the
// vector fields f(x) = (1, x₁) and g(x) = (−x₂, 1), and the Lie derivative L_f g(x) = (∂g/∂x) f(x) − (∂f/∂x) g(x),
// which for these fields is (−x₁, x₂). A slider sets a time t: from x, the figure follows the flow of f for time t, then
// the flow of g, then the flow of f backward, then the flow of g backward (each for time t), and marks the gap d(t)
// from x to where the loop ends. A box works out L_f g(x) from the Jacobian matrices, and gives d(t)/t², which
// approaches L_f g(x) as t shrinks.
//
// Params:
//   x:     the point at the start (default [1, −0.5]).
//   t:     the time of each leg of the loop at the start (default 0.4).
//   snap:  the grid step that x snaps to (default 0.1).

import { OKABE_ITO } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { clipToBox } from "./lie_derivative";
import { integrate } from "./plane_figure";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow, dragPoints } from "./plane_arrows";
import { Widget, addSlider, fixed, mathLabel, showCalc, showInstruction, sideDirection, texColor, texHTML } from "./widget";

const F_COLOR = PLOT_COLORS[0], G_COLOR = PLOT_COLORS[1], L_COLOR = OKABE_ITO.bluishGreen, INK = "#2f3542";

/** f(x) = (1, x₁). */
export const bracketF = ([x1]: Pt): Pt => [1, x1];
/** g(x) = (−x₂, 1). */
export const bracketG = ([, x2]: Pt): Pt => [-x2, 1];
/** The Jacobian matrices ∂f/∂x and ∂g/∂x, as rows. */
export const JF: [Pt, Pt] = [[0, 0], [1, 0]];
export const JG: [Pt, Pt] = [[0, -1], [0, 0]];

const times = (m: [Pt, Pt], v: Pt): Pt => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]];

/** L_f g(x) = (∂g/∂x) f(x) − (∂f/∂x) g(x), which is (−x₁, x₂). */
export function lieDerivativeOfField(x: Pt): Pt {
  const a = times(JG, bracketF(x)), b = times(JF, bracketG(x));
  return [a[0] - b[0], a[1] - b[1]];
}

/**
 * The four legs of the loop from x: along f for time t, then g, then f backward, then g backward, each as a list of
 * points (computed with small Runge–Kutta steps), and the gap d(t) from x to the loop's end.
 */
export function bracketLoop(x: Pt, t: number): { legs: Pt[][]; end: Pt; gap: Pt } {
  const legs: Pt[][] = [];
  let p = x;
  for (const [field, sign] of [[bracketF, 1], [bracketG, 1], [bracketF, -1], [bracketG, -1]] as const) {
    const leg = integrate(field, p, sign * t, 0.005);
    legs.push(leg);
    p = leg[leg.length - 1];
  }
  return { legs, end: p, gap: [p[0] - x[0], p[1] - x[1]] };
}

const num = (v: number, digits = 1) => fixed(v, digits).replace("−", "-");
const col = (a: string, b: string) => `\\begin{bmatrix} ${a} \\\\ ${b} \\end{bmatrix}`;
const mat = (m: [Pt, Pt]) => `\\begin{bmatrix} ${num(m[0][0], 0)} & ${num(m[0][1], 0)} \\\\ ${num(m[1][0], 0)} & ${num(m[1][1], 0)} \\end{bmatrix}`;

/**
 * The lines of TeX for the box: L_f g(x) from its definition, with the Jacobian matrices and the values of f(x) and
 * g(x) at x, and, when t > 0, d(t)/t². `c` colors the names of f, g, and L_f g as the figure colors them.
 */
export function bracketLines(x: Pt, t: number, c: { f: (s: string) => string; g: (s: string) => string; l: (s: string) => string } = { f: s => s, g: s => s, l: s => s }): string[] {
  const X = "\\vect{x}", f = bracketF(x), g = bracketG(x), l = lieDerivativeOfField(x);
  const L = c.l(`L_{\\vect{f}} \\vect{g}(${X})`);
  const lines = [
    `${L} = \\frac{\\partial \\vect{g}}{\\partial ${X}} ${c.f(`\\vect{f}(${X})`)} - \\frac{\\partial \\vect{f}}{\\partial ${X}} ${c.g(`\\vect{g}(${X})`)}`,
    `\\phantom{${L}} = ${mat(JG)} ${col(num(f[0]), num(f[1]))} - ${mat(JF)} ${col(num(g[0]), num(g[1]))} = ${col(num(l[0]), num(l[1]))}`,
  ];
  if (t > 0) {
    const { gap } = bracketLoop(x, t);
    lines.push(`\\frac{1}{t^2} \\vect{d}(t) = ${col(num(gap[0] / (t * t), 2), num(gap[1] / (t * t), 2))}`);
  }
  return lines;
}

// The compass sides and their angles, up-right first, so that ties go to the usual place for a point's label.
const SIDES: [string, number][] = [["ne", 45], ["nw", 135], ["se", -45], ["sw", -135], ["n", 90], ["e", 0], ["w", 180], ["s", -90]];

/** The compass side of a point (see `sideDirection`) farthest in angle from every direction in `dirs` (plot coordinates, y up). */
export function freeSide(dirs: Pt[]): string {
  const angles = dirs.filter(d => Math.hypot(...d) > 1e-9).map(([x, y]) => Math.atan2(y, x));
  let best = "ne", bestGap = -1;
  SIDES.forEach(([side, deg]) => {
    const a = (deg * Math.PI) / 180;
    const gap = Math.min(Math.PI, ...angles.map(b => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))));
    if (gap > bestGap + 1e-9) { best = side; bestGap = gap; }
  });
  return best;
}

export const lieBracketLoop: Widget = env => {
  const params = env.params;
  const pts: Record<string, [number, number]> = { x: ((params.x as number[] | undefined) ?? [1, -0.5]).map(Number) as [number, number] };
  let t = Number(params.t ?? 0.4);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let dragged = false;
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-3, 3], [-3, 3]);
  dragPoints(env, () => plot, pts, Number(params.snap ?? 0.1), () => { dragged = true; });
  const input = addSlider(env, "", { min: 0, max: 1, step: 0.05, value: t }, v => { t = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `t = ${fixed(t, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  return () => {
    const s = env.scene;
    const x = pts.x;
    const color = { f: (v: string) => texColor(F_COLOR, v), g: (v: string) => texColor(G_COLOR, v), l: (v: string) => texColor(L_COLOR, v) };
    showCalc(env, bracketLines(x, t, color));
    showInstruction(env, dragged ? "" : `Drag ${texHTML(env, "\\vect{x}")}`, "bottom-left");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges([-2.5, 2.5], [-2.5, 2.5], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1 });

    // The loop: each leg in the color of its field, and the gap d(t) from x to its end, dashed.
    const loop = t > 0 ? bracketLoop(x, t) : null;
    if (loop) {
      const { legs, end } = loop;
      plot.clipped(() => {
        legs.forEach((leg, k) => plot.path(leg, k % 2 === 0 ? F_COLOR : G_COLOR, 2, k < 2 ? [] : [5, 4], true));
        plot.segment(x, end, INK, 1.75, [3, 3]);
      });
      plot.dot(end[0], end[1], 4, INK);
    }

    const f = bracketF(x), g = bracketG(x), l = lieDerivativeOfField(x);
    const m = 0.08 * (ey[1] - ey[0]);
    const arrows: [Pt, string, { text: string; tex: string }][] = [
      [f, F_COLOR, { text: "f(x)", tex: "\\vect{f}(\\vect{x})" }],
      [g, G_COLOR, { text: "g(x)", tex: "\\vect{g}(\\vect{x})" }],
      [l, L_COLOR, { text: "L_f g(x)", tex: "L_{\\vect{f}} \\vect{g}(\\vect{x})" }],
    ];
    for (const [v, c] of arrows) drawArrow(plot, x, [x[0] + v[0], x[1] + v[1]], c);
    plot.dot(x[0], x[1], 5, INK);
    const xSide = freeSide([f, g, l, loop ? loop.gap : [0, 0]]);
    plot.pointLabel({ text: "x", tex: "\\vect{x}" }, x[0], x[1], INK, 5, xSide);
    // d(t) goes beside the loop's end, away from x, from the arrows, and from the label of x.
    if (loop && Math.hypot(...loop.gap) > 0.15) {
      const [dx, dy] = loop.gap, away = (v: Pt): Pt => [v[0] - dx, v[1] - dy];
      const [sx, sy] = sideDirection(xSide) ?? [0, 0];
      plot.pointLabel({ text: "d(t)", tex: "\\vect{d}(t)" }, loop.end[0], loop.end[1], INK, 4, freeSide([[-dx, -dy], away(f), away(g), away(l), away([sx * 0.3, -sy * 0.3])]));
    }
    for (const [v, c, name] of arrows) {
      if (Math.hypot(...v) < 1e-9) continue;
      const at = clipToBox(x, [x[0] + v[0], x[1] + v[1]], ex, ey, m);
      plot.label(name, at[0], at[1], c);
    }
    s.finish();
  };
};
