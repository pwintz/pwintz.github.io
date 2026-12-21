// ╭───────────────────────────────────────────────────────────────╮
// │   Separating and supporting lines of shapes in the plane        │
// ╰───────────────────────────────────────────────────────────────╯
// Two widgets about a line and shapes in the plane, for the definitions of a separating hyperplane and of a supporting
// hyperplane. In both, the reader moves and turns the line, and the verdict says whether it is the kind of line that
// the definition is about. Where the line crosses a shape, the smaller of the two parts it cuts the shape into is drawn
// in orange.
//
// separating-line: a disk, a four-sided shape, and a line. The reader drags the line (to move it), the ring on it (to
// turn it about the dot on it), and the disk. The verdict says whether the shapes are on opposite sides of the line
// (each may touch it), and, when the shapes overlap, that no line separates them.
//   Params (all optional): disk: [x, y], the disk's center at the start (default [-1.2, 0]); angle: the line's
//   angle in degrees at the start (default 73).
//
// supporting-line: a shape (buttons choose a four-sided shape, a disk, or a notched shape that isn't convex), a point
// p on its boundary, which the reader drags along the boundary (it snaps to the corners), and a line through p, which
// the reader turns by the ring on it (it snaps to the shape's sides, and to the disk's tangent, when it comes near
// them). The verdict says whether the whole shape is on one side of the line, and, when no line through p is a
// supporting line (in the notch), says so.
//   Params (all optional): shape: four-sides, disk, or notched (default four-sides); at: [x, y], where p starts (moved
//   to the boundary; default: the four-sided shape's right corner); angle: the line's angle in degrees at the start
//   (default 124).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Pt, circlePoints, distanceToBoundary, nearestOnBoundary, pointInPolygon } from "./geometry";
import { INK, NO, avoidDot, avoidPath, begin2D, clamp, readoutBand, showVerdict, verdictHTML } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addChoices, pointGap } from "./widget";

export type Shape = { kind: "disk"; c: Pt; r: number } | { kind: "polygon"; pts: Pt[] };

/** The line through m at the angle θ (radians), as a unit normal n and a number d: the line is n · x = d. */
export function lineAt(m: Pt, theta: number): { n: Pt; d: number } {
  const n: Pt = [-Math.sin(theta), Math.cos(theta)];
  return { n, d: n[0] * m[0] + n[1] * m[1] };
}

