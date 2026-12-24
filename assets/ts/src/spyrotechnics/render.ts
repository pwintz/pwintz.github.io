// ╭───────────────────────────────────────────────────────────────╮
// │                 Steps of the drawing, without a canvas         │
// ╰───────────────────────────────────────────────────────────────╯
// The parts of drawing a curve that don't need a canvas, so they can be tested: the variables the
// style formulas see at each step, the ribbon between two steps, and how many steps a curve takes.

import type { Formula } from "./formula";
import type { Motion } from "./model";

/**
 * The most steps drawn for one frame in Animate mode, so that a long curve still animates (each
 * step costs about a microsecond or two to draw).
 */
export const ANIMATE_STEP_CAP = 20000;
/**
 * About how far the tracer moves per step at its fastest, in pixels. Steps of 3 pixels are
 * straight to the eye: a 3-pixel chord of a curve whose radius is 10 pixels is a tenth of a pixel
 * from the curve.
 */
const PIXELS_PER_STEP = 3;

/**
 * The number of steps for one period: enough that the tracer moves about `pixelsPerStep` pixels
 * per step at its fastest (3, for a smooth ribbon), but at least 200 and at most `cap`.
 */
export function stepsPerCurve(maxSpeed: number, period: number, pxPerUnit: number, cap: number, pixelsPerStep = PIXELS_PER_STEP): number {
  const steps = Math.ceil((maxSpeed * period * pxPerUnit) / pixelsPerStep);
  if (!Number.isFinite(steps) || steps < 200) return 200;
  return Math.min(steps, cap);
}

/** What the style formulas' variables are divided by, so they run from about 0 to 1. */
export interface Scales {
  maxSpeed: number;
  maxAcceleration: number;
  maxRadius: number;
  period: number;
}

const TURN = 2 * Math.PI;

/**
 * Writes the style formulas' variables (by their canonical names) for the tracer's motion `m` at
 * time `t` into `out`, normalized as in the app's MainPresenter: speeds, accelerations, and
 * distances as fractions of their maxima, and angles in turns.
 */
export function fillInstantValues(m: Motion, scales: Scales, t: number, frame: number, out: Record<string, number>): void {
  const speed = Math.hypot(m.vx, m.vy) / scales.maxSpeed;
  const acceleration = Math.hypot(m.ax, m.ay) / scales.maxAcceleration;
  out.speed = speed;
  out.direction = Math.atan2(m.vy, m.vx) / TURN;
  out.acceleration = acceleration;
  out.accelerationDirection = Math.atan2(m.ay, m.ax) / TURN;
  out.radius = Math.hypot(m.x, m.y) / scales.maxRadius;
  out.polarAngle = Math.atan2(m.y, m.x) / TURN;
  out.curvature = acceleration / speed;
  out.time = (t % scales.period) / scales.period;
  out.frame = frame;
  out.random = Math.random();
}

/**
 * The corners of the ribbon between two steps (start-left, start-right, end-right, end-left, as
 * x, y pairs in `out`), each end offset to both sides along the normal of its velocity by its half
 * width, as in the app's SegmentDrawerPresenter. Where a velocity is zero (at a cusp), the
 * segment's direction is used instead. Returns false if the steps are at the same point and
 * neither is moving.
 *
 * `overlap` moves the start back along the segment by that distance, so that the quad covers the
 * end of the one before it. Opaque quads drawn this way leave no seams between them; quads that
 * only touch leave a faint line at each seam, where anti-aliasing covers each pixel partly by one
 * quad and partly by the other, and the background shows through.
 */
export function ribbonQuad(m0: Motion, m1: Motion, halfWidth0: number, halfWidth1: number, out: Float64Array, overlap = 0): boolean {
  const dx = m1.x - m0.x, dy = m1.y - m0.y;
  const segment = Math.hypot(dx, dy);
  const backX = segment > 0 ? (overlap * dx) / segment : 0, backY = segment > 0 ? (overlap * dy) / segment : 0;
  const normal = (vx: number, vy: number): [number, number] | null => {
    let length = Math.hypot(vx, vy);
    if (length === 0) { vx = dx; vy = dy; length = Math.hypot(dx, dy); }
    if (length === 0) return null;
    return [-vy / length, vx / length];
  };
  const n0 = normal(m0.vx, m0.vy), n1 = normal(m1.vx, m1.vy);
  if (!n0 || !n1) return false;
  out[0] = m0.x - backX + halfWidth0 * n0[0]; out[1] = m0.y - backY + halfWidth0 * n0[1];
  out[2] = m0.x - backX - halfWidth0 * n0[0]; out[3] = m0.y - backY - halfWidth0 * n0[1];
  out[4] = m1.x - halfWidth1 * n1[0]; out[5] = m1.y - halfWidth1 * n1[1];
  out[6] = m1.x + halfWidth1 * n1[0]; out[7] = m1.y + halfWidth1 * n1[1];
  return true;
}

/**
 * Whether a picture drawn with these formulas changes from one frame to the next (they use
 * `frame` or `random`). If not, Trace mode can stop after one period, since drawing on would
 * only go over the same curve again.
 */
export function changesOverFrames(formulas: readonly Formula[]): boolean {
  return formulas.some(f => f.names.has("frame") || f.names.has("random"));
}
