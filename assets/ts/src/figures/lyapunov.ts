// ╭───────────────────────────────────────────────────────────────╮
// │   A Lyapunov function: the graph of V, and a solution under it  │
// ╰───────────────────────────────────────────────────────────────╯
// A 3D view of the graph of a Lyapunov function V over the plane of states x = (x₁, x₂) of a system ẋ = f(x), with a
// solution x(t) moving on the plane (the floor) and its lift (x(t), V(x(t))) moving on the graph of V. The sublevel
// set of V inside the level curve through x(t) is shaded on the floor and on the graph. Beside (or, on a narrow
// screen, above) the view, a graph of V(x(t)) against t. As the solution moves, it crosses the level curves inward
// (or runs along one, where V̇ = 0), so the point on the graph of V runs downhill, the shaded set shrinks, and V(x(t))
// never increases. The calculations of V and V̇ at x(t) are in a box over the canvas.
//
// The animation repeats; a button pauses it. Dragging turns the view. Clicking (or tapping) the graph of V or the
// floor starts a new solution at the state there. A menu chooses the system (see SYSTEMS).
//
// Params:
//   system: "damped-spring" (default), "spiral", or "pendulum", the system shown first.
//   start:  [x1, x2], where the first solution starts (default: the system's own starting point).

import { OKABE_ITO, Rotator, Scene, Vec3 } from "../common/scene3d";
import { addAnimation, fitHeight } from "./animation";
import { Pt } from "./geometry";
import { integrate } from "./plane_figure";
import { Plot2D, Rect } from "./plot2d";
import { pointGap, Widget, addSelect, anchorsAround, pointAnchors, showCalc, steadyFixedTex, texColor, showReadout } from "./widget";

export interface LyapunovSystem {
  /** The menu's text. */
  name: string;
  /** The right side of ẋ = f(x), and the system as TeX. */
  f: (x: Pt) => Pt;
  fTex: string;
  /** The Lyapunov function, and its derivative along solutions, ∇V(x) · f(x), with TeX for both. */
  V: (x: Pt) => number;
  Vdot: (x: Pt) => number;
  vTex: string;
  vdotTex: string;
  /** The ranges of x₁ and x₂ to show (at least), where the first solution starts, and the levels of V to draw. */
  x: [number, number];
  y: [number, number];
  start: Pt;
  levels: number[];
}

const HALF_SQUARES = (x: Pt) => 0.5 * (x[0] * x[0] + x[1] * x[1]);

export const SYSTEMS: Record<string, LyapunovSystem> = {
  // V̇ is only negative semidefinite: V stays level while the mass turns around (x₂ = 0).
  "damped-spring": {
    name: "Mass on a spring with friction",
    f: ([x1, x2]) => [x2, -x1 - 0.5 * x2],
    fTex: "\\dot{x}_1 = x_2, \\quad \\dot{x}_2 = -x_1 - \\tfrac{1}{2} x_2",
    V: HALF_SQUARES,
    Vdot: ([, x2]) => -0.5 * x2 * x2,
    vTex: "\\tfrac{1}{2} x_1^2 + \\tfrac{1}{2} x_2^2",
    vdotTex: "-\\tfrac{1}{2} x_2^2",
    x: [-2.3, 2.3], y: [-2.3, 2.3], start: [2, 0],
    levels: [0.25, 0.5, 1, 1.5, 2, 2.5],
  },
  // V̇ is negative definite: V decreases at every state but the equilibrium.
  spiral: {
    name: "Spiral",
    f: ([x1, x2]) => [-0.15 * x1 - x2, x1 - 0.15 * x2],
    fTex: "\\dot{x}_1 = -0.15 \\, x_1 - x_2, \\quad \\dot{x}_2 = x_1 - 0.15 \\, x_2",
    V: HALF_SQUARES,
    Vdot: ([x1, x2]) => -0.15 * (x1 * x1 + x2 * x2),
    vTex: "\\tfrac{1}{2} x_1^2 + \\tfrac{1}{2} x_2^2",
    vdotTex: "-0.15 \\, (x_1^2 + x_2^2)",
    x: [-2.3, 2.3], y: [-2.3, 2.3], start: [2, 0],
    levels: [0.25, 0.5, 1, 1.5, 2, 2.5],
  },
  // V is the energy of the pendulum, whose level curves are not ellipses; the level V = 2 passes through the
  // upside-down positions x₁ = ±π, and the sublevel sets above it are not bounded.
  pendulum: {
    name: "Pendulum with friction",
    f: ([x1, x2]) => [x2, -Math.sin(x1) - 0.4 * x2],
    fTex: "\\dot{x}_1 = x_2, \\quad \\dot{x}_2 = -\\sin x_1 - 0.4 \\, x_2",
    V: ([x1, x2]) => 1 - Math.cos(x1) + 0.5 * x2 * x2,
    Vdot: ([, x2]) => -0.4 * x2 * x2,
    vTex: "1 - \\cos x_1 + \\tfrac{1}{2} x_2^2",
    vdotTex: "-0.4 \\, x_2^2",
    x: [-3.6, 3.6], y: [-2.4, 2.4], start: [2.6, 0],
    levels: [0.25, 0.5, 1, 1.5, 2, 2.5],
  },
};

