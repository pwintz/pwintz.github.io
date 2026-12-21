// ╭───────────────────────────────────────────────────────────────╮
// │      The dot product of two vectors that the reader drags       │
// ╰───────────────────────────────────────────────────────────────╯
// The reader drags the tips of two vectors x and y in ℝ² (they snap to a grid), and a box works out x · y from the
// entries, x₁y₁ + x₂y₂, and, with `angle`, from the lengths and the angle θ between them, ‖x‖ ‖y‖ cos θ, which the
// figure marks with an arc. When x · y = 0, the arc becomes a right-angle mark, and a line below the figure says that x
// and y are orthogonal. With `cauchy_schwarz`, the box also compares |x · y| with ‖x‖ ‖y‖. With `values`, the figure's
// labels give the lengths, and a box at the bottom gives only the comparison. With `orthogonal`, a verdict box always
// says whether x and y are orthogonal, and the box of calculations is shorter (no x₁y₁ + x₂y₂ step).
//
// Params:
//   x, y:            the vectors at the start (default [3, 1] and [1, 2]).
//   angle:           true to mark the angle θ between x and y and work out ‖x‖ ‖y‖ cos θ too (default true).
//   cosine:          false to mark θ but leave out the line ‖x‖ ‖y‖ cos θ, for a level whose text doesn't use it (default true).
//   cauchy_schwarz:  true to compare |x · y| with ‖x‖ ‖y‖ (default false).
//   vectors:         true to write x and y in vector notation, \vect{x} and \vect{y} (default false).
//   coordinates:     true to write each vector's coordinates in its tip's label, as in x = (3, 1) (default false).
//   lengths:         true to label the lengths ‖x‖ and ‖y‖ beside the arrows (default false).
//   projection:      true to draw the projection of y onto the line of x, with its length ‖y‖ |cos θ| marked beside
//                    it (default false).
//   rectangles:      true to draw two rectangles beside the line of x, on the side away from y, that share the side
//                    ‖x‖ (x turned a quarter turn): one with the side ‖y‖ along the line of x (y turned onto it), with
//                    area ‖x‖ ‖y‖, and one with the projection's length ‖y‖ |cos θ| along it, with area |x · y|,
//                    with each area's name in it when it fits, and a key in the top-right corner that names their
//                    areas (default false).
//   values:          true to write the values in the figure's labels (‖x‖ = 3.16 and the projection's length) and
//                    the key (the rectangles' areas) and, in a box at the bottom, only the Cauchy–Schwarz inequality, without the
//                    steps that work out x · y (default false).
//   snap:            the grid step that the tips snap to, or 0 to drag them smoothly (default 0.5).
//   decimals:        the entries are written with this many decimals and the products and lengths with twice as many
//                    (at least 2), with steady widths, so the box holds still while the reader drags (default: the
//                    decimals of `snap`, so 1 for 0.5).
//   orthogonal:      true for the verdict on whether x · y = 0, so that x and y are orthogonal, outlined in blue when
//                    they are and in orange when they aren't, with "Drag the tips" in the top-left corner until the
//                    reader drags; the
//                    box of calculations leaves out the step x₁y₁ + x₂y₂ (default false).
//   theta:           false to leave out the label θ beside the angle's arc or right-angle mark (default true).
//   keep_orthogonal: true so that, after the reader lets go of the tip of one vector, the other vector turns smoothly (its
//                    length kept, or else the shortest on the grid) until it is orthogonal to the first again; the box of
//                    calculations goes at the bottom, above the verdict (default false).
//   calc:            false to leave out the box of calculations, so that only the verdict (with `orthogonal`) says
//                    whether x · y = 0 (default true).
//   names:           the names of the two vectors, as letters (default [x, y]), such as [u, v] to match a definition.
//   inner:           true to write the dot product as the inner product of the plane, ⟨x, y⟩ = x · y, in the box and
//                    the verdict, for a definition in an inner product space (default false).

import { OKABE_ITO } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow, dragPoints } from "./plane_arrows";
import { FigureEnv, Widget, fixed, pointGap, showInstructionBox, showCalc, showKey, snapDecimals, steadyTex, texColor, texHTML, showReadout } from "./widget";
import { readoutBand, showVerdict, verdictHTML } from "./kit";
import { n2 } from "./distances";

const X_COLOR = PLOT_COLORS[0], Y_COLOR = PLOT_COLORS[1], ANGLE_COLOR = OKABE_ITO.bluishGreen;

/**
 * The label at a vector's tip: its name, and, with `coordinates`, its coordinates with `decimals` decimals, as in
 * x = (3.0, 1.0), so that the label keeps its width while the reader drags.
 */
