// ╭───────────────────────────────────────────────────────────────╮
// │   Euclidean, taxicab, and Chebyshev distances (or norms) in ℝ²  │
// ╰───────────────────────────────────────────────────────────────╯
// The reader drags two points p and q on a grid (they snap to its lines), and the figure draws the distances between
// them that `show` names: the Euclidean distance d₂ as the straight segment from p to q, the taxicab distance d₁ as a
// path along the grid (up or down from p, then across to q), and the Chebyshev distance d_∞ as the two legs the other
// way around (across from p, then up or down to q), the shorter one faint gray (d_∞ is the longer one). For a norm,
// the paths go the same ways from the origin to x. So the two paths are on opposite sides of the segment from p to q,
// and each looks the same in every figure. The legs are labeled with their lengths, |p₁ − q₁| and |p₂ − q₂|,
// and, without the taxicab path, the longer one with "d_∞ =" in front (both, when they are equal). Each distance is
// named beside it in its color, and a box works out each one from its formula, with the distance's name and value in
// its color and the rest near-black (the lengths of the taxicab legs are near-black too). The points p and q are near-black. With `of: norm`, there is one point, the tip of a vector x from the origin, and the box works out the
// norms of x instead. Optionally, the figure draws the unit ball of each norm around p (or the origin): a circle, a
// diamond, and a square.
//
// Params:
//   show:       the distances or norms, in this order: any of euclidean, taxicab, chebyshev (default all three).
//   of:         distance (default) or norm.
//   p, q:       the points at the start (default [1, 1] and [4, 5]); for a norm, x (default [3, 4]).
//   unit_balls: true to draw the unit balls, the points at distance 1 from p (default false), or "only" to draw only
//               the unit balls around the origin, solid, with a key (and no points, paths, or box).
//   snap:       the grid step that the points snap to (default 1).
//   leg_labels: false to leave out the lengths of the taxicab path's legs (default true).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow, dragPoints } from "./plane_arrows";
import { FigureEnv, Widget, fixed, showCalc, showKey, snapDecimals, steadyNumTex, texColor, texHTML, showReadout } from "./widget";

export type Kind = "euclidean" | "taxicab" | "chebyshev";
export const KINDS: readonly Kind[] = ["euclidean", "taxicab", "chebyshev"];
// Blue for the Euclidean distance (orange is too light for a thin segment), and near-black for the points.
export const COLORS: Record<Kind, string> = { euclidean: OKABE_ITO.blue, taxicab: OKABE_ITO.vermillion, chebyshev: OKABE_ITO.bluishGreen };
const POINT_COLOR = "#2f3542";
// The shorter Chebyshev leg, which isn't the distance: faint gray, and its label gray.
const faint = "rgba(95, 99, 104, 0.35)", FAINT_TEXT = "#80868b";

/** A number in TeX: an integer, or with up to 2 decimals. */
export const n2 = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};
/** The name of a distance in TeX, such as d_{1}(p, q), or of a norm, such as \norm{x}_{1}. */
export function distanceName(kind: Kind, norm = false): string {
  const sub = kind === "euclidean" ? "2" : kind === "taxicab" ? "1" : "\\infty";
  return norm ? `\\norm{x}_{${sub}}` : `d_{${sub}}(p, q)`;
}

/**
 * A line of the box with the distance's name (at the start of the line) and its value (the number at the end) in
 * `color`, and the rest in the default ink.
 */
export function colorNameAndValue(line: string, name: string, color: string): string {
  const named = line.startsWith(name) ? texColor(color, name) + line.slice(name.length) : line;
  return named.replace(/( = | \\approx )(-?[\d.]+)$/, (_, rel: string, v: string) => rel + texColor(color, v));
}

/** The distance between p and q of each kind. */
export function distance(kind: Kind, p: [number, number], q: [number, number]): number {
  const dx = Math.abs(p[0] - q[0]), dy = Math.abs(p[1] - q[1]);
  return kind === "euclidean" ? Math.hypot(dx, dy) : kind === "taxicab" ? dx + dy : Math.max(dx, dy);
}

/**
 * Steady widths for the numbers in the middle of a line (see `steadyNumTex`): every number with `decimals` decimals, and
 * each kind of number as wide as its largest size, for points with coordinates up to `max` in size.
 */
export interface Room { decimals: number; max: number }

/**
 * The lines of TeX that work out a distance between p and q (or, with q at the origin and `norm`, a norm of p): the
 * formula, and then the numbers on a line of their own, starting with "=". With `short`, one line, without the formula.
 */
