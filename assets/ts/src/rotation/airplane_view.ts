// ╭───────────────────────────────────────────────────────────────╮
// │          A rotated airplane in 3D, drawn on a canvas          │
// ╰───────────────────────────────────────────────────────────────╯
// The drawing shared by the 3D rotation tool (../rotation_representations.ts) and the dictionary's
// `rotation` figure (../figures/rotation.ts): an airplane, the fixed coordinate axes, the airplane's
// own axes, the axis and angle of a rotation, and the rings of a gimbal.
//
// The scene is drawn with a painter's algorithm: the airplane's faces (subdivided into small quads
// so that sorting by depth works where parts meet) and the line segments of the axes and rings are
// collected, sorted from far to near, and drawn in that order by `paint`. Labels are collected too,
// and `paint` returns them with their places on the canvas, for the caller to draw (as plain text
// in the tool, and as math typeset by MathJax in a dictionary figure).

import type { PlotLabel } from "../common/scene3d";
import { Mat3, Vec3, addV, axisRotation, cross, dot, matMul, matVec, normalize, scale } from "./rotation_math";

// ⋘──────── Colors and sizes ────────⋙

export const AXIS_NAMES = ["x", "y", "z"];
export const AXIS_COLORS = ["#d93025", "#188038", "#1a73e8"];  // Body axes, and the matching matrix columns
export const AXIS_LIGHT  = ["#f28b82", "#81c995", "#8ab4f8"];  // Lighter shades of the axis colors
export const ROT_AXIS_COLOR = "#9334e6";
export const WORLD_COLOR = "rgba(60, 64, 67, 0.55)";
export const LABEL_COLOR = "#3c4043";

export const CAMERA_DIST = 7;     // Distance from the camera to the origin, for the perspective
export const VIEW_RADIUS = 2.35;  // Radius of the scene that fits in the canvas

const SUBSCRIPTS = ["₁", "₂", "₃"];

// ⋘──────── The airplane ────────⋙
// In body coordinates: x forward, y to the left wing, z up.

export type RGB = [number, number, number];
export interface Face { pts: Vec3[]; normal: Vec3; color: RGB; }

const MAX_QUAD = 0.22;  // Faces are subdivided into quads no larger than this

function box(min: Vec3, max: Vec3, color: RGB, faces: Face[]) {
  for (let axis = 0; axis < 3; axis++) {
    const [u, v] = [0, 1, 2].filter(k => k !== axis);
    const nu = Math.max(1, Math.ceil((max[u] - min[u]) / MAX_QUAD));
    const nv = Math.max(1, Math.ceil((max[v] - min[v]) / MAX_QUAD));
    for (const side of [-1, 1]) {
      const normal: Vec3 = [0, 0, 0];
      normal[axis] = side;
      for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) {
        const corner = (da: number, db: number): Vec3 => {
          const p: Vec3 = [0, 0, 0];
          p[axis] = side > 0 ? max[axis] : min[axis];
          p[u] = min[u] + (max[u] - min[u]) * (a + da) / nu;
          p[v] = min[v] + (max[v] - min[v]) * (b + db) / nv;
          return p;
        };
        faces.push({ pts: [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)], normal, color });
      }
    }
  }
}

export const AIRPLANE: Face[] = (() => {
  const faces: Face[] = [];
  const body: RGB = [218, 220, 224];
  const wing: RGB = [120, 160, 220];
  const tail: RGB = [242, 153, 0];
  const nose: RGB = [217, 48, 37];
  box([-0.95, -0.16, -0.16], [0.9, 0.16, 0.16], body, faces);   // Fuselage
  box([0.9, -0.11, -0.11], [1.15, 0.11, 0.11], nose, faces);    // Nose
  box([-0.15, -1.05, -0.03], [0.3, 1.05, 0.03], wing, faces);   // Wings
  box([-0.95, -0.42, -0.02], [-0.7, 0.42, 0.02], wing, faces);  // Horizontal stabilizer
  box([-0.95, -0.02, 0.16], [-0.66, 0.02, 0.6], tail, faces);   // Vertical fin
  return faces;
})();

