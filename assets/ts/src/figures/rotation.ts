// ╭───────────────────────────────────────────────────────────────╮
// │            A rotation of space, shown on an airplane            │
// ╰───────────────────────────────────────────────────────────────╯
// A 3D view of an airplane turned by a rotation of space, drawn like the 3D rotation tool draws it
// (../rotation/airplane_view.ts): the fixed coordinate axes (dashed), a faint copy of the airplane before the
// rotation, the airplane after it, its axes R e₁, R e₂, and R e₃ (the columns of the rotation matrix R), and the axis
// of the rotation with an arc that turns through the angle. Optionally, the rings of a z-y-x gimbal.
//
// The airplane turns from the faint copy about the axis (or through the yaw, the pitch, and the roll, one after another), over and over (a button over the top-left corner pauses it). Dragging turns the view.
//
// Params:
//   axis:   [x, y, z], the direction of the axis of rotation (default [0, 0, 1]).
//   angle:  The angle of rotation, in degrees, counterclockwise when viewed from the tip of the axis (default 0).
//   euler:  [yaw, pitch, roll], z-y-x Euler angles in degrees, in place of `axis` and `angle`: the airplane turns through
//           the yaw, then the pitch, then the roll, one after another, and a box over the top-right corner gives them, in the colors of their gimbal
//           rings, in place of the axis of rotation and its angle.
//   show_axis: false to hide the axis of rotation and its angle (default true), on pages about something else, such as
//           the rotation matrix.
//   gimbal: true to draw the rings of a gimbal for the z-y-x Euler angles (yaw, pitch, roll) (default false).
//   view:   [azimuth, elevation], the camera's direction from the origin, in degrees (default [35, 22]).

import { Rotator } from "../common/scene3d";
import { AXIS_COLORS, AirplaneView } from "../rotation/airplane_view";
import { Vec3, eulerToMat, matToEuler, matToQuat, normalize, qFromAxisAngle, qToAxisAngle, qToMat } from "../rotation/rotation_math";
import { addAnimation } from "./animation";
import { Widget, degrees, showCalc, steadyDegreesTex, texColor, texNumber } from "./widget";

const DEG = Math.PI / 180;
const HOLD_START_SECONDS = 0.8;  // The airplane waits in its starting position,
const TURN_SECONDS = 2.5;        // turns,
const HOLD_END_SECONDS = 1.5;    // and waits in its final position, over and over.
const CYCLE_SECONDS = HOLD_START_SECONDS + TURN_SECONDS + HOLD_END_SECONDS;
// With Euler angles, the airplane turns through the yaw, the pitch, and the roll one after another, with a short wait
// between the turns.
const EULER_TURN_SECONDS = 1.6;
const EULER_GAP_SECONDS = 0.4;
const EULER_CYCLE_SECONDS = HOLD_START_SECONDS + 3 * EULER_TURN_SECONDS + 2 * EULER_GAP_SECONDS + HOLD_END_SECONDS;
const MAX_ELEVATION = 89 * DEG;
// The arc of the angle is lower on the axis than in the tool, clear of the label of an airplane's axis along it.
const ARC_AT = 1.05;
const IDENTITY_MATRIX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/**
 * The rotation in a figure's params: a unit vector along `axis` (the z-axis when the axis is missing or zero) and
 * `angle`, converted to radians (0 when missing).
 */
export function rotationFromParams(params: Record<string, unknown>): { axis: Vec3; angle: number } {
  // Euler angles (yaw, pitch, roll, about z, y, x, as the gimbal draws them) give the same rotation as an axis and angle.
  const euler = params.euler;
  if (Array.isArray(euler) && euler.length === 3 && euler.every(isNumber)) {
    const r = eulerToMat([2, 1, 0], (euler as number[]).map(v => v * DEG) as Vec3, false);
    const { axis, angle } = qToAxisAngle(matToQuat(r));
    if (angle > 1e-12) return { axis: normalize(axis), angle };
    return { axis: [0, 0, 1], angle: 0 };
  }
  const given = params.axis;
  let axis: Vec3 = [0, 0, 1];
  if (Array.isArray(given) && given.length === 3 && given.every(isNumber)) {
    const unit = normalize(given as Vec3);
    if (unit.some(c => c !== 0)) axis = unit;
  }
  const angle = isNumber(params.angle) ? params.angle * DEG : 0;
  return { axis, angle };
}

/** The camera's direction in a figure's params (`view`, in degrees), in radians, with the elevation kept off the poles. */
export function cameraFromParams(params: Record<string, unknown>): { az: number; el: number } {
  const view = params.view;
  const [az, el] = Array.isArray(view) && view.length === 2 && view.every(isNumber) ? view as number[] : [35, 22];
  return { az: az * DEG, el: Math.max(-MAX_ELEVATION, Math.min(MAX_ELEVATION, el * DEG)) };
}

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * t));

/** The fraction of the rotation shown at `time` seconds into the cycle of the animation, from 0 to 1. */
export const turned = (time: number) => ease((time - HOLD_START_SECONDS) / TURN_SECONDS);

/**
 * The fractions of the yaw, the pitch, and the roll shown at `time` seconds into the cycle of the Euler-angle
 * animation, each from 0 to 1: the yaw turns first, then the pitch, then the roll.
 */