export function tipLabel(name: string, v: [number, number], coordinates: boolean, decimals: number): string {
  if (!coordinates) return name;
  const f = (n: number) => fixed(n, decimals).replace("−", "-");
  return `${name} = (${f(v[0])}, ${f(v[1])})`;
}

export const dot = (x: [number, number], y: [number, number]) => x[0] * y[0] + x[1] * y[1];

/**
 * The lines of TeX that work out x · y (and, with `angle`, ‖x‖ ‖y‖ cos θ; with `cs`, the Cauchy–Schwarz inequality).
 * With `steps: false`, there are no lines that work out x · y, only the line for the Cauchy–Schwarz inequality.
 * With `decimals`, the entries have that many decimals, and the products and lengths twice as many (at least 2), each
 * as wide as its widest value, so the lines keep their widths; without it, numbers drop zeros at the end.
 * The names and entries of x and y are written with `c.x` and `c.y` (to color them), and θ and its value with `c.theta`.
 * With `short`, the first line leaves out the step x₁y₁ + x₂y₂, and, with `angle`, a zero vector gets a line saying that θ
 * is undefined, so that the box keeps its number of lines. `names` renames x and y (such as ["u", "v"]).
 */
export function dotLines(
  x: [number, number], y: [number, number],
  o: { angle?: boolean; cs?: boolean; decimals?: number; vectors?: boolean; steps?: boolean; short?: boolean; names?: [string, string]; inner?: boolean } = {},
  c: { x: (t: string) => string; y: (t: string) => string; theta?: (t: string) => string } = { x: t => t, y: t => t },
): string[] {
  const [xn, yn] = o.names ?? ["x", "y"];
  const X = c.x(o.vectors ? `\\vect{${xn}}` : xn), Y = c.y(o.vectors ? `\\vect{${yn}}` : yn);
  const th = c.theta ?? (t => t);
  const steady = o.decimals !== undefined;
  const pd = steady ? Math.max(2, 2 * o.decimals!) : 2;
  // An entry, a product (such as x · y, up to two digits before the point), and a length (one digit).
  const entry = (v: number) => (steady ? fixed(v, o.decimals!).replace("−", "-") : n2(v));
  const product = (v: number) => (steady ? steadyTex(fixed(v, pd).replace("−", "-"), fixed(88, pd)) : n2(v));
  const length = (v: number) => v.toFixed(2);
  // A number in parentheses when it is negative, as a factor: 2(−1).
  // Each entry in its vector's color, as its name x₁, y₁, … is.
  const factor = (v: number, first: boolean, col: (t: string) => string) => (v < 0 || !first ? `(${col(entry(v))})` : col(entry(v)));
  const d = dot(x, y);
  const steps = o.steps !== false;
  const value = steady ? fixed(d, pd).replace("−", "-") : n2(d);
  const symbolic = o.short ? "" : ` = ${c.x(`${xn}_1`)} ${c.y(`${yn}_1`)} + ${c.x(`${xn}_2`)} ${c.y(`${yn}_2`)}`;
  const lines = steps ? [`${o.inner ? `\\ip{${X}}{${Y}} = ` : ""}${X} \\cdot ${Y}${symbolic} = ${factor(x[0], true, c.x)}${factor(y[0], false, c.y)} + ${factor(x[1], true, c.x)}${factor(y[1], false, c.y)} = ${value}`] : [];
  const nx = Math.hypot(...x), ny = Math.hypot(...y);
  if (steps && o.angle && nx > 0 && ny > 0) {
    const theta = Math.acos(Math.max(-1, Math.min(1, d / (nx * ny))));
    const deg = Math.round((theta * 180) / Math.PI);
    const degTex = steady ? steadyTex(String(deg), "180") : String(deg);
    lines.push(`\\norm{${X}} \\norm{${Y}} \\cos ${th("\\theta")} = (${length(nx)})(${length(ny)}) \\cos ${th(`${degTex}^{\\circ}`)} = ${(nx * ny * Math.cos(theta)).toFixed(2).replace(/^-0\.00$/, "0.00")}`);
  } else if (steps && o.angle && o.short) {
    lines.push(`${th("\\theta")} \\text{ is undefined, since } ${nx === 0 ? X : Y} = \\vect{0}`);
  }
  if (o.cs) lines.push(`\\abs{${X} \\cdot ${Y}} = ${product(Math.abs(d))} \\le ${steady ? steadyTex((nx * ny).toFixed(pd), fixed(88, pd)) : (nx * ny).toFixed(2)} = \\norm{${X}} \\norm{${Y}}`);
  return lines;
}

