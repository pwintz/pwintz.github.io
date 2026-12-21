// ╭───────────────────────────────────────────────────────────────╮
// │   Gradient descent on the graph of f(x, y) = x² + 4y²           │
// ╰───────────────────────────────────────────────────────────────╯
// A 3D view of the graph of f(x, y) = x² + 4y² over the plane (the floor), with the points x₀, x₁, x₂, … of gradient
// descent, x_{k+1} = x_k − α ∇f(x_k), joined in order on the floor and lifted to the graph of f. An animation takes one
// step at a time; the set where f ≤ f(x_k) is shaded on the floor and on the graph, and it shrinks while f(x_k)
// decreases. Beside the view (or above it, on a narrow screen), a plot of f(x_k) against k. The reader drags x₀ (on the
// floor or on the graph) or clicks to start there, sets the step size α with a slider, and turns the view by dragging
// elsewhere. The verdict says whether the points converge to the minimizer (0, 0): they do exactly when α < 1/4, since
// a larger step overshoots the valley along the steep direction y by more each time.
//
// Params (all optional):
//   start:  [x, y], the point x₀ (default [2, 1]).
//   alpha:  the step size α (default 0.2; the slider goes from 0.02 to 0.3).

import { OKABE_ITO, Rotator, Scene, Vec3 } from "../common/scene3d";
import { addAnimation, fitHeight } from "./animation";
import { Pt } from "./geometry";
import { addMathSlider, clamp, showVerdict } from "./kit";
import { Grid, cellSegments, clipPolygon, gridCell, levelSegments, pickState, sampleGrid } from "./lyapunov";
import { Plot2D, Rect } from "./plot2d";
import { Widget, anchorsAround, fixed, pointAnchors, pointGap, showCalc, steadyFixedTex, texColor } from "./widget";

export const f = ([x, y]: Pt) => x * x + 4 * y * y;
export const grad = ([x, y]: Pt): Pt => [2 * x, 8 * y];

/** The points x₀, x₁, …, x_n of gradient descent with the step size α. */
export function descent(x0: Pt, alpha: number, n: number): Pt[] {
  const out: Pt[] = [x0];
  for (let k = 0; k < n; k++) {
    const p = out[k], g = grad(p);
    out.push([p[0] - alpha * g[0], p[1] - alpha * g[1]]);
  }
  return out;
}

/**
 * What the points do: each step multiplies x by 1 − 2α and y by 1 − 8α, so they converge to (0, 0) when both factors
 * that matter (those of the coordinates that aren't 0) are less than 1 in size, diverge when one is more than 1, and
 * otherwise bounce back and forth for ever.
 */
export function behavior(x0: Pt, alpha: number): "converges" | "diverges" | "bounces" {
  const factors = [[x0[0], Math.abs(1 - 2 * alpha)], [x0[1], Math.abs(1 - 8 * alpha)]].filter(([c]) => c !== 0).map(([, r]) => r);
  const worst = Math.max(0, ...factors);
  return Math.abs(worst - 1) < 1e-9 ? "bounces" : worst < 1 ? "converges" : "diverges";
}

/** The verdict for `behavior`, with α. */
export function behaviorText(kind: ReturnType<typeof behavior>, alpha: number): string {
  const a = `With α = ${fixed(alpha)}`;
  if (kind === "converges") return `${a}, <i>f</i>(<b>x</b><sub><i>k</i></sub>) decreases at each step, and the points converge to the minimizer (0, 0).`;
  if (kind === "diverges") return `${a}, each step overshoots the valley by more than the last, so the points diverge and <i>f</i>(<b>x</b><sub><i>k</i></sub>) grows without bound.`;
  return `${a}, each step overshoots the valley by as much as the last, so the points bounce back and forth and don't converge.`;
}

