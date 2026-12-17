// ╭───────────────────────────────────────────────────────────────╮
// │   A walk through a wind, step by step: a differential 1-form   │
// ╰───────────────────────────────────────────────────────────────╯
// The plane with short gray arrows for a wind W(x, y) = ½ (−y, x) that turns counterclockwise around the origin, and a
// curved walk from A through C to B, which the reader drags (they snap to a grid). The walk is cut into steps of equal
// length, each an arrow in blue if the wind helps it (the wind's component along the step is positive) or in orange if
// the wind slows it.
//
// The walk is curved on purpose: for a wind that only turns around a center, every step of a straight walk gets the
// same help (½ (x v₂ − y v₁) doesn't change along a line), so all of its steps would be one color. A curved walk can
// turn with the wind and then against it.
//
// The 1-form is ω = −½ y dx + ½ x dy: the help that the wind gives a step v from the point (x, y) is
// ω_(x, y)(v) = −½ y v₁ + ½ x v₂. Adding these over the steps gives how much the wind helps the whole walk.
//
//   - With `words` (the elementary level), 8 steps, no axes, and no numbers.
//   - Otherwise (the high-school level), a slider sets the number n of steps, and a box gives ω and the sum of its
//     values over the steps (no worked calculation, which made the box too busy).
//
// Params:
//   a, b:   the walk's ends at the start (default [−2.5, 1.5] and [2.5, 1.5]).
//   c:      the point halfway along the walk, at the start (default [−2, −0.5]); the walk is the parabola through A, C, B.
//   steps:  the number of steps at the start (default 6).
//   words:  true for the elementary version (default false).

import { OKABE_ITO } from "../common/scene3d";
import { Pt } from "./geometry";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { drawArrow, dragPoints } from "./plane_arrows";
import { Widget, addSlider, fixed, mathLabel, showCalc, showInstruction, showKey, texHTML } from "./widget";

const HELP = OKABE_ITO.blue, SLOW = OKABE_ITO.vermillion, INK = "#2f3542", WIND = "rgba(95, 99, 104, 0.4)";

/** The coefficients of ω = a dx + b dy at (x, y): a = −y/2, b = x/2. */
export const windCoefficients = ([x, y]: Pt): Pt => [-y / 2, x / 2];

/** ω_p(v) = a(p) v₁ + b(p) v₂. */
export const omega = (p: Pt, v: Pt) => {
  const [a, b] = windCoefficients(p);
  return a * v[0] + b * v[1];
};

/** The point at t (0 ≤ t ≤ 1) of the parabola from A (t = 0) through C (t = ½) to B (t = 1). */
export function walkPoint(A: Pt, C: Pt, B: Pt, t: number): Pt {
  // The control point Q of the quadratic Bézier curve that passes through C at t = ½.
  const Q = [0, 1].map(i => 2 * C[i] - (A[i] + B[i]) / 2);
  return [0, 1].map(i => (1 - t) ** 2 * A[i] + 2 * t * (1 - t) * Q[i] + t * t * B[i]) as Pt;
}

/**
 * The walk from A through C to B cut into n steps: each step's start point and vector (to the next point), and ω of the
 * step there. Without C, the walk is the straight segment from A to B. C is the end of a step (for n ≥ 2), so that the
 * steps pass through it: the two halves of the walk, A to C and C to B, get numbers of steps in proportion to their
 * lengths, and each half is cut into steps of equal length along the curve.
 */
export function walkSteps(A: Pt, B: Pt, n: number, C: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]): { p: Pt; v: Pt; value: number }[] {
  // The curve at fine steps of t, with the length along it, to find points at equal lengths.
  const FINE = 600;
  const fine = Array.from({ length: FINE + 1 }, (_, k) => walkPoint(A, C, B, k / FINE));
  const along = [0];
  for (let k = 1; k <= FINE; k++) along.push(along[k - 1] + Math.hypot(fine[k][0] - fine[k - 1][0], fine[k][1] - fine[k - 1][1]));
  const half = FINE / 2, total = along[FINE];
  // The point at length s along the curve.
  const at = (s: number): Pt => {
    let j = 0;
    while (j < FINE - 1 && along[j + 1] < s) j++;
    const f = (s - along[j]) / (along[j + 1] - along[j] || 1);
    return [fine[j][0] + f * (fine[j + 1][0] - fine[j][0]), fine[j][1] + f * (fine[j + 1][1] - fine[j][1])];
  };
  const n1 = n < 2 ? n : Math.min(n - 1, Math.max(1, Math.round((n * along[half]) / (total || 1))));
  const points: Pt[] = [A];
  for (let k = 1; k < n1; k++) points.push(at((k / n1) * along[half]));
  if (n >= 2) points.push(C);
  for (let k = 1; k < n - n1; k++) points.push(at(along[half] + (k / (n - n1)) * (total - along[half])));
  points.push(B);
  return points.slice(0, n).map((p, k) => {
    const v: Pt = [points[k + 1][0] - p[0], points[k + 1][1] - p[1]];
    return { p, v, value: omega(p, v) };
  });
}

/** The compass side ("n", "ne", …, "nw") nearest to the direction (dx, dy), with y up, for a point's label. */
export function compassSide(dx: number, dy: number): string {
  const names = ["e", "ne", "n", "nw", "w", "sw", "s", "se"];
  const k = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
  return names[(k + 8) % 8];
}