// ⋘──────── Curves ────────⋙

/** The points that split the segment from a to b into n pieces. */
export const segments = (a: Vec3, b: Vec3, n: number) =>
  Array.from({ length: n + 1 }, (_, t) => addV(scale(a, 1 - t / n), scale(b, t / n)));

/** A circle (or an arc, from the angle `from` to `to`) of the given radius about `center`, in the plane spanned by u and v. */
export const circle = (center: Vec3, u: Vec3, v: Vec3, radius: number, from = 0, to = 2 * Math.PI, n = 72) =>
  Array.from({ length: n + 1 }, (_, t) => {
    const a = from + (to - from) * t / n;
    return addV(center, addV(scale(u, radius * Math.cos(a)), scale(v, radius * Math.sin(a))));
  });

// ⋘──────── The view ────────⋙

/** The camera's direction from the origin: its azimuth (from the x-axis, about the z-axis) and its elevation. */
export interface Camera { az: number; el: number; }

/**
 * The label of the airplane's axis R e_{j+1}, with the "R" at the opacity `rOpacity`, rounded to tenths (so that a
 * fading label is typeset at most eleven times). The "R" keeps its space while it is faint, so the label doesn't shift.
 */
export function bodyAxisLabel(j: number, rOpacity: number): { text: string; tex: string } {
  const opacity = Math.round(Math.max(0, Math.min(1, rOpacity)) * 10) / 10;
  const r = opacity === 1 ? "R" : `\\style{opacity: ${opacity}}{R}`;
  return { text: opacity < 0.5 ? `e${SUBSCRIPTS[j]}` : `Re${SUBSCRIPTS[j]}`, tex: `${r} \\vect{e}_${j + 1}` };
}

/** A label, and where it is: at the point `p` in space (from `add…`), or at (x, y) on the canvas (from `paint`). */
export interface ViewLabel { p: Vec3; label: PlotLabel; color: string; }
export interface PlacedLabel { x: number; y: number; label: PlotLabel; color: string; }

interface Item { depth: number; paint: () => void; }

/**
 * One frame of the scene on a canvas whose size is w × h CSS pixels (with `ctx` already scaled for the device's
 * pixels). Add what to draw, and then `paint` it.
 */
export class AirplaneView {
  /** The camera's direction from the origin, and the screen's right and up directions; (right, up, d) is right-handed. */
  readonly d: Vec3;
  readonly right: Vec3;
  readonly up: Vec3;
  private readonly eye: Vec3;
  private readonly light: Vec3;
  private readonly k: number;
  private items: Item[] = [];
  readonly labels: ViewLabel[] = [];

  constructor(readonly ctx: CanvasRenderingContext2D, readonly w: number, readonly h: number, camera: Camera,
              viewRadius = VIEW_RADIUS) {
    const { az, el } = camera;
    this.d = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
    this.right = [-Math.sin(az), Math.cos(az), 0];
    this.up = cross(this.d, this.right);
    this.eye = scale(this.d, CAMERA_DIST);
    this.light = normalize(addV(addV(this.d, scale(this.up, 0.8)), scale(this.right, -0.4)));
    this.k = Math.min(w, h) / 2 / viewRadius;
  }

  /** A point's place on the canvas, and its depth (larger is nearer). */
  project(p: Vec3): { x: number; y: number; z: number } {
    const z = dot(p, this.d), s = CAMERA_DIST / (CAMERA_DIST - z);
    return { x: this.w / 2 + this.k * s * dot(p, this.right), y: this.h / 2 - this.k * s * dot(p, this.up), z };
  }