/**
 * The vector orthogonal to `leader` for the other vector to turn to when there is no grid: `leader` turned a quarter
 * turn, toward the side nearest to `current`'s direction, as long as `current` (at most as long as fits inside `view`,
 * and as long as `leader` when `current` is 0). Null when `leader` is 0.
 */
export function smoothPartner(leader: [number, number], current: [number, number], view: [[number, number], [number, number]] = [[-4, 4], [-4, 4]]): [number, number] | null {
  const l = Math.hypot(...leader);
  if (l === 0) return null;
  const u: [number, number] = [-leader[1] / l, leader[0] / l];
  const sign = u[0] * current[0] + u[1] * current[1] < 0 ? -1 : 1;
  const room = (i: number) => (Math.abs(u[i]) < 1e-12 ? Infinity : (sign * u[i] > 0 ? view[i][1] : -view[i][0]) / Math.abs(u[i]));
  const length = Math.min(Math.hypot(...current) || l, room(0), room(1));
  // Adding 0 turns −0 into 0.
  return [sign * length * u[0] + 0, sign * length * u[1] + 0];
}

/**
 * The vector orthogonal to `leader` for the other vector to turn to: the multiple of the shortest vector on the grid of
 * multiples of `snap` that is orthogonal to `leader` (turned a quarter turn, in lowest terms) that is nearest to
 * `current` in length, on the side nearest to `current`'s direction, with its tip inside `view` (the ranges of x and
 * of y). Null when `leader` is 0 (every vector is orthogonal to it), when `snap` is 0, or when even the shortest one
 * sticks out of `view`.
 */
export function orthogonalPartner(leader: [number, number], current: [number, number], snap: number, view: [[number, number], [number, number]] = [[-4, 4], [-4, 4]]): [number, number] | null {
  if (!(snap > 0)) return smoothPartner(leader, current, view);
  const a = Math.round(leader[0] / snap), b = Math.round(leader[1] / snap);
  const gcd = (m: number, n: number): number => (n === 0 ? m : gcd(n, m % n));
  const g = gcd(Math.abs(a), Math.abs(b));
  if (g === 0) return null;
  const base: [number, number] = [(-b / g) * snap, (a / g) * snap];
  const sign = dot(base, current) < 0 ? -1 : 1;
  // The most multiples of base that keep the tip inside the view, along each axis.
  const room = (i: number) => (base[i] === 0 ? Infinity : Math.floor((sign * base[i] > 0 ? view[i][1] : -view[i][0]) / Math.abs(base[i]) + 1e-9));
  const fits = Math.min(room(0), room(1));
  if (fits < 1) return null;
  const m = Math.max(1, Math.min(fits, Math.round(Math.hypot(...current) / Math.hypot(...base))));
  // Adding 0 turns −0 into 0.
  return [sign * m * base[0] + 0, sign * m * base[1] + 0];
}

/**
 * The point on the grid of multiples of `snap` nearest to `p` for which `ok` holds, looking at most `reach` grid steps
 * away along each axis; null when there is none.
 */
export function nearestGridPoint(p: [number, number], snap: number, ok: (q: [number, number]) => boolean, reach = 40): [number, number] | null {
  if (!(snap > 0)) return ok(p) ? p : null;
  const i0 = Math.round(p[0] / snap), j0 = Math.round(p[1] / snap);
  let best: [number, number] | null = null, bestD = Infinity;
  // Rings of grid points ever farther out; a ring past the best distance found so far cannot hold a nearer point.
  for (let r = 0; r <= reach && (r - 1) * snap < bestD; r++) {
    for (let i = i0 - r; i <= i0 + r; i++) {
      for (let j = j0 - r; j <= j0 + r; j++) {
        if (Math.max(Math.abs(i - i0), Math.abs(j - j0)) !== r) continue;
        // Adding 0 turns −0 into 0.
        const q: [number, number] = [i * snap + 0, j * snap + 0];
        const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (d < bestD && ok(q)) { best = q; bestD = d; }
      }
    }
  }
  return best;
}

/**
 * The vector that `p` becomes after `dt` seconds of turning toward `target` (about 0, with its length changing the
 * same way) at the rate `rate` per second, and whether it has arrived (it then equals `target` exactly). A `p` of 0
 * jumps to `target`.
 */
export function turnToward(p: [number, number], target: [number, number], dt: number, rate = 10): { point: [number, number]; arrived: boolean } {
  const lp = Math.hypot(...p), lt = Math.hypot(...target);
  if (lp === 0 || lt === 0) return { point: target, arrived: true };
  let delta = Math.atan2(target[1], target[0]) - Math.atan2(p[1], p[0]);
  while (delta > Math.PI) delta -= 2 * Math.PI;
  while (delta < -Math.PI) delta += 2 * Math.PI;
  if (Math.abs(delta) < 0.002 && Math.abs(lt - lp) < 0.005) return { point: target, arrived: true };
  const f = 1 - Math.exp(-rate * dt), angle = Math.atan2(p[1], p[0]) + delta * f, len = lp + (lt - lp) * f;
  return { point: [len * Math.cos(angle), len * Math.sin(angle)], arrived: false };
}