/** Values of a function at the corners of a grid of n × m cells over a box: values[j (n + 1) + i] at (x₀ + i Δx, y₀ + j Δy). */
export interface Grid { values: Float64Array; n: number; m: number; x: [number, number]; y: [number, number] }

export function sampleGrid(f: (p: Pt) => number, x: [number, number], y: [number, number], n: number, m: number): Grid {
  const values = new Float64Array((n + 1) * (m + 1));
  for (let j = 0; j <= m; j++) {
    for (let i = 0; i <= n; i++) values[j * (n + 1) + i] = f([x[0] + ((x[1] - x[0]) * i) / n, y[0] + ((y[1] - y[0]) * j) / m]);
  }
  return { values, n, m, x, y };
}

/**
 * Where the level curve f = c crosses one cell, as 0, 1, or 2 segments, from the cell's corners (counterclockwise from
 * the bottom left) and the values of f there (marching squares).
 */
export function cellSegments(corners: Pt[], vals: number[], c: number): [Pt, Pt][] {
  const d = vals.map(v => v - c);
  const crossings: Pt[] = [];
  for (let e = 0; e < 4; e++) {
    const a = d[e], b = d[(e + 1) % 4];
    if ((a < 0) === (b < 0)) continue;
    const t = a / (a - b);
    const p = corners[e], q = corners[(e + 1) % 4];
    crossings.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
  }
  if (crossings.length === 2) return [[crossings[0], crossings[1]]];
  if (crossings.length < 4) return [];
  // A saddle: the segments cut off the two corners whose sign differs from the middle of the cell.
  const middle = d.reduce((sum, v) => sum + v, 0) / 4;
  return (middle < 0) === (d[0] < 0)
    ? [[crossings[0], crossings[1]], [crossings[2], crossings[3]]]
    : [[crossings[3], crossings[0]], [crossings[1], crossings[2]]];
}

/** The corners of cell (i, j) of a grid, counterclockwise from the bottom left, and the values there. */
export function gridCell(g: Grid, i: number, j: number): { corners: Pt[]; vals: number[] } {
  const dx = (g.x[1] - g.x[0]) / g.n, dy = (g.y[1] - g.y[0]) / g.m;
  const ij: Pt[] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
  return {
    corners: ij.map(([a, b]): Pt => [g.x[0] + a * dx, g.y[0] + b * dy]),
    vals: ij.map(([a, b]) => g.values[b * (g.n + 1) + a]),
  };
}

/** The level curve where the sampled function equals c, as line segments (marching squares). */
export function levelSegments(g: Grid, c: number): [Pt, Pt][] {
  const segments: [Pt, Pt][] = [];
  for (let j = 0; j < g.m; j++) {
    for (let i = 0; i < g.n; i++) {
      const { corners, vals } = gridCell(g, i, j);
      segments.push(...cellSegments(corners, vals, c));
    }
  }
  return segments;
}

