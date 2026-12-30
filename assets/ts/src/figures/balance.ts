// ╭───────────────────────────────────────────────────────────────╮
// │        A weighted average as the point where a beam balances    │
// ╰───────────────────────────────────────────────────────────────╯
// Stacks of equal blocks stand on a beam marked with the numbers from 0 to 8, on a triangular support. Each stack stands at
// a value, and its number of blocks is the value's weight. The beam balances where the support is at the weighted average.
// The reader drags a stack left and right (its value), or its top up and down (its weight), and the support slides to
// the new weighted average. The reader can also drag the support away from there, which tips the beam; let go, it
// springs back. A box below works out the weighted average.
//
// Params (all optional):
//   values:   the values at the start, different whole numbers from 0 to 8, at most three (default [4, 2]).
//   weights:  their weights, whole numbers from 1 to 5 (default [3, 1]).

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
import { fitHeight } from "./animation";
import { INK, clamp } from "./kit";
import { AXIS_COLOR } from "./plot2d";
import { Widget, fixed, showCalc, texColor, texNumber } from "./widget";

export interface Stack { value: number; weight: number }

export const MAX_VALUE = 8, MAX_WEIGHT = 5;
const COLORS = [OKABE_ITO.blue, OKABE_ITO.vermillion, OKABE_ITO.bluishGreen];
const SUPPORT = INK;

/** The weighted average of the stacks' values. */
export const balancePoint = (stacks: Stack[]): number =>
  stacks.reduce((sum, s) => sum + s.weight * s.value, 0) / stacks.reduce((sum, s) => sum + s.weight, 0);

/** The value nearest to `to` where stack i can stand: a whole number on the beam that no other stack has. */
export function freeValue(stacks: Stack[], i: number, to: number): number {
  const free = Array.from({ length: MAX_VALUE + 1 }, (_, v) => v).filter(v => stacks.every((s, k) => k === i || s.value !== v));
  return free.reduce((best, v) => (Math.abs(v - to) < Math.abs(best - to) ? v : best));
}

/** How far the beam tips, from −1 (all the way to the left) to 1 (to the right), on a support at p. */
export const tip = (stacks: Stack[], p: number): number => Math.tanh(1.3 * (balancePoint(stacks) - p));

/** A number with only the decimals that it needs, up to two. */
const short = (v: number) => fixed(v).replace(/\.?0+$/, "");

/** The weighted average, worked out. */
export function balanceTex(stacks: Stack[]): string {
  const m = balancePoint(stacks), color = (i: number, tex: string | number) => texColor(COLORS[i], String(tex));
  const top = stacks.reduce((sum, s) => sum + s.weight * s.value, 0), bottom = stacks.reduce((sum, s) => sum + s.weight, 0);
  const products = stacks.map((s, i) => color(i, `${s.weight} \\times ${s.value}`)).join(" + "), weights = stacks.map((s, i) => color(i, s.weight)).join(" + ");
  const exact = Math.abs(m * 100 - Math.round(m * 100)) < 1e-9;
  return `\\displaystyle \\frac{${products}}{${weights}} = \\frac{${top}}{${bottom}} ${exact ? "=" : "\\approx"} ${texNumber(short(m))}`;
}

type Target = { kind: "value" | "weight"; i: number } | { kind: "support" };