const INK = "#2f3542", GUIDE = "#9aa0a6", PROJECTION = OKABE_ITO.orange;

/** The unit normal in pixels to the plot direction v, turned a quarter turn counterclockwise (side 1) or clockwise (−1). */
function pixelNormal(plot: Plot2D, v: [number, number], side: number): [number, number] {
  const [ox, oy] = plot.px(0, 0), [vx, vy] = plot.px(...v);
  const l = Math.hypot(vx - ox, vy - oy) || 1;
  // On the screen y points down, so counterclockwise in the plot is (dy, −dx) in pixels.
  return [(side * (vy - oy)) / l, (-side * (vx - ox)) / l];
}

/**
 * The label `tex` beside the arrow from 0 to v, at the fraction `at` of the way along it, on the given side (1:
 * counterclockwise), or else on the other side at its middle.
 */
function lengthLabel(plot: Plot2D, v: [number, number], tex: string, color: string, side: number, at = 0.5): void {
  const [ax, ay] = plot.px(at * v[0], at * v[1]), [mx, my] = plot.px(v[0] / 2, v[1] / 2);
  const [nx, ny] = pixelNormal(plot, v, side);
  plot.label({ text: tex, tex }, at * v[0], at * v[1], color, [[ax, ay, nx, ny], [mx, my, -nx, -ny]], 6);
}

/**
 * The projection of y onto the line of x: a dashed line from the tip of y that meets the line of x at a right angle,
 * the line of x extended (dashed) to the foot when the foot is past either end of x, and, beside the line of x on the
 * side away from y, a bracket from 0 to the foot labeled with its length ‖y‖ |cos θ|.
 */
export function projectionFoot(x: [number, number], y: [number, number]): [number, number] | null {
  const xx = dot(x, x);
  if (xx === 0) return null;
  const t = dot(x, y) / xx;
  return [t * x[0], t * x[1]];
}

function drawProjection(plot: Plot2D, x: [number, number], y: [number, number], values: boolean, bracket = true): void {
  const foot = projectionFoot(x, y);
  if (!foot || Math.hypot(...foot) < 1e-9 || Math.hypot(...y) === 0) return;
  const t = dot(x, y) / dot(x, x);
  if (t > 1) plot.segment(x, foot, GUIDE, 1.5, [5, 4]);
  if (t < 0) plot.segment([0, 0], foot, GUIDE, 1.5, [5, 4]);
  plot.segment(y, foot, GUIDE, 1.5, [5, 4]);
  // With the rectangles, the side of the one for |x · y| along the line of x marks the projection instead.
  if (!bracket) return;
  // The bracket: offset from the line of x, on the side away from y, with a tick at each end.
  const s = plot.scene;
  const side = -(Math.sign(x[0] * y[1] - x[1] * y[0]) || 1);
  const [nx, ny] = pixelNormal(plot, x, side);
  const off = s.px(9), tick = s.px(5);
  const [ax, ay] = plot.px(0, 0), [bx, by] = plot.px(...foot);
  const at = (px: number, py: number, d: number) => plot.fromPx(px + nx * d, py + ny * d);
  plot.segment(at(ax, ay, off), at(bx, by, off), PROJECTION, 2.5);
  plot.segment(at(ax, ay, off - tick), at(ax, ay, off + tick), PROJECTION, 2);
  plot.segment(at(bx, by, off - tick), at(bx, by, off + tick), PROJECTION, 2);
  const [mx, my] = [(ax + bx) / 2 + nx * off, (ay + by) / 2 + ny * off];
  // Orange is too light for text, so the label is in the figure's ink.
  const len = Math.hypot(...foot).toFixed(2);
  const tex = `\\norm{\\vect{y}} \\abs{\\cos(\\theta)}${values ? ` = ${len}` : ""}`;
  s.labelAway({ text: `‖y‖ |cos θ|${values ? ` = ${len}` : ""}`, tex }, [[mx, my, nx, ny]], INK, `${s.px(14)}px serif`, 3);
}

/**
 * The corners of the rectangles for ‖x‖ ‖y‖ and |x · y|: both start at 0 and run along the line of x, toward the
 * projection's foot (or along x when the foot is 0), for ‖y‖ and for ‖y‖ |cos θ|, and a distance ‖x‖ across it, on the
 * side away from y. Null when x or y is 0.
 */
