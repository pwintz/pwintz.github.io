// ╭───────────────────────────────────────────────────────────────╮
// │   A storage function: energy supplied, stored, and dissipated   │
// ╰───────────────────────────────────────────────────────────────╯
// A block of mass 1 on a spring with stiffness 1 and a damper with coefficient c, pushed by a force u (the input),
// with position q and velocity y (the output):
//
//   q̇ = y,   ẏ = −q − c y + u.
//
// The storage function V(x) = ½ q² + ½ y² is the energy stored in the spring and in the motion of the block, and
// V̇ = u y − c y² ≤ u y: the stored energy grows at most as fast as the power u y that the force supplies. Below the
// block, a plot over time stacks the stored energy V(x(t)) and the energy dissipated by the damper, and a line shows
// the initial energy plus the energy supplied; the line runs along the top of the stack (the dissipation equality).
// The calculations of V, V̇, and u y are in a box over the canvas, and the key to the plot in another.
//
// The animation repeats; a button pauses it. A menu chooses the input (see INPUTS), and a slider sets c.
//
// Params:
//   input:   "oscillating" (default), "push", or "none", the input shown first.
//   damping: the damping coefficient c (default 0.4).

import { OKABE_ITO, Scene } from "../common/scene3d";
import { addAnimation, fitHeight, rungeKutta } from "./animation";
import { arrow } from "./lyapunov";
import { AXIS_COLOR, Plot2D, Rect } from "./plot2d";
import { Widget, addSelect, addSlider, showCalc, showKey, steadyFixedTex, texColor, texHTML, showReadout } from "./widget";

export interface StorageInput {
  /** The menu's text, the force as a function of time, its TeX, and the state (q, y) at t = 0. */
  name: string;
  u: (t: number) => number;
  uTex: string;
  start: [number, number];
}

export const INPUTS: Record<string, StorageInput> = {
  oscillating: {
    name: "Pushing back and forth",
    u: t => 0.5 * Math.sin(0.8 * t),
    uTex: "u(t) = \\tfrac{1}{2} \\sin(0.8 \\, t)",
    start: [0, 0],
  },
  push: {
    name: "One push",
    u: t => (t < 2 ? 1 : 0),
    uTex: "u(t) = 1 \\; (t < 2), \\quad u(t) = 0 \\; (t \\geq 2)",
    start: [0, 0],
  },
  none: {
    name: "No input, released from a stretch",
    u: () => 0,
    uTex: "u(t) = 0",
    start: [1.5, 0],
  },
};

/** A simulated run: at each time t, the position q, the velocity y, the force u, and the energies. */
export interface StorageRun {
  t: number[];
  q: number[];
  y: number[];
  u: number[];
  /** The stored energy V(x(t)), the energy supplied ∫₀ᵗ u y dτ, and the energy dissipated ∫₀ᵗ c y² dτ. */
  stored: number[];
  supplied: number[];
  dissipated: number[];
}

/** Simulates the block with the damping c and the given input, with n steps of length h. */
export function simulateStorage(input: StorageInput, c: number, h: number, n: number): StorageRun {
  const states = rungeKutta((t, [q, y]) => {
    const u = input.u(t);
    return [y, -q - c * y + u, u * y, c * y * y];
  }, [...input.start, 0, 0], h, n);
  const t = states.map((_, i) => i * h);
  return {
    t,
    q: states.map(x => x[0]),
    y: states.map(x => x[1]),
    u: t.map(input.u),
    stored: states.map(([q, y]) => 0.5 * (q * q + y * y)),
    supplied: states.map(x => x[2]),
    dissipated: states.map(x => x[3]),
  };
}

const INK = "#2f3542";
const STORED = OKABE_ITO.blue;
const STORED_FILL = "rgba(0, 114, 178, 0.3)";
const DISSIPATED = OKABE_ITO.orange;
const DISSIPATED_FILL = "rgba(230, 159, 0, 0.35)";
const SUPPLY = OKABE_ITO.vermillion;
const OUTPUT = OKABE_ITO.bluishGreen;

const SPEED = 2.5;
const DURATION = 30;
const HOLD = 4;
const STEP = 0.02;