export function distanceLines(kind: Kind, p: [number, number], q: [number, number], norm = false, short = false, room?: Room): string[] {
  const line = distanceLine(kind, p, q, norm, room);
  const [name, general, ...rest] = line.split(" = ");
  return short ? [[name, ...rest].join(" = ")] : [`${name} = ${general}`, `\\phantom{${name}} = ${rest.join(" = ")}`];
}

/**
 * The line of TeX that works out a distance between p and q (or, with q at the origin and `norm`, a norm of p). With
 * `room`, the numbers keep steady widths; without it, they have up to 2 decimals and no zeros at the end.
 */
export function distanceLine(kind: Kind, p: [number, number], q: [number, number], norm = false, room?: Room): string {
  const dx = p[0] - q[0], dy = p[1] - q[1];
  const name = distanceName(kind, norm);
  // A number as wide as the largest of its kind, `max`: a coordinate, a difference, a square, or a sum of squares.
  const num = (v: number, max: number) => (room ? steadyNumTex(v, room.decimals, max) : n2(v));
  const coord = (v: number) => num(v, room?.max ?? 0), diff = (v: number) => num(v, 2 * (room?.max ?? 0));
  /** A number in parentheses when it is negative, such as the −2 in 1 − (−2). */
  const signed = (v: number) => (v < 0 ? `(${coord(v)})` : coord(v));
  // The differences, as written in the formula: p₁ − q₁ for a distance, and x₁ for a norm.
  const d1 = norm ? signed(p[0]) : `${coord(p[0])} - ${signed(q[0])}`, d2 = norm ? signed(p[1]) : `${coord(p[1])} - ${signed(q[1])}`;
  const a1 = diff(Math.abs(dx)), a2 = diff(Math.abs(dy));
  // The value at the end of the line needs no room, but with `room` it keeps its decimals.
  const end = (v: number) => (room ? fixed(v, room.decimals).replace("−", "-") : n2(v));
  if (kind === "euclidean") {
    const general = norm ? "\\sqrt{x_1^2 + x_2^2}" : "\\sqrt{(p_1 - q_1)^2 + (p_2 - q_2)^2}";
    const sum = dx * dx + dy * dy, r = Math.sqrt(sum);
    // √v: exact for a perfect square, and otherwise √v ≈ its value.
    const whole = Math.abs(sum - Math.round(sum)) < 1e-9 && Math.abs(r - Math.round(r)) < 1e-9;
    const sumTex = room ? steadyNumTex(sum, 2 * room.decimals, 8 * room.max * room.max) : n2(sum);
    const value = room ? `${whole ? "=" : "\\approx"} ${fixed(r, 2)}` : whole ? `= ${Math.round(r)}` : `\\approx ${r.toFixed(2)}`;
    return `${name} = ${general} = \\sqrt{${norm ? `${signed(p[0])}^2 + ${signed(p[1])}^2` : `(${d1})^2 + (${d2})^2`}} = \\sqrt{${sumTex}} ${value}`;
  }
  if (kind === "taxicab") {
    const general = norm ? "\\abs{x_1} + \\abs{x_2}" : "\\abs{p_1 - q_1} + \\abs{p_2 - q_2}";
    return `${name} = ${general} = \\abs{${d1}} + \\abs{${d2}} = ${a1} + ${a2} = ${end(Math.abs(dx) + Math.abs(dy))}`;
  }
  const general = norm ? "\\max(\\abs{x_1}, \\abs{x_2})" : "\\max(\\abs{p_1 - q_1}, \\abs{p_2 - q_2})";
  return `${name} = ${general} = \\max(${a1}, ${a2}) = ${end(Math.max(Math.abs(dx), Math.abs(dy)))}`;
}

/**
 * The labels of the two legs of the Chebyshev distance, across (|p₁ − q₁|) and up or down (|p₂ − q₂|), or null for a
 * leg without a label (a shorter leg of length 0). A longest leg gets "d_∞ =" in front (‖x‖_∞ for a norm): both legs
 * when they are equal, and only the leg across when p = q.
 */