const BOX: [[number, number], [number, number]] = [[-2.4, 2.4], [-1.4, 1.4]];
const LEVELS = [0.5, 1, 2, 4, 6, 8];
const STEPS = 15, STEP_TIME = 0.7, HOLD = 2.2, CELLS = 36, MIN_PITCH = 0.2;
const INK = "#2f3542", LEVEL = "rgba(90, 110, 140, 0.45)";
const VALUE = OKABE_ITO.blue, POINT = OKABE_ITO.vermillion;
const SHADE: [number, number, number, number] = [86, 180, 233, 64];
const SURFACE_IN: Vec3 = [86, 180, 233], SURFACE_OUT: Vec3 = [205, 212, 224], SURFACE_ALPHA = 0.8;
const LIGHT: Vec3 = (() => { const l: Vec3 = [-0.5, -0.4, 1]; const n = Math.hypot(...l); return l.map(c => c / n) as Vec3; })();
const inBox = ([x, y]: Pt) => x >= BOX[0][0] && x <= BOX[0][1] && y >= BOX[1][0] && y <= BOX[1][1];
const cellOf = ([x, y]: Pt): number | null => {
  const i = Math.floor(((x - BOX[0][0]) / (BOX[0][1] - BOX[0][0])) * CELLS), j = Math.floor(((y - BOX[1][0]) / (BOX[1][1] - BOX[1][0])) * CELLS);
  return i < 0 || j < 0 || i >= CELLS || j >= CELLS ? null : j * CELLS + i;
};

