// ╭───────────────────────────────────────────────────────────────╮
// │   The Lie derivative of V along f, at a point the reader drags  │
// ╰───────────────────────────────────────────────────────────────╯
// On the left, the plane ℝ² with short arrows along a swirling vector field f(x) = 1.5 (sin x₁ cos x₂, −cos x₁ sin x₂),
// the level curves of a function V with four local minima, and a point x that the reader drags (it snaps to a grid).
// At x, the arrows ∇V(x) and f(x), the level curve of V through x, and the set where V is at most V(x) (shaded). On the
// right (below on a narrow screen), a 3D view, which dragging turns, of the graph of V over the plane, with the same
// shading and level curves, and, at the point (x, V(x)), an arrow along the graph in the direction of f(x), which climbs
// or falls as L_f V(x) is positive or negative. A box gives L_f V(x) = ⟨∇V(x), f(x)⟩ and its value, and a verdict says
// whether V increases or decreases in the direction of f(x).
//
// Params:
//   x:     the point at the start (default [2, 0.5]).
//   snap:  the grid step that x snaps to (default 0.1).

import { Rotator, Scene, Vec3 } from "../common/scene3d";
import { fitHeight } from "./animation";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { Grid, cellSegments, clipPolygon, gridCell, levelSegments, sampleGrid } from "./lyapunov";
import { Plot2D, AXIS_COLOR, Rect, equalRanges } from "./plot2d";
import { drawArrow, dragPoints } from "./plane_arrows";
import { Widget, anchorsAround, fixed, showCalc, showInstruction, showReadout, texColor, texHTML } from "./widget";

const F_COLOR = PLOT_COLORS[0], GRAD_COLOR = PLOT_COLORS[1], INK = "#2f3542";
const FIELD_COLOR = "rgba(95, 99, 104, 0.32)", LEVEL_COLOR = "rgba(213, 94, 0, 0.35)";
const SUBLEVEL_FILL = "rgba(95, 99, 104, 0.14)";

/**
 * V(x) = ((x₁² − 9/4)² + 2 (x₂² − 1)²) / 32, which has four local minima (all 0), at (±1.5, ±1), saddles between
 * them, and a local maximum at 0.
 */
export const lieV = ([x1, x2]: Pt) => ((x1 * x1 - 2.25) ** 2 + 2 * (x2 * x2 - 1) ** 2) / 32;
/** ∇V(x) = (x₁ (x₁² − 9/4) / 8, x₂ (x₂² − 1) / 4). */
export const lieGrad = ([x1, x2]: Pt): Pt => [(x1 * (x1 * x1 - 2.25)) / 8, (x2 * (x2 * x2 - 1)) / 4];
/**
 * f(x) = 1.5 (sin x₁ cos x₂, −cos x₁ sin x₂): a grid of swirls (cells π wide, turning one way and the other), whose
 * solutions run along the level curves of sin x₁ sin x₂.
 */
export const lieField = ([x1, x2]: Pt): Pt => [1.5 * Math.sin(x1) * Math.cos(x2), -1.5 * Math.cos(x1) * Math.sin(x2)];
/** L_f V(x) = ⟨∇V(x), f(x)⟩. */
export const lieDerivative = (x: Pt) => {
  const g = lieGrad(x), f = lieField(x);
  return g[0] * f[0] + g[1] * f[1];
};

/** The levels of V whose curves are drawn: the minima's neighborhoods, the saddles (1/16 and 5/32), and up. */
export const LIE_LEVELS = [0.02, 1 / 16, 5 / 32, 0.3, 0.6, 1, 1.6, 2.5, 4];

/** The sign of L_f V(x), counting values within 10⁻⁹ of 0 (round-off) as 0. */
export const lieSign = (x: Pt) => {
  const l = lieDerivative(x);
  return Math.abs(l) < 1e-9 ? 0 : Math.sign(l);
};

/**
 * The line of TeX for L_f V(x) = ⟨∇V(x), f(x)⟩ and its value at x, with `digits` decimals. `c.grad` and `c.f` color
 * the names of ∇V(x) and f(x), as the arrows are colored. (The value is last on the line, so it needs no steady width.)
 */