/**
 * The part of a polygon where a function is at most c (or, with `above`, more than c), from the function's values at
 * the polygon's corners, which it interpolates linearly along each edge (Sutherland–Hodgman).
 */
export function clipPolygon(points: Pt[], vals: number[], c: number, above = false): { points: Pt[]; vals: number[] } {
  const inside = (v: number) => (above ? v > c : v <= c);
  const out: Pt[] = [], outVals: number[] = [];
  for (let e = 0; e < points.length; e++) {
    const p = points[e], q = points[(e + 1) % points.length];
    const a = vals[e], b = vals[(e + 1) % points.length];
    if (inside(a)) { out.push(p); outVals.push(a); }
    // (A kept corner on the level c is already the crossing.)
    if (inside(a) !== inside(b) && !(inside(a) && a === c) && !(inside(b) && b === c)) {
      const t = (c - a) / (b - a);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      outVals.push(c);
    }
  }
  return { points: out, vals: outVals };
}

/** The parts of a Scene's orthographic view that `pickState` needs: the projection's center, scale, and angles. */
export interface OrthoView { cx: number; cy: number; pxPerUnit: number; yaw: number; pitch: number; center: Vec3 }

/**
 * The state x under the canvas point (sx, sy) of a 3D view of the graph z = height(x) over the box, which `height`
 * leaves out (returning null) where the graph isn't drawn: the first point of the graph along the line of sight, or
 * else the point of the floor z = 0 behind the canvas point, or null if that is outside the box.
 */
export function pickState(view: OrthoView, sx: number, sy: number, height: (x: Pt) => number | null, box: [[number, number], [number, number]], reach: number): Pt | null {
  const { cx, cy, pxPerUnit, yaw, pitch, center } = view;
  const x1 = (sx - cx) / pxPerUnit, up = (cy - sy) / pxPerUnit;
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cyw = Math.cos(yaw), syw = Math.sin(yaw);
  // The world point at depth d along the line of sight (larger d is farther away).
  const at = (d: number): Vec3 => {
    const y1 = cp * d + sp * up;
    return [center[0] + cyw * x1 + syw * y1, center[1] - syw * x1 + cyw * y1, center[2] + cp * up - sp * d];
  };
  const inBox = (p: Vec3) => p[0] >= box[0][0] && p[0] <= box[0][1] && p[1] >= box[1][0] && p[1] <= box[1][1];
  // How far the point at depth d is below the graph (positive) or the floor, or null where neither is there.
  const below = (d: number, floor: boolean): number | null => {
    const p = at(d);
    if (!inBox(p)) return null;
    if (floor) return -p[2];
    const z = height([p[0], p[1]]);
    return z === null ? null : z - p[2];
  };
  const steps = 400;
  for (const floor of [false, true]) {
    let prev = -reach;
    for (let k = 1; k <= steps; k++) {
      const d = -reach + (2 * reach * k) / steps;
      const b = below(d, floor);
      if (b !== null && b >= 0) {
        // Narrow down where the line of sight crosses, between the last two depths.
        let lo = prev, hi = d;
        for (let n = 0; n < 30; n++) {
          const mid = (lo + hi) / 2, bm = below(mid, floor);
          if (bm !== null && bm >= 0) hi = mid; else lo = mid;
        }
        const p = at(hi);
        return [p[0], p[1]];
      }
      prev = d;
    }
  }
  return null;
}