export function chebyshevLegLabels(dx: number, dy: number, norm = false): ({ tex: string; longer: boolean } | null)[] {
  const name = norm ? "\\norm{x}_{\\infty}" : "d_{\\infty}";
  const legs: [number, string, boolean][] = [
    [dx, norm ? "\\abs{x_1}" : "\\abs{p_1 - q_1}", dx >= dy],
    [dy, norm ? "\\abs{x_2}" : "\\abs{p_2 - q_2}", dy >= dx && dy > 0],
  ];
  return legs.map(([length, leg, longer]) =>
    length === 0 && !longer ? null : { tex: `${longer ? `${name} = ` : ""}${leg} = ${n2(length)}`, longer });
}

/**
 * The points at distance 1 from c, as a closed path: a circle for the Euclidean distance, a diamond for the taxicab
 * distance, and a square for the Chebyshev distance.
 */
export function unitBall(kind: Kind, c: [number, number] = [0, 0]): [number, number][] {
  const corners: [number, number][] = kind === "euclidean"
    ? Array.from({ length: 73 }, (_, i) => [Math.cos((i * Math.PI) / 36), Math.sin((i * Math.PI) / 36)])
    : kind === "taxicab" ? [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]]
    : [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]];
  return corners.map(([x, y]) => [c[0] + x, c[1] + y]);
}

/**
 * The unit circles of the norms in `show`, alone: each the vectors x with norm 1, drawn in the norm's color, with a key
 * in the corner (the curves meet on the axes and run close together between them, so names beside them would crowd).
 */
function unitBallsAlone(env: FigureEnv, show: Kind[]): () => void {
  return () => {
    const s = env.scene;
    showCalc(env, []);
    showKey(env, show.map(k => ({
      symbol: "━", color: COLORS[k],
      label: texHTML(env, `\\norm{x}_{${k === "euclidean" ? "2" : k === "taxicab" ? "1" : "\\infty"}} = 1`),
    })));
    showReadout(env, "");
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges([-1.75, 1.75], [-1.75, 1.75], rect.w, rect.h);
    const plot = new Plot2D(s, rect, ex, ey);
    // The curves first and then the axes, so that the tick labels at ±1, where all the curves cross the axes, stay
    // readable over them.
    plot.clipped(() => {
      for (const k of show) plot.path(unitBall(k), COLORS[k], 2.5);
    });
    plot.axes({ xStep: 0.5, yStep: 0.5 });
    s.finish();
  };
}