export function productRectangles(x: [number, number], y: [number, number]): { outer: [number, number][]; inner: [number, number][] } | null {
  const nx = Math.hypot(...x), ny = Math.hypot(...y);
  if (nx === 0 || ny === 0) return null;
  const d = dot(x, y), sign = d < 0 ? -1 : 1;
  const u: [number, number] = [(sign * x[0]) / nx, (sign * x[1]) / nx];
  // Across the line of x, away from y (or clockwise from x when y is on the line of x).
  const side = -(Math.sign(x[0] * y[1] - x[1] * y[0]) || 1);
  const n: [number, number] = [-side * x[1], side * x[0]];
  const box = (l: number): [number, number][] => [[0, 0], [l * u[0], l * u[1]], [l * u[0] + n[0], l * u[1] + n[1]], [n[0], n[1]]];
  return { outer: box(ny), inner: box(Math.abs(d) / nx) };
}

const OUTER_FILL = "rgba(0, 158, 115, 0.18)", OUTER_EDGE = OKABE_ITO.bluishGreen, INNER_FILL = "rgba(230, 159, 0, 0.35)";

/** An arc about 0 from p to q (the shorter way), dashed: the path of p turned onto q. */
function turnArc(plot: Plot2D, p: [number, number], q: [number, number]): void {
  const a = Math.atan2(p[1], p[0]), r = Math.hypot(...p);
  let delta = Math.atan2(q[1], q[0]) - a;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  while (delta < -Math.PI) delta += 2 * Math.PI;
  if (Math.abs(delta) < 1e-6) return;
  plot.path(Array.from({ length: 49 }, (_, i) => {
    const t = a + (delta * i) / 48;
    return [r * Math.cos(t), r * Math.sin(t)] as [number, number];
  }), GUIDE, 1.5, [4, 4]);
}

/**
 * Whether a w × h box (in pixels, upright) centered in the rectangle with the corners `c` (in pixels, in order around
 * it) fits inside it.
 */
export function boxFits(c: [number, number][], w: number, h: number): boolean {
  const ux = c[1][0] - c[0][0], uy = c[1][1] - c[0][1], vx = c[3][0] - c[0][0], vy = c[3][1] - c[0][1];
  const a = Math.hypot(ux, uy), b = Math.hypot(vx, vy);
  if (a === 0 || b === 0) return false;
  // The box's extent along each side of the rectangle.
  const along = (dx: number, dy: number, l: number) => (w * Math.abs(dx) + h * Math.abs(dy)) / l;
  return along(ux, uy, a) <= a && along(vx, vy, b) <= b;
}

function drawRectangles(plot: Plot2D, x: [number, number], y: [number, number], xTex: string, yTex: string): void {
  const rects = productRectangles(x, y);
  if (!rects) return;
  const { outer, inner } = rects;
  const d = Math.abs(dot(x, y));
  plot.clipped(() => {
    // The green fill only past the inner rectangle, so that the orange over it stays orange.
    plot.polygon([inner[1], outer[1], outer[2], inner[2]], OUTER_FILL);
    plot.polygon(outer, "transparent", OUTER_EDGE, 1.5);
    if (d > 1e-9) plot.polygon(inner, INNER_FILL, PROJECTION, 1.5);
    // y turned onto the line of x, and x turned a quarter turn, to the sides of the rectangles.
    turnArc(plot, y, outer[1]);
    turnArc(plot, x, outer[3]);
  });
  // Each area's name in its rectangle when it fits (the key gives the values): ‖x‖ ‖y‖ in the part of the outer
  // rectangle past the inner one, and |x · y| in the inner one.
  const s = plot.scene, size = s.px(14), font = `${size}px serif`;
  const px = (r: [number, number][]) => r.map(p => plot.px(...p));
  const name = (text: string, tex: string, r: [number, number][]) => {
    s.ctx.font = s.font(font);
    // MathJax draws TeX a little larger than the text, so the box has room to spare.
    const w = 1.3 * s.ctx.measureText(text).width + 8, h = 1.5 * size + 6;
    const c = px(r);
    if (!boxFits(c, w, h)) return;
    const cx = (c[0][0] + c[2][0]) / 2, cy = (c[0][1] + c[2][1]) / 2;
    s.labelAway({ text, tex }, [[cx, cy, 0, 0]], INK, font, 0);
  };
  name("‖x‖ ‖y‖", `\\norm{${xTex}} \\norm{${yTex}}`, [inner[1], outer[1], outer[2], inner[2]]);
  if (d > 1e-9) name("|x · y|", `\\abs{${xTex} \\cdot ${yTex}}`, inner);
}