const INK = "#2f3542";
const LEVEL = "rgba(90, 110, 140, 0.45)";
// The sublevel set, its level curve, and the graph of V(x(t)) share a color, since they all show the value of V.
const VALUE = OKABE_ITO.blue;
const SHADE: [number, number, number, number] = [86, 180, 233, 64];
const STATE = OKABE_ITO.vermillion;
// The graph of V, in the sublevel set and outside it, before shading.
const SURFACE_IN: Vec3 = [86, 180, 233];
const SURFACE_OUT: Vec3 = [205, 212, 224];
const SURFACE_ALPHA = 0.8;
// The direction the light comes from (toward the light), for shading the graph.
const LIGHT: Vec3 = (() => { const l: Vec3 = [-0.5, -0.4, 1]; const n = Math.hypot(...l); return l.map(c => c / n) as Vec3; })();

// Simulated seconds per second, the length of a run, and the pause (in simulated seconds) before the next run.
const SPEED = 2.5;
const DURATION = 24;
const HOLD = 4;
const STEP = 0.02;
// Cells of the graph of V along each axis, and the lowest view angle (radians above the floor), so that the floor
// stays in view.
const CELLS = 36;
const MIN_PITCH = 0.2;

export const lyapunov: Widget = env => {
  let name = String(env.params.system ?? "damped-spring");
  if (!SYSTEMS[name]) name = "damped-spring";
  let start: Pt = (env.params.start as Pt | undefined) ?? SYSTEMS[name].start;
  let run: Pt[] = [], values: number[] = [], vdotRange: [number, number] = [-1, 0];
  const compute = () => {
    const sys = SYSTEMS[name];
    run = integrate(sys.f, start, DURATION, STEP);
    values = run.map(sys.V);
    vdotRange = [Math.min(...run.map(sys.Vdot)), 0];
  };
  compute();

  let time = 0;
  // While paused, a new solution is shown whole.
  const restart = () => { time = animation.paused() ? DURATION : 0; };
  addSelect(env, "System: ", Object.entries(SYSTEMS).map(([k, s]): [string, string] => [k, s.name]), name, v => {
    name = v;
    start = SYSTEMS[name].start;
    compute();
    restart();
  });
  const animation = addAnimation(env, dt => {
    time += dt * SPEED;
    if (time > DURATION + HOLD) time = 0;
  });
  restart();

  // The view, which dragging turns. A click (or tap) that doesn't drag starts a new solution at the state under it.
  const view = { yaw: -0.55, pitch: 0.72 };
  const rotator = new Rotator(view, () => env.redraw());
  let viewRect: Rect | null = null;
  let pick: ((sx: number, sy: number) => Pt | null) | null = null;
  let press: { x: number; y: number; moved: boolean } | null = null;
  const local = (e: PointerEvent): [number, number] => {
    const box = env.canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const inView = ([x, y]: [number, number]) => {
    const r = viewRect;
    return !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  };
  // Vertical swipes scroll the page; sideways ones turn the view.
  env.canvas.style.touchAction = "pan-y";
  env.canvas.addEventListener("pointerdown", e => {
    const p = local(e);
    if (!inView(p)) return;
    press = { x: p[0], y: p[1], moved: false };
    env.canvas.setPointerCapture(e.pointerId);
    rotator.start(e.clientX, e.clientY);
  });
  env.canvas.addEventListener("pointermove", e => {
    const p = local(e);
    if (press) {
      if (Math.hypot(p[0] - press.x, p[1] - press.y) > 4) press.moved = true;
      if (press.moved) rotator.move(e.clientX, e.clientY);
    }
    env.canvas.style.cursor = press?.moved ? "grabbing" : inView(p) ? "grab" : "";
  });
  const release = (e: PointerEvent) => {
    if (!press) return;
    const moved = press.moved;
    press = null;
    rotator.end(e.type === "pointerup" && moved);
    if (moved || e.type !== "pointerup") return;
    const x = pick?.(...local(e));
    if (!x) return;
    start = x;
    compute();
    restart();
    env.redraw();
  };
  env.canvas.addEventListener("pointerup", release);
  env.canvas.addEventListener("pointercancel", release);

  // The floor's sublevel set is shaded pixel by pixel, from values of V on a grid, kept until the system changes.
  let shade: { key: string; values: Float32Array; image: ImageData; canvas: HTMLCanvasElement } | null = null;
  const drawFloorShade = (s: Scene, sys: LyapunovSystem, c: number) => {
    const w = 160, h = Math.round((w * (sys.y[1] - sys.y[0])) / (sys.x[1] - sys.x[0]));
    if (shade?.key !== name) {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const vals = new Float32Array(w * h);
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          vals[j * w + i] = sys.V([sys.x[0] + ((i + 0.5) * (sys.x[1] - sys.x[0])) / w, sys.y[0] + ((j + 0.5) * (sys.y[1] - sys.y[0])) / h]);
        }
      }
      shade = { key: name, values: vals, image: canvas.getContext("2d")!.createImageData(w, h), canvas };
    }
    const { values: vals, image, canvas } = shade;
    for (let i = 0; i < vals.length; i++) {
      image.data.set(SHADE, 4 * i);
      if (vals[i] > c) image.data[4 * i + 3] = 0;
    }
    canvas.getContext("2d")!.putImageData(image, 0, 0);
    // The floor is flat, so the view maps it onto the canvas by an affine map: row j of the image is at x₂ = y₀ + …
    const [ox, oy] = s.project([sys.x[0], sys.y[0], 0]);
    const [ax, ay] = s.project([sys.x[1], sys.y[0], 0]);
    const [bx, by] = s.project([sys.x[0], sys.y[1], 0]);
    const ctx = s.ctx;
    ctx.save();
    ctx.transform((ax - ox) / w, (ay - oy) / w, (bx - ox) / h, (by - oy) / h, ox, oy);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  };

  // Grids of V: a fine one for the level curves on the floor, and a coarse one for the graph of V.
  let grids: { key: string; fine: Grid; coarse: Grid } | null = null;
  const gridsFor = (sys: LyapunovSystem) => {
    if (grids?.key !== name) {
      grids = { key: name, fine: sampleGrid(sys.V, sys.x, sys.y, 90, 90), coarse: sampleGrid(sys.V, sys.x, sys.y, CELLS, CELLS) };
    }
    return grids;
  };
  // The cell of the coarse grid that each piece of the solution (from run[i] to run[i + 1]) is over, kept until the
  // solution changes, so each piece is drawn just after the graph of V under it.
  let pieces: { run: Pt[]; byCell: Map<number, number[]> } | null = null;
  const piecesByCell = (sys: LyapunovSystem) => {
    if (pieces?.run !== run) {
      const byCell = new Map<number, number[]>();
      for (let i = 0; i + 1 < run.length; i++) {
        const cell = cellIndex(sys, (run[i][0] + run[i + 1][0]) / 2, (run[i][1] + run[i + 1][1]) / 2);
        if (cell === null) continue;
        if (!byCell.has(cell)) byCell.set(cell, []);
        byCell.get(cell)!.push(i);
      }
      pieces = { run, byCell };
    }
    return pieces.byCell;
  };

  const strokeSegments = (s: Scene, segments: [Vec3, Vec3][], color: string, width: number, dash: number[] = []) => {
    const ctx = s.ctx;
    ctx.beginPath();
    for (const [a, b] of segments) {
      ctx.moveTo(...(s.project(a).slice(0, 2) as [number, number]));
      ctx.lineTo(...(s.project(b).slice(0, 2) as [number, number]));
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const onFloor = (segments: [Pt, Pt][]): [Vec3, Vec3][] => segments.map(([a, b]) => [[a[0], a[1], 0], [b[0], b[1], 0]]);

  return () => {
    const s = env.scene;
    const sys = SYSTEMS[name];
    view.pitch = Math.max(MIN_PITCH, view.pitch);
    const k = Math.min(run.length - 1, Math.max(0, Math.round(Math.min(time, DURATION) / STEP)));
    const x = run[k], v = values[k], V0 = values[0];
    // The graph of V is drawn up to the highest level curve, or the start's level if it is higher, with heights
    // scaled so that the highest level curve is a little over half as high as the box is wide.
    const top = Math.max(...sys.levels);
    const cap = Math.max(top, V0 * 1.02);
    const half = Math.max(sys.x[1] - sys.x[0], sys.y[1] - sys.y[0]) / 2;
    const zScale = (0.55 * half) / top;
    const Z = (value: number) => value * zScale;
    // The box from the floor to the tip of the V axis, its center, and how far its points are from the center.
    const tall = Z(cap) * 1.12;
    const center: Vec3 = [(sys.x[0] + sys.x[1]) / 2, (sys.y[0] + sys.y[1]) / 2, tall / 2];
    const halfDiagonal = Math.hypot(sys.x[1] - sys.x[0], sys.y[1] - sys.y[0]) / 2;
    const reach = Math.hypot(halfDiagonal, tall / 2);
    s.begin(env.canvas, { dim: 3, yaw: view.yaw, pitch: view.pitch, perspective: false, center, extent: reach });
    const ctx = s.ctx;
    showCalc(env, [
      sys.fTex,
      `V(x) = ${sys.vTex} = ${texColor(VALUE, steadyFixedTex(v, 0, V0))}`,
      `\\dot{V}(x) = ${sys.vdotTex} = ${steadyFixedTex(sys.Vdot(x), vdotRange[0], vdotRange[1])}`,
    ], "top-right");

    // The view and the graph side by side, or, on a narrow screen, the graph above the view; the box of calculations
    // is above the graph.
    const margin = 4, gap = s.px(14);
    const calcH = env.calc.hidden ? 0 : env.calc.offsetHeight + 6;
    const wide = s.width >= 560;
    const graphH = s.px(15) * 9;
    const height = wide ? Math.max(s.width * 0.58, calcH + graphH) : calcH + graphH + gap + s.width * 0.85;
    if (fitHeight(env, s.width, height, s.height)) { s.finish(); return; }
    let graphRect: Rect;
    if (wide) {
      // The view takes the left half, but leaves the box of calculations (over the graph) uncovered.
      const calcW = env.calc.hidden ? 0 : env.calc.offsetWidth + 10;
      const w = Math.min((s.width - 3 * margin) / 2, s.width - calcW - 2 * margin);
      viewRect = { x: margin, y: margin, w, h: s.height - 2 * margin };
      graphRect = { x: 2 * margin + w + gap, y: margin + calcH, w: s.width - 3 * margin - w - gap, h: s.height - 2 * margin - calcH };
    } else {
      graphRect = { x: margin, y: margin + calcH, w: s.width - 2 * margin, h: graphH };
      const below = graphRect.y + graphH + gap;
      viewRect = { x: margin, y: below, w: s.width - 2 * margin, h: s.height - below - margin };
    }
    // The 3D view fills its rectangle. Every point of the box stays in it as the view turns about the vertical, and
    // the box fills it from top to bottom at the current angle above the floor.
    const r = viewRect;
    s.cx = r.x + r.w / 2;
    s.cy = r.y + r.h / 2;
    const upDown = Math.sin(view.pitch) * halfDiagonal + (Math.cos(view.pitch) * tall) / 2;
    s.pxPerUnit = Math.min(r.w / (2 * halfDiagonal), r.h / (2 * upDown)) / 1.06;
    const height3 = (p: Pt) => { const value = sys.V(p); return value <= cap ? Z(value) : null; };
    pick = (sx, sy) => pickState(s, sx, sy, height3, [sys.x, sys.y], reach);

    ctx.save();
    ctx.beginPath();
    ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();

    // The floor: the plane of states, with its edge, the axes, the sublevel set, the level curves, and the solution.
    const { fine, coarse } = gridsFor(sys);
    const corners: Vec3[] = [[sys.x[0], sys.y[0], 0], [sys.x[1], sys.y[0], 0], [sys.x[1], sys.y[1], 0], [sys.x[0], sys.y[1], 0]];
    s.polygon(corners, "rgba(120, 140, 170, 0.07)", "rgba(90, 110, 140, 0.35)");
    drawFloorShade(s, sys, v);
    for (const c of sys.levels) strokeSegments(s, onFloor(levelSegments(fine, c)), LEVEL, 1);
    strokeSegments(s, onFloor(levelSegments(fine, V0)), INK, 1.25, [5, 4]);
    strokeSegments(s, onFloor(levelSegments(fine, v)), VALUE, 2.25);
    s.path(run.slice(0, k + 1).map(([a, b]): Vec3 => [a, b, 0]), INK, 1.5, [], false);
    s.line([sys.x[0], 0, 0], [sys.x[1], 0, 0], "rgba(47, 53, 66, 0.55)", 1);
    s.line([0, sys.y[0], 0], [0, sys.y[1], 0], "rgba(47, 53, 66, 0.55)", 1);
    // The velocity f(x) at x(t): the direction in which the solution moves, inward across the level curves.
    const fx = sys.f(x);
    const speed = Math.hypot(...fx);
    if (speed > 1e-3) {
      const len = Math.min(speed, 0.12 * (sys.x[1] - sys.x[0])) / speed;
      const [px0, py0] = s.project([x[0], x[1], 0]), [px1, py1] = s.project([x[0] + fx[0] * len, x[1] + fx[1] * len, 0]);
      if (Math.hypot(px1 - px0, py1 - py0) > 3) arrow(ctx, px0, py0, px1, py1, STATE, s.px(9));
    }
    s.dot([0, 0, 0], 3.5, INK);
    s.dot([x[0], x[1], 0], 5, STATE);
    // The vertical line from x(t) up to the point (x(t), V(x(t))) of the graph of V.
    s.line([x[0], x[1], 0], [x[0], x[1], Z(v)], STATE, 1.25, [3, 3]);

    // The V axis, up from the equilibrium, behind the graph of V.
    s.arrow([0, 0, 0], [0, 0, tall], "rgba(47, 53, 66, 0.8)", 1.25, { text: "V", tex: "V" });

    // The graph of V, cell by cell from the back to the front, each cell followed by the level curves and the piece of
    // the lifted solution on it, so that nearer parts of the graph cover farther ones.
    const order: { cell: number; depth: number }[] = [];
    for (let j = 0; j < CELLS; j++) {
      for (let i = 0; i < CELLS; i++) {
        const { corners: cs, vals } = gridCell(coarse, i, j);
        if (Math.min(...vals) > cap) continue;
        const mid: Vec3 = [(cs[0][0] + cs[2][0]) / 2, (cs[0][1] + cs[2][1]) / 2, Z(vals.reduce((a, b) => a + b, 0) / 4)];
        order.push({ cell: j * CELLS + i, depth: s.project(mid)[2] });
      }
    }
    order.sort((a, b) => a.depth - b.depth);
    const byCell = piecesByCell(sys);
    const ballCell = cellIndex(sys, x[0], x[1]);
    const lift = (p: Pt, value = sys.V(p)): Vec3 => [p[0], p[1], Z(value)];
    for (const { cell } of order) {
      const i = cell % CELLS, j = Math.floor(cell / CELLS);
      const { corners: cs, vals } = gridCell(coarse, i, j);
      // Lit by the slope of the cell: brighter where the graph faces the light.
      const dzdx = Z((vals[1] + vals[2] - vals[0] - vals[3]) / 2) / (cs[1][0] - cs[0][0]);
      const dzdy = Z((vals[2] + vals[3] - vals[0] - vals[1]) / 2) / (cs[3][1] - cs[0][1]);
      const nn = Math.hypot(dzdx, dzdy, 1);
      const lit = 0.72 + 0.28 * Math.max(0, (-dzdx * LIGHT[0] - dzdy * LIGHT[1] + LIGHT[2]) / nn);
      const fill = (rgb: Vec3) => `rgba(${rgb.map(c => Math.round(c * lit)).join(", ")}, ${SURFACE_ALPHA})`;
      const inside = clipPolygon(cs, vals, v);
      const outside = clipPolygon(cs, vals, v, true);
      const shown = clipPolygon(outside.points, outside.vals, cap);
      for (const [part, rgb] of [[inside, SURFACE_IN], [shown, SURFACE_OUT]] as const) {
        if (part.points.length < 3) continue;
        // A hairline of the same color closes the gaps between neighboring cells.
        s.polygon(part.points.map((p, n) => lift(p, part.vals[n])), fill(rgb));
        ctx.strokeStyle = fill(rgb);
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      const levelsHere: [Vec3, Vec3][] = [];
      for (const c of sys.levels) {
        if (c <= cap) for (const [a, b] of cellSegments(cs, vals, c)) levelsHere.push([lift(a, c), lift(b, c)]);
      }
      strokeSegments(s, levelsHere, "rgba(90, 110, 140, 0.5)", 0.9);
      strokeSegments(s, cellSegments(cs, vals, v).map(([a, b]): [Vec3, Vec3] => [lift(a, v), lift(b, v)]), VALUE, 2.25);
      const here = (byCell.get(cell) ?? []).filter(n => n < k);
      if (here.length) strokeSegments(s, here.map((n): [Vec3, Vec3] => [lift(run[n], values[n]), lift(run[n + 1], values[n + 1])]), INK, 1.75);
      if (cell === ballCell) s.dot(lift(x, v), 5.5, STATE);
    }
    // A state off the drawn grid (such as one outside the box) still shows its point.
    if (ballCell === null) s.dot(lift(x, v), 5.5, STATE);

    // The axes' names.
    const font = `${s.px(16)}px serif`;
    const nameAt = (p: Vec3, label: { text: string; tex: string }) => {
      const [px, py] = s.project(p);
      s.labelAway(label, anchorsAround(px, py), INK, font, 4);
    };
    nameAt([sys.x[1], 0, 0], { text: "x₁", tex: "x_1" });
    nameAt([0, sys.y[1], 0], { text: "x₂", tex: "x_2" });
    const [lx, ly] = s.project([x[0], x[1], 0]);
    s.labelAway({ text: "x(t)", tex: "x(t)" }, pointAnchors(lx, ly), STATE, font, pointGap(s, 5));
    ctx.restore();

    // The graph of V(x(t)).
    // The graph starts a little left of t = 0, so that the steep start of V(x(t)) stays clear of the tick labels.
    const graph = new Plot2D(s, graphRect, [-0.08 * DURATION, DURATION], [0, Math.max(V0, 0.05) * 1.1]);
    graph.axes({ names: [{ text: "t", tex: "t" }, { text: "V(x(t))", tex: "V(x(t))" }] });
    graph.clipped(() => graph.path(values.slice(0, k + 1).map((value, i): Pt => [i * STEP, value]), VALUE, 2.25, [], true));
    graph.dot(k * STEP, v, 5.5, STATE);
    s.finish();
    showReadout(env, "");
  };
};

/** The cell of the graph's grid (j · CELLS + i) over the state (x₁, x₂), or null outside the box. */
function cellIndex(sys: LyapunovSystem, x1: number, x2: number): number | null {
  const i = Math.floor(((x1 - sys.x[0]) / (sys.x[1] - sys.x[0])) * CELLS);
  const j = Math.floor(((x2 - sys.y[0]) / (sys.y[1] - sys.y[0])) * CELLS);
  return i < 0 || j < 0 || i >= CELLS || j >= CELLS ? null : j * CELLS + i;
}

/** An arrow from (x0, y0) to (x1, y1) on the canvas, with a head of length `head`. */
export function arrow(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, color: string, head: number): void {
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const ux = (x1 - x0) / len, uy = (y1 - y0) / len;
  const h = Math.min(head, len * 0.6);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1 - ux * h * 0.6, y1 - uy * h * 0.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - ux * h - uy * h * 0.45, y1 - uy * h + ux * h * 0.45);
  ctx.lineTo(x1 - ux * h + uy * h * 0.45, y1 - uy * h - ux * h * 0.45);
  ctx.closePath();
  ctx.fill();
}