export function lieLines(x: Pt, digits = 2, c: { grad: (t: string) => string; f: (t: string) => string } = { grad: t => t, f: t => t }): string[] {
  const X = "\\vect{x}", grad = c.grad(`\\nabla V(${X})`), fx = c.f(`\\vect{f}(${X})`);
  return [`L_{\\vect{f}} V(${X}) = \\ip{${grad}}{${fx}} = ${fixed(lieDerivative(x), digits).replace("−", "-")}`];
}

/** The verdict, as TeX pieces joined by words: whether V increases, decreases, or stays level in the direction of f(x). */
export function lieVerdict(x: Pt): { tex: string; words: string } {
  const L = "L_{\\vect{f}} V(\\vect{x})";
  if (Math.hypot(...lieField(x)) < 1e-9) return { tex: "\\vect{f}(\\vect{x}) = 0", words: "so V does not change." };
  if (Math.hypot(...lieGrad(x)) < 1e-9) return { tex: "\\nabla V(\\vect{x}) = 0", words: "so x is a critical point of V, and V is level in every direction." };
  switch (lieSign(x)) {
    case 1: return { tex: `${L} > 0`, words: "so V increases in the direction of f(x)." };
    case -1: return { tex: `${L} < 0`, words: "so V decreases in the direction of f(x)." };
    default: return { tex: `${L} = 0`, words: "so f(x) is tangent to the level curve of V." };
  }
}

/** The TeX for each math name in the verdict's words. */
const VERDICT_MATH: Record<string, string> = { "f(x)": "\\vect{f}(\\vect{x})", "V": "V", "x": "\\vect{x}" };

/**
 * The verdict's words with f(x), V, and x typeset by `tex`. One pass over the words, so the HTML that `tex` returns
 * (which contains letters such as "x" in its attributes and speech text) is never searched again.
 */
export function verdictWordsHTML(words: string, tex: (t: string) => string): string {
  return words.replace(/f\(x\)|\b[Vx]\b/g, m => tex(VERDICT_MATH[m]));
}

/**
 * The end of the segment from `from` (inside the box) toward `to`, cut off where it leaves the box shrunk by `margin`
 * on each side, so that the label of an arrow that runs off the plot stays on the plot.
 */
export function clipToBox(from: Pt, to: Pt, x: [number, number], y: [number, number], margin = 0): Pt {
  let t = 1;
  const lo = [x[0] + margin, y[0] + margin], hi = [x[1] - margin, y[1] - margin];
  for (const i of [0, 1]) {
    const d = to[i] - from[i];
    if (d > 0 && to[i] > hi[i]) t = Math.min(t, (hi[i] - from[i]) / d);
    if (d < 0 && to[i] < lo[i]) t = Math.min(t, (lo[i] - from[i]) / d);
  }
  t = Math.max(0, t);
  return [from[0] + t * (to[0] - from[0]), from[1] + t * (to[1] - from[1])];
}

/** Short arrows of one length on a grid of plot points, pointing along the field. */
function drawFieldArrows(plot: Plot2D, f: (p: Pt) => Pt, spacing: number): void {
  const ctx = plot.ctx, len = plot.scene.px(14), head = plot.scene.px(2.5);
  ctx.strokeStyle = FIELD_COLOR;
  ctx.fillStyle = FIELD_COLOR;
  ctx.lineWidth = 1.2;
  const [x0, x1] = plot.xRange, [y0, y1] = plot.yRange;
  for (let a = Math.ceil(x0 / spacing) * spacing; a <= x1; a += spacing) {
    for (let b = Math.ceil(y0 / spacing) * spacing; b <= y1; b += spacing) {
      const [u, w] = f([a, b]), n = Math.hypot(u, w);
      const [px, py] = plot.px(a, b);
      if (n < 1e-9) continue;
      // Screen y points down.
      const ux = u / n, uy = -w / n;
      const ex = px + (ux * len) / 2, ey = py + (uy * len) / 2;
      ctx.beginPath();
      ctx.moveTo(px - (ux * len) / 2, py - (uy * len) / 2);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - ux * head * 1.4 - uy * head, ey - uy * head * 1.4 + ux * head);
      ctx.lineTo(ex - ux * head * 1.4 + uy * head, ey - uy * head * 1.4 - ux * head);
      ctx.closePath();
      ctx.fill();
    }
  }
}