export const gradientDescent: Widget = env => {
  const given = env.params.start;
  let start: Pt = Array.isArray(given) ? [Number(given[0]), Number(given[1])] : [2, 1];
  let alpha = Number(env.params.alpha ?? 0.2), dragged = false;
  let points = descent(start, alpha, STEPS);
  const compute = () => { points = descent(start, alpha, STEPS); };
  // The f(x₀) that sets the top of the plot of f(x_k) and how high the graph of f is drawn: it only grows while the
  // reader drags x₀, so that the plot and the view stay put, and it fits f(x₀) again when the drag ends. Larger values
  // of a diverging run go off the top of the plot.
  let fitV0 = f(start);
  const fitTop = () => { fitV0 = f(start); };
  // The animation's time, in steps: step k shows x₀ to x_k.
  let time = 0;
  const restart = () => { time = animation.paused() ? STEPS : 0; };
  addMathSlider(env, v => `\\alpha = ${fixed(v)}`, { min: 0.02, max: 0.3, step: 0.01, value: alpha }, v => { alpha = v; compute(); restart(); dragged = true; });
  const animation = addAnimation(env, dt => {
    time += dt / STEP_TIME;
    if (time > STEPS + HOLD / STEP_TIME) time = 0;
  });
  restart();

  // Dragging x₀ moves it; dragging elsewhere turns the view; a click elsewhere starts at the point under it.
  const view = { yaw: -0.6, pitch: 0.7 };
  const rotator = new Rotator(view, () => env.redraw());
  let viewRect: Rect | null = null;
  let pick: ((sx: number, sy: number) => Pt | null) | null = null;
  let startSpots: [number, number][] = [];
  let press: { x: number; y: number; moved: boolean; start: boolean } | null = null;
  const local = (e: PointerEvent): [number, number] => {
    const box = env.canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const inView = ([x, y]: [number, number]) => {
    const r = viewRect;
    return !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  };
  const nearStart = ([x, y]: [number, number]) => startSpots.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 14);
  const moveStart = (p: [number, number]) => {
    const x = pick?.(...p);
    if (!x) return;
    start = [clamp(Math.round(x[0] * 20) / 20, BOX[0][0], BOX[0][1]), clamp(Math.round(x[1] * 20) / 20, BOX[1][0], BOX[1][1])];
    compute();
    if (press?.start) fitV0 = Math.max(fitV0, f(start));
    else fitTop();
    restart();
    dragged = true;
    env.redraw();
  };
  // Vertical swipes scroll the page; sideways ones turn the view.
  env.canvas.style.touchAction = "pan-y";
  env.canvas.addEventListener("pointerdown", e => {
    const p = local(e);
    if (!inView(p)) return;
    press = { x: p[0], y: p[1], moved: false, start: nearStart(p) };
    env.canvas.setPointerCapture(e.pointerId);
    if (!press.start) rotator.start(e.clientX, e.clientY);
  });
  env.canvas.addEventListener("pointermove", e => {
    const p = local(e);
    if (press) {
      if (Math.hypot(p[0] - press.x, p[1] - press.y) > 4) press.moved = true;
      if (press.moved) {
        if (press.start) moveStart(p);
        else rotator.move(e.clientX, e.clientY);
      }
    }
    env.canvas.style.cursor = press?.moved ? "grabbing" : inView(p) ? "grab" : "";
  });
  const release = (e: PointerEvent) => {
    if (!press) return;
    const { moved, start: held } = press;
    press = null;
    if (held && moved) {
      fitTop();
      env.redraw();
    }
    if (!held) rotator.end(e.type === "pointerup" && moved);
    if (moved || e.type !== "pointerup") return;
    moveStart(local(e));
  };
  env.canvas.addEventListener("pointerup", release);
  env.canvas.addEventListener("pointercancel", release);

  // The sublevel set on the floor, shaded pixel by pixel from values of f on a grid.
  const shadeW = 160, shadeH = Math.round((shadeW * (BOX[1][1] - BOX[1][0])) / (BOX[0][1] - BOX[0][0]));
  const shadeVals = new Float32Array(shadeW * shadeH);
  for (let j = 0; j < shadeH; j++) {
    for (let i = 0; i < shadeW; i++) {
      shadeVals[j * shadeW + i] = f([BOX[0][0] + ((i + 0.5) * (BOX[0][1] - BOX[0][0])) / shadeW, BOX[1][0] + ((j + 0.5) * (BOX[1][1] - BOX[1][0])) / shadeH]);
    }
  }
  const shadeCanvas = document.createElement("canvas");
  shadeCanvas.width = shadeW;
  shadeCanvas.height = shadeH;
  const shadeImage = shadeCanvas.getContext("2d")!.createImageData(shadeW, shadeH);
  const drawFloorShade = (s: Scene, c: number) => {
    for (let i = 0; i < shadeVals.length; i++) {
      shadeImage.data.set(SHADE, 4 * i);
      if (shadeVals[i] > c) shadeImage.data[4 * i + 3] = 0;
    }
    shadeCanvas.getContext("2d")!.putImageData(shadeImage, 0, 0);
    const [ox, oy] = s.project([BOX[0][0], BOX[1][0], 0]), [ax, ay] = s.project([BOX[0][1], BOX[1][0], 0]), [bx, by] = s.project([BOX[0][0], BOX[1][1], 0]);
    const ctx = s.ctx;
    ctx.save();
    ctx.transform((ax - ox) / shadeW, (ay - oy) / shadeW, (bx - ox) / shadeH, (by - oy) / shadeH, ox, oy);
    ctx.drawImage(shadeCanvas, 0, 0);
    ctx.restore();
  };
  const fine: Grid = sampleGrid(f, BOX[0], BOX[1], 90, 90), coarse: Grid = sampleGrid(f, BOX[0], BOX[1], CELLS, CELLS);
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
    view.pitch = Math.max(MIN_PITCH, view.pitch);
    const k = Math.min(STEPS, Math.floor(time)), xk = points[k], vk = f(xk), v0 = f(start);
    const kind = behavior(start, alpha), largest = Math.max(...points.map(f));
    showVerdict(env, kind === "converges", behaviorText(kind, alpha), dragged ? "" : "Drag <b>x</b><sub>0</sub>, or change α.");
    showCalc(env, [
      "f(x, y) = x^2 + 4 y^2",
      `\\vect{x}_{k + 1} = \\vect{x}_k - \\alpha \\nabla f(\\vect{x}_k)`,
      `f(${texColor(POINT, `\\vect{x}_{${k}}`)}) = ${texColor(VALUE, steadyFixedTex(vk, 0, Math.max(99.99, largest)))}`,
    ], "top-right");

    // The graph of f up to the highest level curve (or f(x₀), if that is higher), with heights scaled so that the highest
    // level curve is a little over half as high as the box is wide.
    const top = Math.max(...LEVELS), cap = Math.max(top, fitV0 * 1.02);
    const half = Math.max(BOX[0][1] - BOX[0][0], BOX[1][1] - BOX[1][0]) / 2;
    const zScale = (0.55 * half) / top, Z = (value: number) => value * zScale;
    const tall = Z(cap) * 1.12;
    const center: Vec3 = [(BOX[0][0] + BOX[0][1]) / 2, (BOX[1][0] + BOX[1][1]) / 2, tall / 2];
    const halfDiagonal = Math.hypot(BOX[0][1] - BOX[0][0], BOX[1][1] - BOX[1][0]) / 2;
    const reach = Math.hypot(halfDiagonal, tall / 2);
    s.begin(env.canvas, { dim: 3, yaw: view.yaw, pitch: view.pitch, perspective: false, center, extent: reach });
    const ctx = s.ctx;

    // The view and the plot side by side, or, on a narrow screen, the plot above the view; the box of calculations is
    // above the plot.
    const margin = 4, gap = s.px(14);
    const calcH = env.calc.hidden ? 0 : env.calc.offsetHeight + 6;
    const wide = s.width >= 560, graphH = s.px(15) * 9;
    const height = wide ? Math.max(s.width * 0.58, calcH + graphH) : calcH + graphH + gap + s.width * 0.8;
    if (fitHeight(env, s.width, height, s.height)) { s.finish(); return; }
    let graphRect: Rect;
    if (wide) {
      const calcW = env.calc.hidden ? 0 : env.calc.offsetWidth + 10;
      const w = Math.min((s.width - 3 * margin) / 2, s.width - calcW - 2 * margin);
      viewRect = { x: margin, y: margin, w, h: s.height - 2 * margin };
      graphRect = { x: 2 * margin + w + gap, y: margin + calcH, w: s.width - 3 * margin - w - gap, h: s.height - 2 * margin - calcH };
    } else {
      graphRect = { x: margin, y: margin + calcH, w: s.width - 2 * margin, h: graphH };
      const below = graphRect.y + graphH + gap;
      viewRect = { x: margin, y: below, w: s.width - 2 * margin, h: s.height - below - margin };
    }
    const r = viewRect;
    s.cx = r.x + r.w / 2;
    s.cy = r.y + r.h / 2;
    const upDown = Math.sin(view.pitch) * halfDiagonal + (Math.cos(view.pitch) * tall) / 2;
    s.pxPerUnit = Math.min(r.w / (2 * halfDiagonal), r.h / (2 * upDown)) / 1.06;
    const height3 = (p: Pt) => { const value = f(p); return value <= cap ? Z(value) : null; };
    pick = (sx, sy) => pickState(s, sx, sy, height3, BOX, reach);
    const lift = (p: Pt, value = f(p)): Vec3 => [p[0], p[1], Z(value)];

    ctx.save();
    ctx.beginPath();
    ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();
    // The floor: its edge, the axes, the sublevel set, the level curves, and the points so far, joined in order.
    const corners: Vec3[] = [[BOX[0][0], BOX[1][0], 0], [BOX[0][1], BOX[1][0], 0], [BOX[0][1], BOX[1][1], 0], [BOX[0][0], BOX[1][1], 0]];
    s.polygon(corners, "rgba(120, 140, 170, 0.07)", "rgba(90, 110, 140, 0.35)");
    drawFloorShade(s, vk);
    for (const c of LEVELS) strokeSegments(s, onFloor(levelSegments(fine, c)), LEVEL, 1);
    strokeSegments(s, onFloor(levelSegments(fine, vk)), VALUE, 2.25);
    s.line([BOX[0][0], 0, 0], [BOX[0][1], 0, 0], "rgba(47, 53, 66, 0.55)", 1);
    s.line([0, BOX[1][0], 0], [0, BOX[1][1], 0], "rgba(47, 53, 66, 0.55)", 1);
    const shown = points.slice(0, k + 1);
    // The path stops where it leaves the box (when it diverges).
    const out = shown.findIndex(p => !inBox(p)), kept = out < 0 ? shown : shown.slice(0, out);
    s.path(kept.map(([a, b]): Vec3 => [a, b, 0]), INK, 1.5, [], false);
    for (const p of kept) s.dot([p[0], p[1], 0], 2.5, INK);
    if (inBox(xk)) {
      s.dot([xk[0], xk[1], 0], 5, POINT);
      s.line([xk[0], xk[1], 0], lift(xk, vk), POINT, 1.25, [3, 3]);
    }
    s.dot([start[0], start[1], 0], 6, VALUE);
    s.arrow([0, 0, 0], [0, 0, tall], "rgba(47, 53, 66, 0.8)", 1.25, { text: "f", tex: "f" });

    // The graph of f, cell by cell from the back to the front, each cell followed by the level curves and the lifted
    // points on it, so that nearer parts of the graph cover farther ones.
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
    const liftedIn = new Map<number, number[]>();
    kept.forEach((p, n) => {
      const c = cellOf(p);
      if (c !== null && f(p) <= cap) liftedIn.set(c, [...(liftedIn.get(c) ?? []), n]);
    });
    for (const { cell } of order) {
      const i = cell % CELLS, j = Math.floor(cell / CELLS);
      const { corners: cs, vals } = gridCell(coarse, i, j);
      const dzdx = Z((vals[1] + vals[2] - vals[0] - vals[3]) / 2) / (cs[1][0] - cs[0][0]);
      const dzdy = Z((vals[2] + vals[3] - vals[0] - vals[1]) / 2) / (cs[3][1] - cs[0][1]);
      const nn = Math.hypot(dzdx, dzdy, 1);
      const lit = 0.72 + 0.28 * Math.max(0, (-dzdx * LIGHT[0] - dzdy * LIGHT[1] + LIGHT[2]) / nn);
      const fill = (rgb: Vec3) => `rgba(${rgb.map(c => Math.round(c * lit)).join(", ")}, ${SURFACE_ALPHA})`;
      const inside = clipPolygon(cs, vals, vk), outside = clipPolygon(cs, vals, vk, true), visible = clipPolygon(outside.points, outside.vals, cap);
      for (const [part, rgb] of [[inside, SURFACE_IN], [visible, SURFACE_OUT]] as const) {
        if (part.points.length < 3) continue;
        s.polygon(part.points.map((p, n) => lift(p, part.vals[n])), fill(rgb));
        ctx.strokeStyle = fill(rgb);
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      const levelsHere: [Vec3, Vec3][] = [];
      for (const c of LEVELS) if (c <= cap) for (const [a, b] of cellSegments(cs, vals, c)) levelsHere.push([lift(a, c), lift(b, c)]);
      strokeSegments(s, levelsHere, "rgba(90, 110, 140, 0.5)", 0.9);
      strokeSegments(s, cellSegments(cs, vals, vk).map(([a, b]): [Vec3, Vec3] => [lift(a, vk), lift(b, vk)]), VALUE, 2.25);
      // x₀ on the graph is blue, like x₀ on the floor, since either can be dragged.
      for (const n of liftedIn.get(cell) ?? []) s.dot(lift(kept[n]), n === k ? 5.5 : n === 0 ? 4.5 : 3, n === k ? POINT : n === 0 ? VALUE : INK);
    }

    // The handles of x₀ (on the floor and on the graph), and the names.
    startSpots = [s.project([start[0], start[1], 0]), ...(v0 <= cap ? [s.project(lift(start))] : [])].map(([a, b]): [number, number] => [a, b]);
    const font = `${s.px(16)}px serif`;
    const nameAt = (p: Vec3, label: { text: string; tex: string }) => {
      const [px, py] = s.project(p);
      s.labelAway(label, anchorsAround(px, py), INK, font, 4);
    };
    nameAt([BOX[0][1], 0, 0], { text: "x", tex: "x" });
    nameAt([0, BOX[1][1], 0], { text: "y", tex: "y" });
    const [sx0, sy0] = s.project([start[0], start[1], 0]);
    s.labelAway({ text: "x₀", tex: "\\vect{x}_0" }, pointAnchors(sx0, sy0), VALUE, font, pointGap(s, 6));
    if (k > 0 && inBox(xk)) {
      const [lx, ly] = s.project([xk[0], xk[1], 0]);
      s.labelAway({ text: `x${k}`, tex: `\\vect{x}_{${k}}` }, pointAnchors(lx, ly), POINT, font, pointGap(s, 5));
    }
    ctx.restore();

    // f(x_k) against k.
    const graph = new Plot2D(s, graphRect, [-0.6, STEPS + 0.6], [0, Math.max(fitV0, 0.05) * 1.3]);
    graph.axes({ names: [{ text: "k", tex: "k" }, { text: "f(x_k)", tex: "f(\\vect{x}_k)" }], xStep: 5 });
    const values = shown.map(p => f(p));
    graph.clipped(() => {
      graph.path(values.map((v, n): Pt => [n, v]), VALUE, 2, [], true);
      values.forEach((v, n) => graph.dot(n, v, n === k ? 5.5 : 3.5, n === k ? POINT : VALUE));
    });
    s.finish();
  };
};