export const distances: Widget = env => {
  const params = env.params;
  if (params.unit_balls === "only") {
    const show = (Array.isArray(params.show) ? params.show : KINDS).filter((k): k is Kind => KINDS.includes(k as Kind));
    return unitBallsAlone(env, show);
  }
  const show = (Array.isArray(params.show) ? params.show : KINDS).filter((k): k is Kind => KINDS.includes(k as Kind));
  const norm = params.of === "norm";
  const snap = Number(params.snap ?? 1);
  const pts: Record<string, [number, number]> = norm
    ? { x: ((params.x as number[] | undefined) ?? [3, 4]).map(Number) as [number, number] }
    : { p: ((params.p as number[] | undefined) ?? [1, 1]).map(Number) as [number, number], q: ((params.q as number[] | undefined) ?? [4, 5]).map(Number) as [number, number] };
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-1, 6], [-1, 6]);
  dragPoints(env, () => plot, pts, snap);

  return () => {
    const s = env.scene;
    const p = norm ? pts.x : pts.p, q: [number, number] = norm ? [0, 0] : pts.q;
    // One distance: its formula, and then the numbers. Several: the numbers of each, on a line each.
    // The numbers keep their widths while the reader drags: the plot shows coordinates of one digit.
    const room: Room = { decimals: snapDecimals(snap), max: 9 };
    showCalc(env, show.flatMap(k => distanceLines(k, p, q, norm, show.length > 1, room).map(l => colorNameAndValue(l, distanceName(k, norm), COLORS[k]))), "top-left");
    showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const base: [number, number] = norm ? [-5, 5] : [-1, 7];
    const [ex, ey] = equalRanges(base, base, rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1 });
    // Both paths along the grid go from a start to an end: from p to q, or, for a norm, from the origin to x. The
    // Chebyshev legs go across and then up or down; the taxicab path goes up or down and then across, the other way
    // around, so the two never overlap, and each looks the same in every figure.
    const [a, b] = norm ? [q, p] : [p, q];
    const corner: [number, number] = [b[0], a[1]];
    const taxiCorner: [number, number] = [a[0], b[1]];
    plot.clipped(() => {
      // The unit balls around p (or the origin).
      if (params.unit_balls === true) for (const k of show) plot.path(unitBall(k, norm ? [0, 0] : p), COLORS[k], 1.75, [5, 4]);
      if (show.includes("taxicab")) plot.path([a, taxiCorner, b], COLORS.taxicab, 5, [], true);
      // The Chebyshev distance: both legs, |p₁ − q₁| across and |p₂ − q₂| up or down, with the shorter one faint gray,
      // since the distance is the longer one (both solid when they are equal).
      if (show.includes("chebyshev")) {
        const dx = Math.abs(p[0] - q[0]), dy = Math.abs(p[1] - q[1]);
        plot.path([a, corner], dx >= dy ? COLORS.chebyshev : faint, 2.5, [], true);
        plot.path([corner, b], dy >= dx ? COLORS.chebyshev : faint, 2.5, [], true);
      }
    });
    if (show.includes("euclidean")) {
      if (norm) drawArrow(plot, q, p, COLORS.euclidean, 2.75);
      // Registered with the labels (avoid), so that the names of p and q keep off it.
      else plot.path([p, q], COLORS.euclidean, 2.75, [], true);
    }
    // Each path's name beside it, in its color, as in the box: d₂ beside the segment, d₁ outside the corner of the
    // taxicab path, and d_∞ beside the longer leg.
    const sub = (k: Kind) => (k === "euclidean" ? "2" : k === "taxicab" ? "1" : "\\infty");
    const nameOf = (k: Kind) => (norm ? { text: `‖x‖${k === "chebyshev" ? "∞" : sub(k)}`, tex: `\\norm{x}_{${sub(k)}}` } : { text: `d${k === "chebyshev" ? "∞" : sub(k)}`, tex: `d_{${sub(k)}}` });
    const font = `${s.px(15)}px serif`, small = `${s.px(13)}px serif`;
    const [px0, py0] = plot.px(...p), [qx, qy] = plot.px(...q);
    /**
     * The legs of the path from the start to the end through corner c, in pixels: the middle of the leg across and of
     * the leg up or down, each with the direction straight out of the triangle start, c, end; and the corner, with the
     * direction out of the triangle through it.
     */
    const legsThrough = (c: [number, number]) => {
      const [ax, ay] = plot.px(...a), [bx, by] = plot.px(...b), [cx, cy] = plot.px(...c);
      const mx = (ax + bx + cx) / 3, my = (ay + by + cy) / 3;
      // The leg across joins c to the point at its height, and the leg up or down to the point straight above or below it.
      const acrossX = (cx + (c[1] === a[1] ? ax : bx)) / 2, upY = (cy + (c[0] === a[0] ? ay : by)) / 2;
      const l = Math.hypot(cx - mx, cy - my) || 1;
      return {
        across: [acrossX, cy, 0, cy > my ? 1 : -1] as [number, number, number, number],
        upDown: [cx, upY, cx > mx ? 1 : -1, 0] as [number, number, number, number],
        corner: [cx, cy, (cx - mx) / l, (cy - my) / l] as [number, number, number, number],
        center: [mx, my] as [number, number],
      };
    };
    const cheb = legsThrough(corner), taxi = legsThrough(taxiCorner);
    const flip = ([x, y, ux, uy]: [number, number, number, number]): [number, number, number, number] => [x, y, -ux, -uy];
    if (show.includes("euclidean") && (p[0] !== q[0] || p[1] !== q[1])) {
      // Straight out from the segment's middle, on the side away from the Chebyshev corner (or else toward it).
      const ex = (px0 + qx) / 2, ey = (py0 + qy) / 2;
      const l = Math.hypot(qx - px0, qy - py0);
      const side = (qy - py0) * (cheb.center[0] - ex) - (qx - px0) * (cheb.center[1] - ey) > 0 ? -1 : 1;
      const ux = (side * (qy - py0)) / l, uy = (-side * (qx - px0)) / l;
      // With its value: exact when it is whole, and otherwise to 2 decimals.
      const d = distance("euclidean", p, q), whole = Math.abs(d - Math.round(d)) < 1e-9;
      const value = `${whole ? "=" : "\\approx"} ${whole ? Math.round(d) : d.toFixed(2)}`;
      const name = nameOf("euclidean");
      s.labelAway({ text: `${name.text} ${whole ? "=" : "≈"} ${whole ? Math.round(d) : d.toFixed(2)}`, tex: `${name.tex} ${value}` }, [[ex, ey, ux, uy], [ex, ey, -ux, -uy]], COLORS.euclidean, font, 12);
    }
    // A name with its value, such as "d₁ = 7".
    const withValue = (k: Kind) => {
      const name = nameOf(k), v = n2(distance(k, p, q));
      return { text: `${name.text} = ${v}`, tex: `${name.tex} = ${v}` };
    };
    // The taxicab path's two legs, each with its length, outside its triangle: |p₁ − q₁| across and |p₂ − q₂| up or down
    // (|x₁| and |x₂| for a norm), unless `leg_labels` is false.
    if (show.includes("taxicab") && params.leg_labels !== false) {
      const legs: [[number, number, number, number], number, string][] = [
        [taxi.across, Math.abs(p[0] - q[0]), norm ? "\\abs{x_1}" : "\\abs{p_1 - q_1}"],
        [taxi.upDown, Math.abs(p[1] - q[1]), norm ? "\\abs{x_2}" : "\\abs{p_2 - q_2}"],
      ];
      for (const [anchor, length, name] of legs) {
        if (length === 0) continue;
        s.labelAway({ text: `${name} = ${n2(length)}`, tex: `${name} = ${n2(length)}` }, [anchor, flip(anchor)], POINT_COLOR, small, 8);
      }
    }
    // d₁ with its value at the corner of the taxicab path, after the legs' labels so that it keeps off them: out of the
    // corner diagonally, or else straight out past the leg up or down, or past the leg across.
    if (show.includes("taxicab") && p[0] !== q[0] && p[1] !== q[1]) {
      const [cx, cy] = taxi.corner;
      s.labelAway(withValue("taxicab"), [taxi.corner, [cx, cy, 0, taxi.across[3]], [cx, cy, taxi.upDown[2], 0]], COLORS.taxicab, font, 8);
    } else if (show.includes("taxicab") && (p[0] !== q[0] || p[1] !== q[1])) {
      // With p and q on one horizontal or vertical line, the path is the segment from p to q, under the other distances'
      // segments, whose names go at its middle: d₁ goes beside it, a quarter of the way from either end, on either side.
      const nx = py0 === qy ? 0 : 1, ny = py0 === qy ? 1 : 0;
      const anchors: [number, number, number, number][] = [0.25, 0.75].flatMap(t => {
        const x = px0 + t * (qx - px0), y = py0 + t * (qy - py0);
        return [[x, y, -nx, -ny], [x, y, nx, ny]] as [number, number, number, number][];
      });
      s.labelAway(withValue("taxicab"), anchors, COLORS.taxicab, font, 8);
    }
    // Without the taxicab path, the Chebyshev legs get the labels, with "d_∞ =" in front of the longer one (of both, when they are equal).
    if (show.includes("chebyshev") && !show.includes("taxicab")) {
      const dx = Math.abs(p[0] - q[0]), dy = Math.abs(p[1] - q[1]);
      const labels = chebyshevLegLabels(dx, dy, norm);
      [cheb.across, cheb.upDown].forEach((anchor, i) => {
        const label = labels[i];
        if (!label) return;
        s.labelAway({ text: label.tex, tex: label.tex }, [anchor, flip(anchor)], label.longer ? COLORS.chebyshev : FAINT_TEXT, small, 8);
      });
    } else if (show.includes("chebyshev") && (p[0] !== q[0] || p[1] !== q[1])) {
      // Straight out from the longer leg, or straight in, when its leg's label is outside it.
      const anchor = Math.abs(p[0] - q[0]) >= Math.abs(p[1] - q[1]) ? cheb.across : cheb.upDown;
      // With p and q on one horizontal or vertical line, d₂ is at the middle and d₁ a quarter of the way along, so
      // d_∞ may go three quarters of the way along instead.
      const aligned = p[0] === q[0] || p[1] === q[1];
      const [x, y] = [px0 + 0.75 * (qx - px0), py0 + 0.75 * (qy - py0)];
      const later: [number, number, number, number][] = aligned ? [[x, y, anchor[2], anchor[3]], flip([x, y, anchor[2], anchor[3]])] : [];
      s.labelAway(withValue("chebyshev"), [anchor, flip(anchor), ...later], COLORS.chebyshev, font, 8);
    }
    for (const [name, v] of Object.entries(pts)) {
      plot.dot(v[0], v[1], 6, POINT_COLOR);
      // Farther from the dot than the default gap (which is measured from its center), so the name doesn't crowd it.
      plot.label({ text: name, tex: name }, v[0], v[1], POINT_COLOR, undefined, 15);
    }
    s.finish();
  };
};