/**
 * The sides for the labels of A, C, and B, off the walk: A's behind its first step, B's beyond its last step, and C's
 * on the outside of the bend (away from the middle of the segment AB), or across the walk if it doesn't bend.
 */
export function walkLabelSides(A: Pt, C: Pt, B: Pt): { a: string; c: string; b: string } {
  const steps = walkSteps(A, B, 8, C), first = steps[0].v, last = steps[7].v;
  const out: Pt = [C[0] - (A[0] + B[0]) / 2, C[1] - (A[1] + B[1]) / 2];
  const bend: Pt = Math.hypot(...out) > 1e-9 ? out : [-(B[1] - A[1]), B[0] - A[0]];
  return { a: compassSide(-first[0], -first[1]), c: compassSide(...bend), b: compassSide(...last) };
}

/** The lines of TeX for the high-school version: ω, and the sum of ω over the steps. */
export function walkLines(steps: { p: Pt; v: Pt; value: number }[]): string[] {
  const total = steps.reduce((s, st) => s + st.value, 0);
  return [
    "\\omega = -\\tfrac{1}{2} y \\, \\dx + \\tfrac{1}{2} x \\, \\dy",
    `\\textstyle\\sum_{k = 1}^{${steps.length}} \\omega_{\\vect{p}_k}(\\vect{v}_k) = ${fixed(total, 2).replace("−", "-")}`,
  ];
}

export const oneFormWalk: Widget = env => {
  const params = env.params;
  const words = params.words === true;
  const pts: Record<string, [number, number]> = {
    a: ((params.a as number[] | undefined) ?? [-2.5, 1.5]).map(Number) as [number, number],
    c: ((params.c as number[] | undefined) ?? [-2, -0.5]).map(Number) as [number, number],
    b: ((params.b as number[] | undefined) ?? [2.5, 1.5]).map(Number) as [number, number],
  };
  let n = Number(params.steps ?? 6);
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-3, 3], [-3, 3]);
  dragPoints(env, () => plot, pts, 0.5);
  if (!words) {
    const input = addSlider(env, "", { min: 1, max: 20, step: 1, value: n }, value => { n = value; label(); });
    const span = input.previousElementSibling as HTMLElement;
    let shown = "";
    const label = () => {
      const text = `n = ${n}`;
      if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
    };
    label();
  }

  return () => {
    const s = env.scene;
    const steps = walkSteps(pts.a, pts.b, words ? 8 : n, pts.c);
    showCalc(env, words ? [] : walkLines(steps));
    showInstruction(env, `Drag ${texHTML(env, "A")}, ${texHTML(env, "B")}, or ${texHTML(env, "C")}`, "bottom-left");
    showKey(env, [
      { symbol: "➜", color: HELP, label: words ? "Step helped by the wind" : `${texHTML(env, "\\omega_{\\vect{p}}(\\vect{v}) > 0")}` },
      { symbol: "➜", color: SLOW, label: words ? "Step slowed by the wind" : `${texHTML(env, "\\omega_{\\vect{p}}(\\vect{v}) < 0")}` },
    ], words ? "top-left" : "bottom-right");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges([-3, 3], [-3, 3], rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    if (!words) plot.axes({ xStep: 1, yStep: 1 });

    // The wind: short arrows of one length, pointing along W = (a, b).
    const ctx = s.ctx, len = s.px(16), head = s.px(3);
    plot.clipped(() => {
      ctx.strokeStyle = WIND;
      ctx.fillStyle = WIND;
      ctx.lineWidth = 1.3;
      for (let x = Math.ceil(ex[0] * 2) / 2; x <= ex[1]; x += 0.5) {
        for (let y = Math.ceil(ey[0] * 2) / 2; y <= ey[1]; y += 0.5) {
          const [u, w] = windCoefficients([x, y]), m = Math.hypot(u, w);
          if (m < 1e-9) continue;
          const [px, py] = plot.px(x, y), ux = u / m, uy = -w / m;
          const tx = px + (ux * len) / 2, ty = py + (uy * len) / 2;
          ctx.beginPath();
          ctx.moveTo(px - (ux * len) / 2, py - (uy * len) / 2);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(tx - ux * head * 1.4 - uy * head, ty - uy * head * 1.4 + ux * head);
          ctx.lineTo(tx - ux * head * 1.4 + uy * head, ty - uy * head * 1.4 - ux * head);
          ctx.closePath();
          ctx.fill();
        }
      }
    });

    // The steps, each colored by whether the wind helps or slows it (gray where it does neither).
    steps.forEach(st => {
      const color = Math.abs(st.value) < 1e-9 ? INK : st.value > 0 ? HELP : SLOW;
      drawArrow(plot, st.p, [st.p[0] + st.v[0], st.p[1] + st.v[1]], color, 2.75);
    });
    // C is the point halfway along the walk, which bends the walk.
    const sides = walkLabelSides(pts.a, pts.c, pts.b);
    for (const [name, p, side] of [["A", pts.a, sides.a], ["C", pts.c, sides.c], ["B", pts.b, sides.b]] as const) {
      plot.dot(p[0], p[1], 5, INK);
      plot.pointLabel({ text: name, tex: name }, p[0], p[1], INK, 5, side);
    }
    s.finish();
  };
};