  /** A polyline, split into short segments that are depth-sorted separately. */
  line(pts: Vec3[], color: string, width: number, dash: number[] = []): void {
    const ctx = this.ctx;
    for (let n = 0; n + 1 < pts.length; n++) {
      const a = this.project(pts[n]), b = this.project(pts[n + 1]);
      this.items.push({
        depth: (a.z + b.z) / 2,
        paint: () => {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.setLineDash(dash);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        },
      });
    }
  }

  /** An arrow from a to b, with its head drawn in screen space. */
  arrow(a: Vec3, b: Vec3, color: string, width: number, dash: number[] = []): void {
    const ctx = this.ctx;
    this.line(segments(a, b, 12), color, width, dash);
    const tip = this.project(b), back = this.project(addV(b, scale(normalize(addV(a, scale(b, -1))), 0.14)));
    this.items.push({
      depth: tip.z,
      paint: () => {
        const dx = tip.x - back.x, dy = tip.y - back.y, len = Math.hypot(dx, dy);
        if (len < 1) return;
        const ux = dx / len, uy = dy / len, size = 9;
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(tip.x, tip.y);
        ctx.lineTo(tip.x - size * ux + size * 0.45 * uy, tip.y - size * uy - size * 0.45 * ux);
        ctx.lineTo(tip.x - size * ux - size * 0.45 * uy, tip.y - size * uy + size * 0.45 * ux);
        ctx.closePath();
        ctx.fill();
      },
    });
  }

  /** A label centered at the point p. */
  label(p: Vec3, label: PlotLabel, color: string): void {
    this.labels.push({ p, label, color });
  }