export const storageFunction: Widget = env => {
  let name = String(env.params.input ?? "oscillating");
  if (!INPUTS[name]) name = "oscillating";
  let damping = Number(env.params.damping ?? 0.4);
  let run = simulateStorage(INPUTS[name], damping, STEP, Math.round(DURATION / STEP));
  const compute = () => { run = simulateStorage(INPUTS[name], damping, STEP, Math.round(DURATION / STEP)); };

  let time = 0;
  const restart = () => { time = animation.paused() ? DURATION : 0; };
  addSelect(env, "Input: ", Object.entries(INPUTS).map(([k, i]): [string, string] => [k, i.name]), name, v => {
    name = v;
    compute();
    restart();
  });
  addSlider(env, "Damping <i>c</i>", { min: 0.1, max: 1, step: 0.05, value: damping }, v => {
    damping = v;
    compute();
    restart();
  });
  const animation = addAnimation(env, dt => {
    time += dt * SPEED;
    if (time > DURATION + HOLD) time = 0;
  });
  restart();

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const k = Math.min(run.t.length - 1, Math.max(0, Math.round(Math.min(time, DURATION) / STEP)));
    const V = run.stored, y = run.y[k], u = run.u[k];
    const vdot = u * y - damping * y * y, power = u * y;
    // The ranges of the numbers over the run, so that they keep a steady width.
    const powers = run.u.map((ui, i) => ui * run.y[i]);
    const vdots = powers.map((p, i) => p - damping * run.y[i] * run.y[i]);
    const range = (xs: number[]): [number, number] => [Math.min(...xs), Math.max(...xs)];
    showCalc(env, [
      INPUTS[name].uTex,
      `V = \\tfrac{1}{2} q^2 + \\tfrac{1}{2} y^2 = ${texColor(STORED, steadyFixedTex(V[k], ...range(V)))}`,
      `\\dot{V} = u y - c y^2 = ${steadyFixedTex(vdot, ...range(vdots))} \\leq u y`,
      `u y = ${texColor(SUPPLY, steadyFixedTex(power, ...range(powers)))}`,
    ], "top-right");
    showKey(env, [
      { symbol: "■", color: STORED, label: `energy stored, ${texHTML(env, "V(x(t))")}` },
      { symbol: "■", color: DISSIPATED, label: "energy dissipated by the damper" },
      { line: "solid", color: SUPPLY, label: `initial energy plus energy supplied, ${texHTML(env, "V(x(0)) + \\int_0^t u y \\diff{\\tau}")}` },
    ], "bottom-left");

    // From the top: the box of calculations, the block, the plot, and the key.
    const margin = 4, gap = s.px(10);
    const calcH = env.calc.hidden ? 0 : env.calc.offsetHeight + 6;
    const keyH = env.key.hidden ? 0 : env.key.offsetHeight + 6;
    const pictureH = s.px(15) * 7.5, plotH = Math.max(s.px(15) * 10, s.width * 0.3);
    if (fitHeight(env, s.width, calcH + pictureH + gap + plotH + keyH + 2 * margin, s.height)) { s.finish(); return; }
    const picture: Rect = { x: margin, y: margin + calcH, w: s.width - 2 * margin, h: pictureH };
    const plotRect: Rect = { x: margin, y: picture.y + pictureH + gap, w: s.width - 2 * margin, h: s.height - picture.y - pictureH - gap - keyH - margin };

    drawBlock(s, picture, run.q[k], u, y, Math.max(...run.q.map(Math.abs)));

    // The energies so far, stacked, with the initial energy plus the energy supplied along the top.
    const top = Math.max(...V.map((v, i) => v + run.dissipated[i]), ...V) * 1.08 || 1;
    const plot = new Plot2D(s, plotRect, [0, DURATION], [0, top]);
    plot.axes();
    const [ex, ey] = plot.px(DURATION, 0);
    s.labelAway({ text: "t", tex: "t" }, [[ex, ey, -0.7, -0.7]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    const past = run.t.slice(0, k + 1);
    plot.clipped(() => {
      plot.polygon([[0, 0], ...past.map((t, i): [number, number] => [t, V[i]]), [past[k], 0]], STORED_FILL);
      plot.polygon([
        ...past.map((t, i): [number, number] => [t, V[i] + run.dissipated[i]]),
        ...past.map((t, i): [number, number] => [t, V[i]]).reverse(),
      ], DISSIPATED_FILL);
      plot.path(past.map((t, i): [number, number] => [t, V[i]]), STORED, 1.5);
      plot.path(past.map((t, i): [number, number] => [t, V[0] + run.supplied[i]]), SUPPLY, 2.5);
    });
    plot.dot(past[k], V[k], 4.5, STORED);
    plot.dot(past[k], V[0] + run.supplied[k], 4.5, SUPPLY);
    s.finish();
    showReadout(env, "");
  };
};

/**
 * The block on its spring and damper, attached to a wall on the left, at the position q, with arrows for the force u
 * and the velocity y. The drawing is scaled so that the block stays in `r` for positions up to `reach` either way.
 */
function drawBlock(s: Scene, r: Rect, q: number, u: number, y: number, reach: number): void {
  const ctx = s.ctx;
  // In units of the position q: the damper's cylinder runs from 0.15 to `cylinderEnd`, long enough for the piston
  // to move 2 · reach, and the block's left side rests at `rest`, clear of the cylinder even at q = −reach.
  const W = Math.max(reach, 0.5);
  const cylinderEnd = 0.15 + 2 * W + 0.3;
  const rest = cylinderEnd + 0.25 + W;
  const blockW = 0.8;
  // Room on the right for the arrows of u and y, which reach about 1.2 units past the middle of the block.
  const unit = (r.w - 10) / (rest + W + blockW + 1.3);
  const X = (units: number) => r.x + 8 + units * unit;
  const floor = r.y + r.h - 3;
  const blockH = Math.min(r.h * 0.5, blockW * unit);
  const top = floor - blockH;
  const left = X(rest + q), right = left + blockW * unit;
  const springY = top + blockH * 0.3, damperY = top + blockH * 0.72, half = Math.max(3, blockH * 0.12);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // The wall and the floor, with hatching behind them.
  const wall = X(0);
  ctx.beginPath();
  ctx.moveTo(wall, top - 6);
  ctx.lineTo(wall, floor);
  ctx.lineTo(r.x + r.w, floor);
  for (let yy = top - 2; yy < floor; yy += 7) { ctx.moveTo(wall, yy); ctx.lineTo(wall - 5, yy + 5); }
  for (let xx = wall + 4; xx < r.x + r.w; xx += 9) { ctx.moveTo(xx, floor); ctx.lineTo(xx - 5, floor + 5); }
  ctx.stroke();
  // The spring: a zigzag from the wall to the block.
  const coils = 12, lead = 6, amp = Math.min(7, blockH * 0.16);
  ctx.beginPath();
  ctx.moveTo(wall, springY);
  ctx.lineTo(wall + lead, springY);
  for (let i = 1; i < coils; i++) ctx.lineTo(wall + lead + ((left - wall - 2 * lead) * i) / coils, springY + (i % 2 ? -amp : amp));
  ctx.lineTo(left - lead, springY);
  ctx.lineTo(left, springY);
  ctx.stroke();
  // The damper: a cylinder on the wall, and a piston on a rod from the block.
  const c0 = X(0.15), c1 = X(cylinderEnd), piston = X(0.3 + W + q);
  ctx.beginPath();
  ctx.moveTo(wall, damperY);
  ctx.lineTo(c0, damperY);
  ctx.moveTo(c1, damperY - half);
  ctx.lineTo(c0, damperY - half);
  ctx.lineTo(c0, damperY + half);
  ctx.lineTo(c1, damperY + half);
  ctx.moveTo(piston, damperY - half + 2);
  ctx.lineTo(piston, damperY + half - 2);
  ctx.moveTo(piston, damperY);
  ctx.lineTo(left, damperY);
  ctx.stroke();
  // The block.
  ctx.fillStyle = "rgba(120, 140, 170, 0.35)";
  ctx.fillRect(left, top, right - left, blockH);
  ctx.strokeRect(left, top, right - left, blockH);
  // The force u and the velocity y, from the middle of the block.
  const mid = (left + right) / 2;
  const font = `${s.px(15)}px serif`;
  if (Math.abs(u) * unit > 4) {
    arrow(ctx, mid, top - s.px(10), mid + u * unit, top - s.px(10), SUPPLY, s.px(8));
    s.labelAway({ text: "u", tex: "u" }, [[mid + u * unit, top - s.px(10), Math.sign(u), 0]], SUPPLY, font, 4);
  }
  if (Math.abs(y) * unit * 0.8 > 4) {
    arrow(ctx, mid, top - s.px(34), mid + y * unit * 0.8, top - s.px(34), OUTPUT, s.px(8));
    s.labelAway({ text: "y", tex: "y" }, [[mid + y * unit * 0.8, top - s.px(34), Math.sign(y), 0]], OUTPUT, font, 4);
  }
}