export const balance: Widget = env => {
  const list = (v: unknown, fallback: number[]) => (Array.isArray(v) ? v.map(Number) : fallback);
  const values = list(env.params.values, [4, 2]), weights = list(env.params.weights, [3, 1]);
  const stacks: Stack[] = values.slice(0, COLORS.length).map((value, i) => ({ value, weight: weights[i] ?? 1 }));
  // Where the support is now, which slides to the weighted average unless the reader holds it.
  let support = balancePoint(stacks), held = false, last = 0;
  /** The layout of the last frame: a value's x, and a width of 1 on the beam, in pixels. */
  let at: { x(v: number): number; unit: number; beamTop: number; beamBottom: number; ground: number; block: number } | null = null;

  const move = (target: Target, px: number, py: number) => {
    if (!at) return;
    const v = (px - at.x(0)) / at.unit;
    if (target.kind === "support") {
      support = clamp(Math.round(v * 10) / 10, 0, MAX_VALUE);
      if (Math.abs(support - balancePoint(stacks)) < 0.06) support = balancePoint(stacks);
    } else if (target.kind === "value") stacks[target.i].value = freeValue(stacks, target.i, v);
    else stacks[target.i].weight = clamp(Math.round((at.beamTop - py) / at.block), 1, MAX_WEIGHT);
    env.redraw();
  };
  enableDrag<Target>(env.canvas, {
    pick: (px, py) => {
      if (!at) return null;
      const { x, unit, beamTop, beamBottom, ground, block } = at;
      if (py > beamBottom && py < ground + 12) return Math.abs(px - x(support)) < 26 ? { kind: "support" } : null;
      const i = stacks.findIndex(s => Math.abs(px - x(s.value)) < unit / 2);
      if (i < 0) return null;
      const top = beamTop - stacks[i].weight * block;
      if (py < top - 16 || py > beamBottom) return null;
      return { kind: py < top + Math.min(10, block / 2) ? "weight" : "value", i };
    },
    start: target => { held = target.kind === "support"; env.redraw(); },
    move,
    end: () => { held = false; last = 0; env.redraw(); },
  });

  return () => {
    const m = balancePoint(stacks);
    showCalc(env, [balanceTex(stacks)], "bottom-left");

    // The support slides to the weighted average.
    const now = performance.now(), still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!held && support !== m) {
      support = still ? m : m + (support - m) * Math.exp(-7 * (last ? Math.min(0.05, (now - last) / 1000) : 0));
      if (Math.abs(support - m) < 0.004) support = m;
      last = now;
      if (support !== m) env.redraw(); else last = 0;
    }

    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const text = s.px(15), small = s.px(12), margin = 8, unit = (s.width - 2 * margin) / (MAX_VALUE + 1), block = clamp(unit * 0.55, 18, 30);
    const thick = text * 1.7, rise = text * 3.4, beamTop = text * 2.6 + MAX_WEIGHT * block, beamBottom = beamTop + thick, ground = beamBottom + rise;
    if (fitHeight(env, s.width, ground + text * 2.2 + (env.calc.hidden ? 0 : env.calc.offsetHeight + 14), s.height)) { env.redraw(); return; }
    const x = (v: number) => margin + (v + 0.5) * unit;
    at = { x, unit, beamTop, beamBottom, ground, block };
    const ctx = s.ctx, bold = s.font(`bold ${text}px system-ui, sans-serif`), plain = s.font(`${text}px system-ui, sans-serif`), hint = `${small}px system-ui, sans-serif`;
    ctx.textBaseline = "middle";

    // The ground, and the support.
    ctx.strokeStyle = AXIS_COLOR; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(margin, ground); ctx.lineTo(s.width - margin, ground); ctx.stroke();
    const px = x(support), wide = rise * 0.55;
    ctx.fillStyle = SUPPORT;
    ctx.beginPath(); ctx.moveTo(px, beamBottom); ctx.lineTo(px - wide, ground); ctx.lineTo(px + wide, ground); ctx.closePath(); ctx.fill();

    // The beam and the stacks turn about the top of the support, at most until an end of the beam reaches the ground.
    const lean = tip(stacks, support), arm = lean > 0 ? s.width - margin - px : px - margin;
    ctx.save();
    ctx.translate(px, beamBottom);
    ctx.rotate(lean * Math.asin(Math.min(0.3, (rise * 0.95) / Math.max(arm, 1))));
    ctx.translate(-px, -beamBottom);
    ctx.fillStyle = "#e9edf2"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(margin, beamTop, s.width - 2 * margin, thick, 4); ctx.fill(); ctx.stroke();
    ctx.textAlign = "center";
    for (let v = 0; v <= MAX_VALUE; v++) {
      const i = stacks.findIndex(q => q.value === v);
      ctx.font = i < 0 ? plain : bold; ctx.fillStyle = i < 0 ? INK : COLORS[i];
      ctx.fillText(String(v), x(v), beamTop + thick * 0.54);
    }
    stacks.forEach(({ value, weight }, i) => {
      const width = Math.min(unit * 0.8, 56), left = x(value) - width / 2, top = beamTop - weight * block;
      ctx.fillStyle = COLORS[i]; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
      for (let k = 0; k < weight; k++) { ctx.beginPath(); ctx.roundRect(left, top + k * block, width, block, 4); ctx.fill(); ctx.stroke(); }
      // The handle at the top.
      ctx.beginPath(); ctx.arc(x(value), top, 7, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.font = bold; ctx.fillStyle = COLORS[i];
      ctx.fillText(`weight ${weight}`, clamp(x(value), text * 2.6, s.width - text * 2.6), top - 9 - text * 0.7);
    });
    ctx.restore();

    // How to drag each thing, beside the stack that has the most room, and beside the support.
    if (!held && support === m) {
      const right = stacks.reduce((a, b) => (b.value > a.value ? b : a)), leftmost = stacks.reduce((a, b) => (b.value < a.value ? b : a));
      // The width of a hint, with the gap before it.
      const room = small * 4.2, gap = Math.min(unit * 0.4, 28) + 7;
      const side = x(right.value) + gap + room < s.width ? 1 : -1, stack = side > 0 ? right : leftmost, hx = x(stack.value) + side * gap;
      const top = beamTop - stack.weight * block, align = side > 0 ? "left" : "right";
      s.haloText("↕ Drag", hx, top + 2, AXIS_COLOR, hint, align);
      s.haloText("↔ Drag", hx, beamTop - block * 0.4, AXIS_COLOR, hint, align);
      const way = px + wide + 8 + room < s.width ? 1 : -1;
      s.haloText("↔ Drag", px + way * (wide + 8), ground - small * 0.9, AXIS_COLOR, hint, way > 0 ? "left" : "right");
    }
    const balanced = !held || support === m;
    s.haloText(balanced ? `Balances at ${short(m)}` : `At ${short(support)}, tips ${lean > 0 ? "right" : "left"}`,
      clamp(px, text * 5.5, s.width - text * 5.5), ground + text * 1.15, balanced ? INK : DARK_RED, `bold ${text}px system-ui, sans-serif`);
    ctx.textBaseline = "alphabetic"; ctx.textAlign = "start";
    s.finish();
  };
};