  /** The airplane turned by the rotation matrix `rot`, with the opacity `alpha` (less than 1 for a faint copy). */
  airplane(rot: Mat3, alpha: number): void {
    const ctx = this.ctx;
    for (const face of AIRPLANE) {
      const pts = face.pts.map(p => matVec(rot, p));
      const normal = matVec(rot, face.normal);
      const center = scale(pts.reduce(addV), 1 / pts.length);
      if (dot(normal, addV(this.eye, scale(center, -1))) <= 0) continue;  // Facing away
      const shade = 0.55 + 0.45 * Math.max(0, dot(normal, this.light));
      const [cr, cg, cb] = face.color.map(c => Math.round(c * shade));
      const fill = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
      const screen = pts.map(p => this.project(p));
      this.items.push({
        depth: dot(center, this.d),
        paint: () => {
          ctx.fillStyle = fill;
          ctx.strokeStyle = fill;  // Covers the hairline gaps between neighboring quads
          ctx.lineWidth = alpha < 1 ? 0 : 0.8;
          ctx.setLineDash([]);
          ctx.beginPath();
          screen.forEach((p, n) => n === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
          ctx.closePath();
          ctx.fill();
          if (alpha === 1) ctx.stroke();
        },
      });
    }
  }

  /** The fixed axes, and the circle of radius 1.9 in the xy-plane for a sense of depth. */
  worldAxes(): void {
    E.forEach((e, i) => {
      this.arrow(scale(e, -2.0), scale(e, 2.0), WORLD_COLOR, 1, [4, 4]);
      this.label(scale(e, 2.18), { text: AXIS_NAMES[i], tex: AXIS_NAMES[i] }, LABEL_COLOR);
    });
    this.line(circle([0, 0, 0], E[0], E[1], 1.9), "rgba(60, 64, 67, 0.15)", 1);
  }

  /**
   * The airplane's axes, R e₁, R e₂, and R e₃, for the rotation matrix R, with the "R" in their labels at the opacity
   * `rOpacity` (so that it can fade in as the airplane turns into its final position). With `labeled` false, the
   * axes are drawn without labels.
   */
  bodyAxes(r: Mat3, rOpacity = 1, labeled = true): void {
    E.forEach((e, j) => {
      this.arrow([0, 0, 0], matVec(r, scale(e, 1.55)), AXIS_COLORS[j], 2.5);
      if (labeled) this.label(matVec(r, scale(e, 1.72)), bodyAxisLabel(j, rOpacity), AXIS_COLORS[j]);
    });
  }

  /**
   * The axis of a rotation (a unit vector), dashed through the origin, and an arc near its tip that turns through the
   * angle, `arcAt` from the origin, labeled `axisLabel` and `angleLabel`. Nothing is drawn for an angle of 0 (or a
   * whole turn).
   */
  rotationAxis(axis: Vec3, angle: number, axisLabel: PlotLabel, angleLabel: PlotLabel, arcAt = 1.65): void {
    if (!(angle > 1e-6 && angle < 2 * Math.PI - 1e-6)) return;
    this.line(segments(scale(axis, -2.0), [0, 0, 0], 12), ROT_AXIS_COLOR, 1.5, [6, 4]);
    this.arrow([0, 0, 0], scale(axis, 2.0), ROT_AXIS_COLOR, 1.5, [6, 4]);
    this.label(scale(axis, 2.2), axisLabel, ROT_AXIS_COLOR);
    const helper: Vec3 = Math.abs(axis[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = normalize(cross(axis, helper)), v = cross(axis, u);
    const center = scale(axis, arcAt);
    const arc = circle(center, u, v, 0.32, 0, angle, Math.max(8, Math.round(angle * 16)));
    this.line([center, arc[0]], ROT_AXIS_COLOR, 1, [2, 3]);
    this.line(arc.slice(0, -1), ROT_AXIS_COLOR, 2);
    this.arrow(arc[arc.length - 2], arc[arc.length - 1], ROT_AXIS_COLOR, 2);
    const mid = circle(center, u, v, 0.5, angle / 2, angle / 2, 1)[0];
    this.label(mid, angleLabel, ROT_AXIS_COLOR);
  }

  /**
   * The rings of a gimbal: one ring per rotation about a coordinate axis (`axes[m]`, by the angle `angles[m]`, in the
   * color `colors[m]`), nested from the outermost (the first rotation) inward. Each ring turns about its own axis,
   * carrying the rings inside it, and a knob on the ring shows how far it has turned. With `labels`, each ring's axis
   * is drawn, dashed in the ring's color, with the label `labels[m]` (such as the ring's angle) at its tip.
   */
  gimbals(axes: number[], angles: number[], colors: string[], labels?: PlotLabel[]): void {
    let frame: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    [1.95, 1.8, 1.65].forEach((radius, m) => {
      frame = matMul(frame, axisRotation(axes[m], angles[m]));
      const [ui, vi] = [0, 1, 2].filter(c => c !== axes[m]);
      const u = matVec(frame, E[ui]), v = matVec(frame, E[vi]);
      this.line(circle([0, 0, 0], u, v, radius), colors[m], 3);
      this.line([scale(u, radius - 0.08), scale(u, radius + 0.08)], colors[m], 6);
      if (labels) {
        const axis = matVec(frame, E[axes[m]]);
        this.line([[0, 0, 0], scale(axis, 2.0)], colors[m], 1.5, [6, 4]);
        this.label(scale(axis, 2.25), labels[m], colors[m]);
      }
    });
  }

  /** Draws everything added, from far to near, and returns the labels with their places on the canvas. */
  paint(): PlacedLabel[] {
    this.items.sort((a, b) => a.depth - b.depth);
    for (const item of this.items) item.paint();
    this.ctx.setLineDash([]);
    return this.labels.map(({ p, label, color }) => {
      const { x, y } = this.project(p);
      return { x, y, label, color };
    });
  }
}

const E: Vec3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

/** Labels as plain text with a light halo, centered on their places (in the tool). */
export function paintTextLabels(ctx: CanvasRenderingContext2D, labels: PlacedLabel[]): void {
  ctx.setLineDash([]);
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const { x, y, label, color } of labels) {
    const text = typeof label === "string" ? label : label.text;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(251, 251, 252, 0.9)";
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }
}