/**
 * The TeX for the key's entries for the rectangles: their areas ‖x‖ ‖y‖ (green) and |x · y| (orange), each with its
 * value when `values` is true.
 */
export function rectangleKeyTex(x: [number, number], y: [number, number], xTex: string, yTex: string, values: boolean): { outer: string; inner: string } {
  const value = (v: number) => (values ? ` = ${v.toFixed(2)}` : "");
  return {
    outer: `\\norm{${xTex}} \\norm{${yTex}}${value(Math.hypot(...x) * Math.hypot(...y))}`,
    inner: `\\abs{${xTex} \\cdot ${yTex}}${value(Math.abs(dot(x, y)))}`,
  };
}

/** A small square filled and outlined like a rectangle in the figure, as a key's symbol. */
const swatch = (fill: string, border: string) =>
  `<span style="display: inline-block; width: 0.9em; height: 0.9em; vertical-align: -0.1em; background: ${fill}; border: 1.5px solid ${border}"></span>`;

/**
 * The verdict on whether two vectors (named in TeX) are orthogonal, given their dot product: its equation (TeX) and the
 * words after it. The dot product is written with twice the `decimals` (at least 2), as in the box of calculations.
 */
export function orthogonalVerdict(d: number, xTex: string, yTex: string, decimals = 1, inner = false): { yes: boolean; tex: string; words: string } {
  const yes = Math.abs(d) < 1e-9;
  // Enough decimals that a product near 0 (when the tips move smoothly) doesn't read as 0.
  let places = Math.max(2, 2 * decimals);
  while (places < 6 && Math.abs(d) < 0.5 * 10 ** -places) places++;
  const value = fixed(d, places).replace("−", "-");
  const product = inner ? `\\ip{${xTex}}{${yTex}}` : `${xTex} \\cdot ${yTex}`;
  return yes
    ? { yes, tex: `${product} = 0`, words: "are orthogonal." }
    : { yes, tex: `${product} = ${value} \\neq 0`, words: "are not orthogonal." };
}

/** The verdict's HTML: its equation typeset, then "so x and y are (not) orthogonal." */
function texVerdict(env: FigureEnv, v: { tex: string; words: string }, xTex: string, yTex: string): string {
  return `${texHTML(env, v.tex)}, so ${texHTML(env, xTex)} and ${texHTML(env, yTex)} ${v.words}`;
}