export const eulerTurned = (time: number): Vec3 => [0, 1, 2].map(i => ease(
  (time - HOLD_START_SECONDS - i * (EULER_TURN_SECONDS + EULER_GAP_SECONDS)) / EULER_TURN_SECONDS)) as Vec3;

export const rotation: Widget = env => {
  const { axis, angle } = rotationFromParams(env.params);
  // With Euler angles, the airplane turns through the yaw, then the pitch, then the roll (each from 0 to its value),
  // and a box gives the three angles, in the colors of their gimbal rings, in place of the axis and the angle.
  const euler = Array.isArray(env.params.euler) && env.params.euler.length === 3 && env.params.euler.every(isNumber)
    ? (env.params.euler as number[]).map(v => v * DEG) as Vec3 : null;
  const camera = cameraFromParams(env.params);
  const gimbal = env.params.gimbal === true;
  const showAxis = env.params.show_axis !== false;

  // The rotation plays over and over: the airplane waits in its starting position, turns about the axis, and waits
  // in its final position. A button pauses it; paused at the start (for readers who ask for reduced motion), the
  // figure shows the final position.
  const cycle = euler ? EULER_CYCLE_SECONDS : CYCLE_SECONDS;
  let time = 0;
  const animation = angle === 0 ? null : addAnimation(env, dt => {
    time = (time + dt) % cycle;
  }, "top-left");
  if (animation?.paused()) time = cycle - HOLD_END_SECONDS;

  // Dragging turns the view. Vertical swipes scroll the page; sideways ones turn the view.
  const view = { yaw: 0, pitch: 0 };
  const rotator = new Rotator(view, () => env.redraw());
  const canvas = env.canvas;
  canvas.style.touchAction = "pan-y";
  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", e => {
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
    rotator.start(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointermove", e => rotator.move(e.clientX, e.clientY));
  const release = (e: PointerEvent) => {
    canvas.style.cursor = "grab";
    rotator.end(e.type === "pointerup");
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  return () => {
    const s = env.scene;
    s.begin(canvas, { dim: 3, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const el = Math.max(-MAX_ELEVATION, Math.min(MAX_ELEVATION, camera.el + view.pitch));
    const v = new AirplaneView(s.ctx, s.width, s.height, { az: camera.az - view.yaw, el });
    const shown = angle * turned(time);
    // The Euler angles shown so far: each turns from 0 to its value in its own part of the cycle.
    const fractions = eulerTurned(time);
    const shownEuler = euler ? euler.map((v, i) => v * fractions[i]) as Vec3 : null;
    const r = shownEuler ? eulerToMat([2, 1, 0], shownEuler, false) : qToMat(qFromAxisAngle(axis, shown));

    v.worldAxes();
    if (angle !== 0) v.airplane(IDENTITY_MATRIX, 0.13);
    v.airplane(r, 1);
    // The "R" in the labels of the airplane's axes fades in as the airplane turns into its final position. With Euler
    // angles, the axes have no labels (R isn't defined on those pages); instead, the axis of each gimbal ring is labeled
    // with its angle and the angle's value, such as ψ = 40°.
    v.bodyAxes(r, angle === 0 ? 1 : turned(time), !euler);
    if (gimbal) {
      const angles = shownEuler ?? matToEuler(r, [2, 1, 0], false);
      const labels = euler ? [["ψ", "\\psi"], ["θ", "\\theta"], ["φ", "\\phi"]].map(([text, tex], m) => ({
        text: `${text} = ${degrees(angles[m])}`,
        tex: `${tex} = ${steadyDegreesTex(angles[m], 0, euler[m])}`,
      })) : undefined;
      v.gimbals([2, 1, 0], angles, [AXIS_COLORS[2], AXIS_COLORS[1], AXIS_COLORS[0]], labels);
    }
    if (euler && shownEuler) {
      const [yaw, pitch, roll] = shownEuler;
      const line = (name: string, word: string, value: number, end: number, color: string) =>
        texColor(color, `${name} = ${steadyDegreesTex(value, 0, end)} \\text{ (${word})}`);
      showCalc(env, [
        line("\\psi", "yaw", yaw, euler[0], AXIS_COLORS[2]),
        line("\\theta", "pitch", pitch, euler[1], AXIS_COLORS[1]),
        line("\\phi", "roll", roll, euler[2], AXIS_COLORS[0]),
      ], "top-right");
    } else if (showAxis) {
      const angleText = degrees(shown);
      v.rotationAxis(axis, shown, { text: "u", tex: "\\vect{u}" }, { text: angleText, tex: texNumber(angleText) }, ARC_AT);
    }

    const font = `${s.px(15)}px system-ui, sans-serif`;
    // Each label is centered on its point, or, if something is already there (such as the label of the z-axis where
    // the label of the yaw is), beside it.
    for (const { x, y, label, color } of v.paint()) {
      s.labelAway(label, [[x, y, 0, 0], [x, y, 1, 0], [x, y, -1, 0], [x, y, 0, 1], [x, y, 0, -1]], color, font, 12);
    }
    s.finish();
  };
};