/** Fills, as one path, the parts of the grid's cells where the sampled function is at most c. */
function fillSublevel(ctx: CanvasRenderingContext2D, g: Grid, c: number, toPx: (p: Pt) => [number, number], fill: string): void {
  ctx.beginPath();
  for (let j = 0; j < g.m; j++) {
    for (let i = 0; i < g.n; i++) {
      const { corners, vals } = gridCell(g, i, j);
      if (Math.min(...vals) > c) continue;
      const part = clipPolygon(corners, vals, c);
      if (part.points.length < 3) continue;
      part.points.forEach((p, k) => {
        const [px, py] = toPx(p);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath();
    }
  }
  ctx.fillStyle = fill;
  ctx.fill();
}

/** Strokes, as one path, the given segments. */
function strokeSegments(ctx: CanvasRenderingContext2D, segments: [Pt, Pt][] | [Vec3, Vec3][], toPx: (p: Pt | Vec3) => [number, number], color: string, width: number): void {
  ctx.beginPath();
  for (const [a, b] of segments) {
    ctx.moveTo(...toPx(a));
    ctx.lineTo(...toPx(b));
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

/**
 * Where the plane and the 3D view go on a canvas `width` pixels wide, and how tall the canvas is: side by side (the
 * plane on the left, under the box of calculations, which is `calcW` × `calcH`) on a canvas at least 560 pixels wide,
 * and otherwise the plane above the 3D view. The 3D view starts below the box if the box reaches over it.
 */
export function lieLayout(width: number, calcW: number, calcH: number, margin = 4): { height: number; plane: Rect; view: Rect } {
  const top = calcH > 0 ? calcH + 6 : 0;
  if (width >= 560) {
    const height = Math.round(width * 0.6);
    const w = (width - 3 * margin) / 2;
    const viewX = 2 * margin + w;
    const viewTop = calcW + margin > viewX ? top : 0;
    return {
      height,
      plane: { x: margin, y: margin + top, w, h: height - 2 * margin - top },
      view: { x: viewX, y: margin + viewTop, w, h: height - 2 * margin - viewTop },
    };
  }
  const planeH = Math.round(width * 0.8), viewH = Math.round(width * 0.8);
  return {
    height: top + planeH + viewH + 3 * margin,
    plane: { x: margin, y: margin + top, w: width - 2 * margin, h: planeH },
    view: { x: margin, y: 2 * margin + top + planeH, w: width - 2 * margin, h: viewH },
  };
}

/**
 * The point (x, V(x)) of the graph of V, and the tip of the arrow from it along the graph in the direction of f(x):
 * (x + f(x), V(x) + L_f V(x)), which climbs where L_f V(x) > 0 and falls where L_f V(x) < 0.
 */
export function liftedArrow(x: Pt): { from: [number, number, number]; to: [number, number, number] } {
  const f = lieField(x), v = lieV(x);
  return { from: [x[0], x[1], v], to: [x[0] + f[0], x[1] + f[1], v + lieDerivative(x)] };
}

/** The box over which the 3D view draws the graph of V, and its grid of cells. */
const BOX_X: [number, number] = [-2.7, 2.7], BOX_Y: [number, number] = [-2, 2];
const CELLS_X = 36, CELLS_Y = 28;
/** How much higher the graph is drawn than V: its highest corner is about 1.6 units high. */
const Z_SCALE = 1.2;
const SURFACE_RGB: [number, number, number] = [150, 170, 200], SURFACE_IN_RGB: [number, number, number] = [120, 124, 132];
const LIGHT: [number, number, number] = [-0.4, -0.5, 0.77];

/**
 * The 3D view in `rect`: the plane of states as a floor (the level curves of V and the set where V ≤ V(x) shaded, as
 * in the plane beside it), the graph of V over it (the part where V ≤ V(x) darker, with the level curves on it), the
 * level curve through x lifted onto the graph, and, at the point (x, V(x)), the arrow along the graph in the direction
 * of f(x).
 */
function draw3D(s: Scene, rect: Rect, x: Pt, grid: Grid, tall: number): void {
  const ctx = s.ctx;
  const halfDiagonal = Math.hypot(BOX_X[1] - BOX_X[0], BOX_Y[1] - BOX_Y[0]) / 2;
  s.cx = rect.x + rect.w / 2;
  s.cy = rect.y + rect.h / 2;
  const upDown = Math.sin(s.pitch) * halfDiagonal + (Math.cos(s.pitch) * tall) / 2;
  s.pxPerUnit = Math.min(rect.w / (2 * halfDiagonal), rect.h / (2 * upDown)) / 1.04;
  const Z = (value: number) => value * Z_SCALE;
  const v = lieV(x);
  const toPx = (p: Pt | Vec3) => s.project([p[0], p[1], p.length === 3 ? (p as Vec3)[2] : 0]).slice(0, 2) as [number, number];

  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();

  // The floor.
  const [x0, x1] = BOX_X, [y0, y1] = BOX_Y;
  s.polygon([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], "rgba(120, 140, 170, 0.06)", "rgba(90, 110, 140, 0.35)");
  fillSublevel(ctx, grid, v, toPx, SUBLEVEL_FILL);
  for (const c of LIE_LEVELS) strokeSegments(ctx, levelSegments(grid, c), toPx, LEVEL_COLOR, 1);
  strokeSegments(ctx, levelSegments(grid, v), toPx, INK, 1.25);
  s.line([x0, 0, 0], [x1, 0, 0], "rgba(47, 53, 66, 0.55)", 1);
  s.line([0, y0, 0], [0, y1, 0], "rgba(47, 53, 66, 0.55)", 1);
  s.dot([x[0], x[1], 0], 4, INK);
  // The V axis, up from the origin.
  s.arrow([0, 0, 0], [0, 0, tall], "rgba(47, 53, 66, 0.8)", 1.25);

  // The graph of V, cell by cell from the back to the front, each cell followed by the level curves on it, so that
  // nearer parts of the graph cover farther ones.
  const order: { i: number; j: number; depth: number }[] = [];
  for (let j = 0; j < grid.m; j++) {
    for (let i = 0; i < grid.n; i++) {
      const { corners, vals } = gridCell(grid, i, j);
      const mid: Vec3 = [(corners[0][0] + corners[2][0]) / 2, (corners[0][1] + corners[2][1]) / 2, Z(vals.reduce((a, b) => a + b, 0) / 4)];
      order.push({ i, j, depth: s.project(mid)[2] });
    }
  }
  order.sort((a, b) => a.depth - b.depth);
  const lift = (p: Pt, value: number): Vec3 => [p[0], p[1], Z(value)];
  for (const { i, j } of order) {
    const { corners, vals } = gridCell(grid, i, j);
    // Lit by the slope of the cell: brighter where the graph faces the light.
    const dzdx = Z((vals[1] + vals[2] - vals[0] - vals[3]) / 2) / (corners[1][0] - corners[0][0]);
    const dzdy = Z((vals[2] + vals[3] - vals[0] - vals[1]) / 2) / (corners[3][1] - corners[0][1]);
    const nn = Math.hypot(dzdx, dzdy, 1);
    const lit = 0.7 + 0.3 * Math.max(0, (-dzdx * LIGHT[0] - dzdy * LIGHT[1] + LIGHT[2]) / nn);
    const fill = (rgb: [number, number, number]) => `rgba(${rgb.map(c => Math.round(c * lit)).join(", ")}, 0.55)`;
    for (const [part, rgb] of [[clipPolygon(corners, vals, v), SURFACE_IN_RGB], [clipPolygon(corners, vals, v, true), SURFACE_RGB]] as const) {
      if (part.points.length < 3) continue;
      // A hairline of the same color closes the gaps between neighboring cells.
      s.polygon(part.points.map((p, n) => lift(p, part.vals[n])), fill(rgb));
      ctx.strokeStyle = fill(rgb);
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    const here: [Vec3, Vec3][] = [];
    for (const c of LIE_LEVELS) for (const [a, b] of cellSegments(corners, vals, c)) here.push([lift(a, c), lift(b, c)]);
    strokeSegments(ctx, here, toPx, LEVEL_COLOR, 1);
    strokeSegments(ctx, cellSegments(corners, vals, v).map(([a, b]): [Vec3, Vec3] => [lift(a, v), lift(b, v)]), toPx, INK, 1.75);
  }

  // From x up to (x, V(x)), and the arrow along the graph in the direction of f(x).
  s.line([x[0], x[1], 0], [x[0], x[1], Z(v)], INK, 1.25, [3, 3]);
  const { from, to } = liftedArrow(x);
  s.arrow([from[0], from[1], Z(from[2])], [to[0], to[1], Z(to[2])], F_COLOR, 2.75);
  s.dot([x[0], x[1], Z(v)], 5, INK);

  // The axes' names.
  const font = `${s.px(16)}px serif`;
  const nameAt = (p: Vec3, label: { text: string; tex: string }) => {
    const [px, py] = s.project(p);
    s.labelAway(label, anchorsAround(px, py), INK, font, 4);
  };
  nameAt([x1, 0, 0], { text: "x₁", tex: "x_1" });
  nameAt([0, y1, 0], { text: "x₂", tex: "x_2" });
  nameAt([0, 0, tall], { text: "V", tex: "V" });
  ctx.restore();
}

export const lieDerivativeFigure: Widget = env => {
  const params = env.params;
  const pts: Record<string, [number, number]> = { x: ((params.x as number[] | undefined) ?? [2, 0.5]).map(Number) as [number, number] };
  const snap = Number(params.snap ?? 0.1);
  let dragged = false;
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-3, 3], [-3, 3]);
  dragPoints(env, () => plot, pts, snap, () => { dragged = true; });

  // The grid of V for the 3D view, and one for the plane, kept until the plane's ranges change.
  const grid3 = sampleGrid(lieV, BOX_X, BOX_Y, CELLS_X, CELLS_Y);
  let plane: { key: string; grid: Grid } | null = null;
  const planeGrid = (xr: [number, number], yr: [number, number]) => {
    const key = `${xr} ${yr}`;
    if (plane?.key !== key) plane = { key, grid: sampleGrid(lieV, xr, yr, 120, Math.round((120 * (yr[1] - yr[0])) / (xr[1] - xr[0]))) };
    return plane.grid;
  };

  // The 3D view, which dragging in it turns.
  const view = { yaw: -0.6, pitch: 0.55 };
  const rotator = new Rotator(view, () => env.redraw());
  let viewRect: Rect | null = null;
  const local = (e: PointerEvent): [number, number] => {
    const box = env.canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const inView = ([a, b]: [number, number]) => !!viewRect && a >= viewRect.x && a <= viewRect.x + viewRect.w && b >= viewRect.y && b <= viewRect.y + viewRect.h;
  let turning = false;
  env.canvas.addEventListener("pointerdown", e => {
    if (!inView(local(e))) return;
    turning = true;
    env.canvas.setPointerCapture(e.pointerId);
    env.canvas.style.cursor = "grabbing";
    rotator.start(e.clientX, e.clientY);
  });
  env.canvas.addEventListener("pointermove", e => {
    if (turning) rotator.move(e.clientX, e.clientY);
    else if (inView(local(e))) env.canvas.style.cursor = "grab";
  });
  const release = (e: PointerEvent) => {
    if (!turning) return;
    turning = false;
    env.canvas.style.cursor = "";
    rotator.end(e.type === "pointerup");
  };
  env.canvas.addEventListener("pointerup", release);
  env.canvas.addEventListener("pointercancel", release);

  return () => {
    const s = env.scene;
    const x = pts.x;
    const color = { grad: (t: string) => texColor(GRAD_COLOR, t), f: (t: string) => texColor(F_COLOR, t) };
    showCalc(env, lieLines(x, 2, color));
    // The instruction until the reader first drags x, and then the verdict.
    if (!dragged) showInstruction(env, `Drag ${texHTML(env, "\\vect{x}")}`, "bottom-left");
    else {
      const v = lieVerdict(x);
      const words = verdictWordsHTML(v.words, t => texHTML(env, t));
      showReadout(env, `${texHTML(env, v.tex)}, ${words}`, "bottom-left", { accent: AXIS_COLOR });
    }

    // The 3D view's box, from the floor to the tip of the V axis, and how far its points are from its center.
    const top = Math.max(...grid3.values) * Z_SCALE;
    const tall = top * 1.1;
    const center: Vec3 = [0, 0, tall / 2];
    const reach = Math.hypot((BOX_X[1] - BOX_X[0]) / 2, (BOX_Y[1] - BOX_Y[0]) / 2, tall / 2);
    view.pitch = Math.max(0.15, Math.min(1.45, view.pitch));
    s.begin(env.canvas, { dim: 3, yaw: view.yaw, pitch: view.pitch, perspective: false, center, extent: reach });
    const calcW = env.calc.hidden ? 0 : env.calc.offsetLeft + env.calc.offsetWidth;
    const calcH = env.calc.hidden ? 0 : env.calc.offsetTop + env.calc.offsetHeight;
    const layout = lieLayout(s.width, calcW, calcH);
    if (fitHeight(env, s.width, layout.height, s.height)) { s.finish(); return; }
    viewRect = layout.view;
    draw3D(s, layout.view, x, grid3, tall);

    const rect = layout.plane;
    const [ex, ey] = equalRanges([-3, 3], [-2.5, 2.5], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    const grid = planeGrid(ex, ey);
    const toPx = (p: Pt | Vec3) => plot.px(p[0], p[1]);
    const v = lieV(x);
    plot.clipped(() => fillSublevel(s.ctx, grid, v, toPx, SUBLEVEL_FILL));
    plot.axes({ xStep: 1, yStep: 1 });
    plot.clipped(() => {
      // Level curves of V, in a light shade of the color of ∇V, which crosses them at right angles.
      for (const c of LIE_LEVELS) strokeSegments(s.ctx, levelSegments(grid, c), toPx, LEVEL_COLOR, 1.3);
      drawFieldArrows(plot, lieField, 0.75);
      // The level curve of V through x.
      strokeSegments(s.ctx, levelSegments(grid, v), toPx, INK, 1.8);
    });
    const g = lieGrad(x), f = lieField(x);
    const tipG: [number, number] = [x[0] + g[0], x[1] + g[1]], tipF: [number, number] = [x[0] + f[0], x[1] + f[1]];
    drawArrow(plot, x, tipG, GRAD_COLOR);
    drawArrow(plot, x, tipF, F_COLOR);
    plot.dot(x[0], x[1], 5, INK);
    plot.pointLabel({ text: "x", tex: "\\vect{x}" }, x[0], x[1], INK, 5);
    // Each label at its arrow's tip, or, for an arrow that runs off the plot, where it leaves the plot.
    const m = 0.08 * (ey[1] - ey[0]);
    const atG = clipToBox(x, tipG, ex, ey, m), atF = clipToBox(x, tipF, ex, ey, m);
    if (Math.hypot(...g) > 0.05) plot.label({ text: "∇V(x)", tex: "\\nabla V(\\vect{x})" }, atG[0], atG[1], GRAD_COLOR);
    if (Math.hypot(...f) > 1e-9) plot.label({ text: "f(x)", tex: "\\vect{f}(\\vect{x})" }, atF[0], atF[1], F_COLOR);
    s.finish();
  };
};