export const dotProduct: Widget = env => {
  const params = env.params;
  const pts: Record<string, [number, number]> = {
    x: ((params.x as number[] | undefined) ?? [3, 1]).map(Number) as [number, number],
    y: ((params.y as number[] | undefined) ?? [1, 2]).map(Number) as [number, number],
  };
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-4, 4], [-4, 4]);
  let dragged = false;
  // With `keep_orthogonal`, once the reader lets go of a tip, the other vector turns toward `target` a little each frame.
  let follower: "x" | "y" | null = null, target: [number, number] | null = null, last = 0;
  const snap = Number(params.snap ?? 0.5);
  // The view less a margin, as for dragging a tip.
  const inset = (r: [number, number]): [number, number] => [r[0] + 0.05 * (r[1] - r[0]), r[1] - 0.05 * (r[1] - r[0])];
  const view = (): [[number, number], [number, number]] => [inset(plot.xRange), inset(plot.yRange)];
  const other = (name: string): "x" | "y" => (name === "x" ? "y" : "x");
  // With `keep_orthogonal`, a tip goes only where the other vector can turn to stay orthogonal with its tip in view: the
  // nearest such place on the grid to where the reader drags it (the plot is wider than tall, and the other vector's
  // entries are this one's, swapped).
  const fit = params.keep_orthogonal === true
    ? (name: string, p: [number, number]) => {
      const [[x0, x1], [y0, y1]] = view();
      const inView = (q: [number, number]) => q[0] >= x0 - 1e-9 && q[0] <= x1 + 1e-9 && q[1] >= y0 - 1e-9 && q[1] <= y1 + 1e-9;
      return nearestGridPoint(p, snap, q => inView(q) && (Math.hypot(...q) === 0 || orthogonalPartner(q, pts[other(name)], snap, view()) !== null));
    }
    : undefined;
  dragPoints(env, () => plot, pts, snap, () => { dragged = true; follower = target = null; }, name => {
    if (params.keep_orthogonal !== true) return;
    follower = other(name);
    target = orthogonalPartner(pts[name], pts[follower], snap, view());
    last = performance.now();
    env.redraw();
  }, fit);
  const names = (Array.isArray(params.names) && params.names.length === 2 ? params.names.map(String) : ["x", "y"]) as [string, string];

  return () => {
    const s = env.scene;
    if (follower && target) {
      const now = performance.now();
      const step = turnToward(pts[follower], target, Math.min(0.05, (now - last) / 1000));
      last = now;
      pts[follower] = step.point;
      if (step.arrived) follower = target = null;
      else env.redraw();
    }
    const { x, y } = pts;
    const vectors = params.vectors === true, values = params.values === true;
    const xTex = vectors ? `\\vect{${names[0]}}` : names[0], yTex = vectors ? `\\vect{${names[1]}}` : names[1];
    const color = { x: (t: string) => texColor(X_COLOR, t), y: (t: string) => texColor(Y_COLOR, t), theta: (t: string) => texColor(ANGLE_COLOR, t) };
    const decimals = params.decimals === undefined ? snapDecimals(Number(params.snap ?? 0.5)) : Number(params.decimals);
    const orthogonal = params.orthogonal === true, keep = params.keep_orthogonal === true;
    showCalc(env, params.calc === false ? [] : dotLines(x, y, { angle: params.angle !== false && params.cosine !== false, cs: params.cauchy_schwarz === true, decimals, vectors, steps: !values, short: orthogonal, names, inner: params.inner === true }, color), values || keep ? "bottom-left" : "top-left");
    // When x · y = 0, the readout says so.
    const zero = Math.abs(dot(x, y)) < 1e-9 && Math.hypot(...x) > 0 && Math.hypot(...y) > 0;
    // With `rectangles`, a key names the rectangles' areas.
    if (params.rectangles === true) {
      const key = rectangleKeyTex(x, y, xTex, yTex, values);
      showKey(env, [
        { symbol: swatch(OUTER_FILL, OUTER_EDGE), color: OUTER_EDGE, label: texHTML(env, key.outer) },
        { symbol: swatch(INNER_FILL, PROJECTION), color: PROJECTION, label: texHTML(env, key.inner) },
      ]);
    }
    // With `orthogonal`, the verdict is always shown, and an instruction in the top-left corner until the reader drags.
    const hint = `Drag the tips of ${texHTML(env, xTex)} and ${texHTML(env, yTex)}.`;
    if (orthogonal) {
      const verdict = orthogonalVerdict(dot(x, y), xTex, yTex, decimals, params.inner === true);
      showVerdict(env, verdict.yes, texVerdict(env, verdict, xTex, yTex));
      showInstructionBox(env, dragged ? "" : hint, "top-left");
      // The verdict may use the whole width of the figure, so that it wraps only when it has to.
      env.readout.style.maxWidth = "calc(100% - 1.2em)";
    } else showReadout(env, zero ? `<i>${names[0]}</i> · <i>${names[1]}</i> = 0, so <i>${names[0]}</i> and <i>${names[1]}</i> are orthogonal.` : "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The verdict's band, kept free for the tallest verdict, so that the plot holds still while the reader drags.
    let band = 0;
    // (Measured with the verdict at its usual place at the bottom, not where it was last put.)
    env.calc.style.bottom = env.readout.style.bottom = "";
    const samples = orthogonal ? [orthogonalVerdict(0, xTex, yTex, decimals, params.inner === true), orthogonalVerdict(-88, xTex, yTex, decimals, params.inner === true)].map(v => texVerdict(env, v, xTex, yTex)) : [];
    let rect = canvasRect(s, 4, env.calc);
    if (orthogonal && !keep) {
      band = readoutBand(env, samples.map(h => verdictHTML(h)));
      rect.h -= band;
    } else if (orthogonal && keep) {
      // With `keep_orthogonal`, the box of calculations (if any) sits just above the verdict, so that the conclusion
      // comes after the calculation, with the same gap between the boxes, and between the plot and the boxes, as between
      // the boxes and the canvas's edge.
      const gap = 0.6 * parseFloat(getComputedStyle(env.readout).fontSize);
      band = readoutBand(env, samples.map(h => verdictHTML(h))) - 6 + gap;
      rect = canvasRect(s, 4);
      rect.h -= band - 4;
      if (!env.calc.hidden) {
        const below = env.canvas.parentElement ? env.canvas.parentElement.clientHeight - (env.readout.offsetTop + env.readout.offsetHeight) : 0;
        env.calc.style.bottom = `${below + env.readout.offsetHeight + gap}px`;
        rect.h -= env.calc.offsetHeight + gap;
      }
    }
    const [ex, ey] = equalRanges([-4, 4], [-4, 4], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1 });
    // With `angle`, the angle between x and y: an arc, or a right-angle mark when they are orthogonal.
    const nx = Math.hypot(...x), ny = Math.hypot(...y);
    const showTheta = params.theta !== false;
    if (params.angle !== false && nx > 0 && ny > 0) {
      const ax = Math.atan2(x[1], x[0]), ay = Math.atan2(y[1], y[0]);
      let delta = ay - ax;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      const r = Math.min(0.7, 0.45 * Math.min(nx, ny));
      const theta = { text: "θ", tex: "\\theta" };
      if (Math.abs(dot(x, y)) < 1e-9) {
        const u: [number, number] = [x[0] / nx * r * 0.7, x[1] / nx * r * 0.7], v: [number, number] = [y[0] / ny * r * 0.7, y[1] / ny * r * 0.7];
        plot.path([u, [u[0] + v[0], u[1] + v[1]], v], ANGLE_COLOR, 2);
        // θ beside the mark, on the far side of its corner.
        const c: [number, number] = [u[0] + v[0], u[1] + v[1]];
        const [cx, cy] = plot.px(...c), [ox, oy] = plot.px(0, 0), l = Math.hypot(cx - ox, cy - oy);
        if (showTheta) plot.label(theta, c[0], c[1], ANGLE_COLOR, [[cx, cy, (cx - ox) / l, (cy - oy) / l]]);
      } else {
        plot.path(Array.from({ length: 41 }, (_, i) => {
          const t = ax + (delta * i) / 40;
          return [r * Math.cos(t), r * Math.sin(t)] as [number, number];
        }), ANGLE_COLOR, 2);
        const mid = ax + delta / 2;
        if (showTheta) plot.label(theta, r * Math.cos(mid), r * Math.sin(mid), ANGLE_COLOR);
      }
    }
    if (params.rectangles === true) drawRectangles(plot, x, y, xTex, yTex);
    if (params.projection === true) drawProjection(plot, x, y, values, params.rectangles !== true);
    drawArrow(plot, [0, 0], y, Y_COLOR);
    drawArrow(plot, [0, 0], x, X_COLOR);
    plot.dot(x[0], x[1], 5, X_COLOR);
    plot.dot(y[0], y[1], 5, Y_COLOR);
    const coords = params.coordinates === true;
    // The tips' labels clear of the dots, with room for the labels' halos.
    const tipGap = pointGap(s, 5);
    plot.label({ text: tipLabel(names[0], x, coords, decimals), tex: tipLabel(xTex, x, coords, decimals) }, x[0], x[1], X_COLOR, undefined, tipGap);
    plot.label({ text: tipLabel(names[1], y, coords, decimals), tex: tipLabel(yTex, y, coords, decimals) }, y[0], y[1], Y_COLOR, undefined, tipGap);
    if (params.lengths === true) {
      // Each length beside its arrow, on the side away from the other vector (or else on the other side).
      const xLen = `\\norm{${xTex}}${values ? ` = ${nx.toFixed(2)}` : ""}`, yLen = `\\norm{${yTex}}${values ? ` = ${ny.toFixed(2)}` : ""}`;
      const turn = Math.sign(x[0] * y[1] - x[1] * y[0]) || 1;
      // The projection's bracket runs beside x from 0 to the foot (the fraction t of x), on the side away from y, so
      // the length of x goes beside the rest of x, or on the side of y when the bracket covers all of x.
      const t = params.projection === true && dot(x, x) > 0 ? dot(x, y) / dot(x, x) : 0;
      const rects = params.rectangles === true ? productRectangles(x, y) : null;
      if (rects) {
        // The length of x beside the rectangles' side ‖x‖ (x turned a quarter turn), outside them.
        const [ax, ay] = plot.px(0, 0), [cx, cy] = plot.px(rects.outer[3][0] / 2, rects.outer[3][1] / 2), [fx, fy] = plot.px(...rects.outer[1]);
        const l = Math.hypot(fx - ax, fy - ay) || 1;
        plot.label({ text: xLen, tex: xLen }, rects.outer[3][0] / 2, rects.outer[3][1] / 2, X_COLOR, [[cx, cy, (ax - fx) / l, (ay - fy) / l]], 6);
      } else if (t >= 0.8) lengthLabel(plot, x, xLen, X_COLOR, turn);
      else lengthLabel(plot, x, xLen, X_COLOR, -turn, t > 0 ? (t + 1) / 2 : 0.5);
      // The length of y goes on the side away from x, or, with the projection, on the side away from the dashed line
      // from its tip to the foot (which, for an obtuse angle, is the side away from x).
      const foot = params.projection === true ? projectionFoot(x, y) : null;
      const ySide = foot ? (dot([-y[1], y[0]], [foot[0] - y[0] / 2, foot[1] - y[1] / 2]) > 0 ? -1 : 1) : turn;
      lengthLabel(plot, y, yLen, Y_COLOR, ySide);
    }
    s.finish();
  };
};