/** The smallest and the largest values of n · x − d for x in the shape. */
export function sideRange(sh: Shape, n: Pt, d: number): [number, number] {
  if (sh.kind === "disk") {
    const v = n[0] * sh.c[0] + n[1] * sh.c[1] - d;
    return [v - sh.r, v + sh.r];
  }
  let lo = Infinity, hi = -Infinity;
  for (const [x, y] of sh.pts) {
    const v = n[0] * x + n[1] * y - d;
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  return [lo, hi];
}

/** The side of the line n · x = d that the shape is on (−1 or 1, possibly touching the line), or 0 if the line crosses it. */
export function sideOf(sh: Shape, n: Pt, d: number, tol = 1e-7): -1 | 0 | 1 {
  const [lo, hi] = sideRange(sh, n, d);
  return hi <= tol ? -1 : lo >= -tol ? 1 : 0;
}

/** Whether the disk and the polygon share more than a boundary point. */
export function overlaps(c: Pt, r: number, poly: Pt[]): boolean {
  return pointInPolygon(c, poly) || distanceToBoundary(c, poly) < r - 1e-7;
}

/** The part of the polygon where sign · (n · x − d) ≥ 0 (Sutherland–Hodgman). */
export function clipHalf(poly: Pt[], n: Pt, d: number, sign: 1 | -1): Pt[] {
  const value = (p: Pt) => sign * (n[0] * p[0] + n[1] * p[1] - d);
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], vp = value(p), vq = value(q);
    if (vp >= 0) out.push(p);
    if (vp >= 0 !== vq >= 0) {
      const t = vp / (vp - vq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

/** The area of a polygon. */
export const area = (poly: Pt[]): number =>
  Math.abs(poly.reduce((sum, p, i) => { const q = poly[(i + 1) % poly.length]; return sum + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

/** The shape as a polygon (a disk as many short sides). */
export const outline = (sh: Shape): Pt[] => (sh.kind === "disk" ? circlePoints(sh.c, sh.r, 120) : sh.pts);

/** The smaller of the two parts that the line cuts the shape into (empty when the line doesn't cross it). */
export function cutOff(sh: Shape, n: Pt, d: number): Pt[] {
  if (sideOf(sh, n, d) !== 0) return [];
  const o = outline(sh), a = clipHalf(o, n, d, 1), b = clipHalf(o, n, d, -1);
  return area(a) <= area(b) ? a : b;
}

/** The verdict of the separating line, from the sides that the two shapes are on, with the shapes' names. */
export function separatingText(sa: -1 | 0 | 1, sb: -1 | 0 | 1, names: [string, string], overlap: boolean): { yes: boolean; html: string } {
  if (sa !== 0 && sb !== 0 && sa !== sb) {
    return { yes: true, html: `${names[0][0].toUpperCase()}${names[0].slice(1)} is on one side of the line and ${names[1]} is on the other, so the line separates them.` };
  }
  const why = sa === 0 && sb === 0 ? "The line crosses both shapes"
    : sa === 0 ? `The line crosses ${names[0]}` : sb === 0 ? `The line crosses ${names[1]}` : "Both shapes are on the same side of the line";
  return { yes: false, html: overlap ? `${why}. The shapes overlap, so no line separates them.` : `${why}, so it doesn't separate them.` };
}

/** The angles (radians, in [0, π)) of the lines that the line through a boundary point p snaps to: the sides through p, or the tangent. */
export function snapAngles(sh: Shape, p: Pt): number[] {
  const mod = (a: number) => ((a % Math.PI) + Math.PI) % Math.PI;
  if (sh.kind === "disk") return [mod(Math.atan2(p[1] - sh.c[1], p[0] - sh.c[0]) + Math.PI / 2)];
  const out: number[] = [];
  sh.pts.forEach((a, i) => {
    const b = sh.pts[(i + 1) % sh.pts.length];
    const along = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const within = (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]);
    if (Math.abs(along) / len < 1e-6 && within >= -1e-9 && within <= len * len + 1e-9) out.push(mod(Math.atan2(b[1] - a[1], b[0] - a[0])));
  });
  return out;
}

/** Whether some line through the boundary point p has the whole shape on one side. */
export function anySupport(sh: Shape, p: Pt): boolean {
  const angles = [...snapAngles(sh, p), ...Array.from({ length: 720 }, (_, k) => (k * Math.PI) / 720)];
  return angles.some(theta => { const { n, d } = lineAt(p, theta); return sideOf(sh, n, d) !== 0; });
}

/** The verdict of the supporting line: whether the shape is on one side of it, and whether any line through p is. */
export function supportingText(side: -1 | 0 | 1, any: boolean): { yes: boolean; html: string } {
  if (side !== 0) return { yes: true, html: "The whole shape is on one side of the line, so the line is a supporting line at <i>p</i>." };
  const part = "Part of the shape (orange) is on the other side of the line";
  return { yes: false, html: any ? `${part}, so the line isn't a supporting line at <i>p</i>.` : `${part}. No line through <i>p</i> is a supporting line of this shape.` };
}

const BLUE = PLOT_COLORS[0], GREEN = PLOT_COLORS[2];
const fillOf = (rgb: string) => `rgba(${rgb}, 0.18)`;
const BLUE_FILL = fillOf("0, 114, 178"), GREEN_FILL = fillOf("0, 158, 115"), CUT_FILL = "rgba(213, 94, 0, 0.45)";
const deg = Math.PI / 180;

/** The line through m in the direction θ, across the plot, and the ring that turns it (on the side of m that is in view). */
function drawLine(p: Plot2D, m: Pt, theta: number, length: number): Pt {
  const u: Pt = [Math.cos(theta), Math.sin(theta)];
  p.clipped(() => p.segment([m[0] - 60 * u[0], m[1] - 60 * u[1]], [m[0] + 60 * u[0], m[1] + 60 * u[1]], INK, 2.5));
  const [x0, x1] = p.xRange, [y0, y1] = p.yRange, pad = 0.08 * (x1 - x0);
  const inView = (q: Pt) => q[0] > x0 + pad && q[0] < x1 - pad && q[1] > y0 + pad && q[1] < y1 - pad;
  const ahead: Pt = [m[0] + length * u[0], m[1] + length * u[1]], behind: Pt = [m[0] - length * u[0], m[1] - length * u[1]];
  return inView(ahead) || !inView(behind) ? ahead : behind;
}

/** The ring that turns the line: a white dot with a dark edge. */
function drawRing(p: Plot2D, q: Pt): void {
  p.dot(q[0], q[1], 7, INK);
  p.dot(q[0], q[1], 4.5, "#ffffff");
}

// ⋘──────── Separating line ────────⋙

const SEP_X: [number, number] = [-2.2, 2.6], SEP_Y: [number, number] = [-1.6, 2.2];
const QUAD: Pt[] = [[0.8, -0.3], [2.3, 0.2], [1.9, 1.6], [0.9, 1.3]];
const SEP_HINT = "Drag the line, the ring on it, or the disk.";
const SEP_NAMES: [string, string] = ["the disk", "the four-sided shape"];

export const separatingLine: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const given = env.params.disk;
  const disk = { c: (Array.isArray(given) ? [Number(given[0]), Number(given[1])] : [-1.2, 0]) as Pt, r: 0.8 };
  let m: Pt = [0.15, 0.4], theta = Number(env.params.angle ?? 73) * deg, ring: Pt = [0, 0];
  let plot: Plot2D | null = null, dragged = false;
  enableDrag<"ring" | "line" | "disk">(env.canvas, {
    pick: (px, py) => {
      const p = plot;
      if (!p) return null;
      const [rx, ry] = p.px(...ring);
      if (Math.hypot(rx - px, ry - py) <= 14) return "ring";
      const q = p.fromPx(px, py), { n, d } = lineAt(m, theta);
      if (Math.abs(n[0] * q[0] + n[1] * q[1] - d) * (p.rect.w / (p.xRange[1] - p.xRange[0])) <= 8) return "line";
      return Math.hypot(q[0] - disk.c[0], q[1] - disk.c[1]) <= disk.r ? "disk" : null;
    },
    move: (k, px, py, dx, dy) => {
      const p = plot;
      if (!p) return;
      const q = p.fromPx(px, py), before = p.fromPx(px - dx, py - dy), shift: Pt = [q[0] - before[0], q[1] - before[1]];
      const [x0, x1] = p.xRange, [y0, y1] = p.yRange;
      if (k === "ring") theta = Math.round(Math.atan2(q[1] - m[1], q[0] - m[0]) / deg) * deg;
      else if (k === "line") m = [clamp(m[0] + shift[0], x0, x1), clamp(m[1] + shift[1], y0, y1)];
      else disk.c = [clamp(disk.c[0] + shift[0], x0 + 0.2, x1 - 0.2), clamp(disk.c[1] + shift[1], y0 + 0.2, y1 - 0.2)];
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const shapes: [Shape, Shape] = [{ kind: "disk", c: disk.c, r: disk.r }, { kind: "polygon", pts: QUAD }];
    const { n, d } = lineAt(m, theta), [sa, sb] = shapes.map(sh => sideOf(sh, n, d)) as [-1 | 0 | 1, -1 | 0 | 1];
    const verdict = separatingText(sa, sb, SEP_NAMES, overlaps(disk.c, disk.r, QUAD));
    showVerdict(env, verdict.yes, verdict.html, dragged ? "" : SEP_HINT);

    const s = begin2D(env), rect = canvasRect(s, 4);
    const all: [-1 | 0 | 1, -1 | 0 | 1][] = [[-1, 1], [0, 1], [1, 0], [0, 0], [1, 1]];
    rect.h -= readoutBand(env, all.flatMap(([a, b]) => [true, false].flatMap(o => {
      const html = separatingText(a, b, SEP_NAMES, o).html;
      return [verdictHTML(html, SEP_HINT), verdictHTML(html)];
    })));
    const [xr, yr] = equalRanges(SEP_X, SEP_Y, rect.w, rect.h);
    const p = (plot = new Plot2D(s, rect, xr, yr));
    const [diskShape, quadShape] = shapes;
    p.clipped(() => {
      p.polygon(outline(diskShape), BLUE_FILL, BLUE, 2);
      p.polygon(QUAD, GREEN_FILL, GREEN, 2);
      for (const sh of shapes) {
        const part = cutOff(sh, n, d);
        if (part.length >= 3) p.polygon(part, CUT_FILL, NO, 2);
      }
    });
    void quadShape;
    ring = drawLine(p, m, theta, 0.9);
    p.dot(m[0], m[1], 4, INK);
    drawRing(p, ring);
    avoidDot(s, ...p.px(...ring), 7);
    s.finish();
  };
};

// ⋘──────── Supporting line ────────⋙

const SUP_X: [number, number] = [-2, 3], SUP_Y: [number, number] = [-1.5, 2.5];
export const SUPPORT_SHAPES: Record<string, Shape> = {
  "four-sides": { kind: "polygon", pts: [[-1.5, -1], [1, -1], [1.5, 0.5], [-0.5, 1.2]] },
  disk: { kind: "disk", c: [0.2, 0.3], r: 1.2 },
  notched: { kind: "polygon", pts: [[-1.5, -1], [1.2, -1], [1.6, 0.7], [0.3, 0.2], [-0.6, 1.4]] },
};
const SUP_HINT = "Drag <i>p</i> along the edge, or the ring to turn the line.";

/** The boundary point of the shape nearest q, snapped to a corner within `snap`. */
export function onBoundary(sh: Shape, q: Pt, snap = 0): Pt {
  if (sh.kind === "disk") {
    const d = Math.hypot(q[0] - sh.c[0], q[1] - sh.c[1]) || 1;
    return [sh.c[0] + ((q[0] - sh.c[0]) * sh.r) / d, sh.c[1] + ((q[1] - sh.c[1]) * sh.r) / d];
  }
  const b = nearestOnBoundary(q, sh.pts);
  const corner = sh.pts.find(c => Math.hypot(c[0] - b[0], c[1] - b[1]) <= snap);
  return corner ? [...corner] : b;
}

export const supportingLine: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let key = String(env.params.shape ?? "four-sides");
  if (!(key in SUPPORT_SHAPES)) key = "four-sides";
  const at = env.params.at;
  let p0: Pt = onBoundary(SUPPORT_SHAPES[key], Array.isArray(at) ? [Number(at[0]), Number(at[1])] : [1.5, 0.5]);
  let theta = Number(env.params.angle ?? 124) * deg, ring: Pt = [0, 0];
  let plot: Plot2D | null = null, dragged = false;
  addChoices(env, "Shape:", [["four-sides", "Four-sided"], ["disk", "Disk"], ["notched", "Notched"]], key as "four-sides", v => {
    key = v;
    p0 = onBoundary(SUPPORT_SHAPES[key], p0);
    env.redraw();
  });
  enableDrag<"p" | "ring">(env.canvas, {
    pick: (px, py) => {
      const p = plot;
      if (!p) return null;
      const [rx, ry] = p.px(...ring), [qx, qy] = p.px(...p0);
      if (Math.hypot(rx - px, ry - py) <= 14) return "ring";
      return Math.hypot(qx - px, qy - py) <= 16 ? "p" : null;
    },
    move: (k, px, py) => {
      const p = plot;
      if (!p) return;
      const q = p.fromPx(px, py), sh = SUPPORT_SHAPES[key];
      if (k === "p") p0 = onBoundary(sh, q, 0.15);
      else {
        // The angle of the pointer, snapped to the shape's sides (or the tangent) within 4°, and else to whole degrees.
        const raw = Math.atan2(q[1] - p0[1], q[0] - p0[0]), mod = ((raw % Math.PI) + Math.PI) % Math.PI;
        const near = snapAngles(sh, p0).find(a => Math.abs(((mod - a + Math.PI * 1.5) % Math.PI) - Math.PI / 2) < 4 * deg);
        theta = near === undefined ? Math.round(raw / deg) * deg : near + (Math.abs(raw - near) > Math.PI / 2 && Math.abs(raw - near) < 1.5 * Math.PI ? Math.PI : 0);
      }
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const sh = SUPPORT_SHAPES[key], { n, d } = lineAt(p0, theta), side = sideOf(sh, n, d);
    const verdict = supportingText(side, side !== 0 || anySupport(sh, p0));
    showVerdict(env, verdict.yes, verdict.html, dragged ? "" : SUP_HINT);

    const s = begin2D(env), rect = canvasRect(s, 4);
    rect.h -= readoutBand(env, ([[1, true], [0, true], [0, false]] as const).flatMap(([a, b]) => {
      const html = supportingText(a, b).html;
      return [verdictHTML(html, SUP_HINT), verdictHTML(html)];
    }));
    const [xr, yr] = equalRanges(SUP_X, SUP_Y, rect.w, rect.h);
    const p = (plot = new Plot2D(s, rect, xr, yr));
    p.clipped(() => {
      p.polygon(outline(sh), BLUE_FILL, BLUE, 2);
      const part = cutOff(sh, n, d);
      if (part.length >= 3) p.polygon(part, CUT_FILL, NO, 2);
    });
    avoidPath(s, [...outline(sh), outline(sh)[0]].map(q => p.px(...q)));
    ring = drawLine(p, p0, theta, 1.1);
    const u: Pt = [Math.cos(theta), Math.sin(theta)];
    avoidPath(s, [p.px(p0[0] - 3 * u[0], p0[1] - 3 * u[1]), p.px(p0[0] + 3 * u[0], p0[1] + 3 * u[1])]);
    drawRing(p, ring);
    avoidDot(s, ...p.px(...ring), 7);
    p.dot(p0[0], p0[1], 6.5, INK);
    avoidDot(s, ...p.px(...p0), 6.5);
    p.label({ text: "p", tex: "p" }, p0[0], p0[1], INK, undefined, pointGap(s, 6.5));
    s.finish();
  };
};
