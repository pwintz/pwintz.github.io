// ╭───────────────────────────────────────────────────────────────╮
// │         The relative interior of a segment in the plane        │
// ╰───────────────────────────────────────────────────────────────╯
// A segment C in ℝ², the line through it (its affine hull), and a point x of C that the reader drags along C. Between
// the ends of C, the figure draws an open ball around x whose part on the line lies in C, so x is in the relative interior
// of C. At an end of C, every ball contains points of the line that are not in C.
//
// Params (all optional):
//   segment: [[x, y], [x, y]], the ends of C.
//   point:   [x, y], where x starts (moved to the nearest point of C).
//   view:    [w, h], how far the view reaches from the middle of C, sideways and up (default [2.5, 1.25]).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO, PlotLabel, Vec3 } from "../common/scene3d";
import { Pt, circlePoints, nearestOnSegment } from "./geometry";
import { fitExtent, translucent } from "./plane_figure";
import { Widget, anchorsAround, beginPlane, labelFont, pointAnchors, pointGap, showCalc, showInstructionBox, showReadout, texHTML } from "./widget";

/** The largest radius drawn, and the radius of the ball at an end of C, where no ball fits. */
const MAX_RADIUS = 0.4;
// The ball reaches this fraction of the way to the nearest end of C, so that it clearly doesn't reach the end.
const BALL_FRACTION = 0.85;
// How close (in pixels) x must be to an end of C to snap onto it.
const END_PX = 9;
const DOT = 5;
// The least height of the canvas (in pixels), so that the boxes have room above and below C on a narrow screen.
const MIN_HEIGHT = 250;
// The canvas width (in pixels) below which the verdict is in smaller text.
const NARROW = 400;
const AFF_COLOR = "#5f6368";

const dist = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);

/**
 * Where x goes when it is dragged to `p`: to the nearest point of the segment from a to b, or onto an end of the segment
 * if that point is within `endSnap` of the end.
 */
export function placeOnSegment(p: Pt, a: Pt, b: Pt, endSnap: number): { x: Pt; atEnd: boolean } {
  const q = nearestOnSegment(p, a, b);
  const end = dist(q, a) <= dist(q, b) ? a : b;
  return dist(q, end) <= endSnap ? { x: [...end], atEnd: true } : { x: q, atEnd: false };
}

/** The radius of the ball drawn around the point x of the segment from a to b: one that fits, unless x is an end. */
export function ballRadius(x: Pt, a: Pt, b: Pt): number {
  const room = Math.min(dist(x, a), dist(x, b));
  return room > 0 ? Math.min(MAX_RADIUS, BALL_FRACTION * room) : MAX_RADIUS;
}

const v3 = ([x, y]: Pt): Vec3 => [x, y, 0];
const tex = (t: string): PlotLabel => ({ text: t, tex: t });

export const relativeInterior: Widget = env => {
  const [a, b] = (env.params.segment as [Pt, Pt] | undefined) ?? [[-1.2, -0.6], [1.2, 0.6]];
  const [viewW, viewH] = (env.params.view as [number, number] | undefined) ?? [2.5, 1.25];
  const middle: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const length = dist(a, b);
  const u: Pt = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  const along = (q: Pt, t: number): Pt => [q[0] + t * u[0], q[1] + t * u[1]];
  // Near the edge of the view, clear of the ball at the end of C.
  const affLabelAt = 0.82 * Math.min(viewW / Math.abs(u[0]), viewH / Math.abs(u[1]));
  let { x, atEnd } = placeOnSegment((env.params.point as Pt | undefined) ?? [0.4, 0.2], a, b, 0);
  let dragged = false;
  env.canvas.style.minHeight = `${MIN_HEIGHT}px`;

  enableDrag(env.canvas, {
    pick: (px, py) => {
      const [sx, sy] = env.scene.project(v3(x));
      return Math.hypot(px - sx, py - sy) < 18 ? "x" : null;
    },
    move: (_target, px, py) => {
      ({ x, atEnd } = placeOnSegment(env.scene.unproject2D(px, py), a, b, END_PX / env.scene.pxPerUnit));
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const rect = env.canvas.getBoundingClientRect();
    beginPlane(env, middle, fitExtent([-viewW, viewW], [-viewH, viewH], rect.width || 1, rect.height || 1));
    const ball = atEnd ? OKABE_ITO.vermillion : OKABE_ITO.bluishGreen;
    const far = 4 * (s.hi[0] - s.lo[0] + s.hi[1] - s.lo[1]);
    const r = ballRadius(x, a, b);

    s.region(circlePoints(x, r).map(v3), translucent(ball, 0.18), ball, true, 2);
    const l0 = along(middle, -far), l1 = along(middle, far);
    s.line(v3(l0), v3(l1), AFF_COLOR, 2.25, [7, 5]);
    // The part of the line in the ball, as a wide band behind C, so that the part of it outside C shows.
    s.line(v3(along(x, -r)), v3(along(x, r)), translucent(ball, 0.6), 9);
    s.line(v3(a), v3(b), OKABE_ITO.blue, 3);
    for (const end of [a, b]) s.dot(v3(end), 3.5, OKABE_ITO.blue);
    s.dot(v3(x), DOT, OKABE_ITO.blue);

    // The boxes come before the labels, which keep clear of them.
    showCalc(env, [`B(\\vect{x}, r) \\cap \\operatorname{aff} C ${atEnd ? "\\not\\subseteq C \\text{ for every }" : "\\subseteq C \\text{ for some }"} r > 0`]);
    const X = texHTML(env, "\\vect{x}"), C = texHTML(env, "C");
    showReadout(env, `${X} is ${atEnd ? "not " : ""}in the relative interior of ${C}`, "bottom-right", { accent: ball });
    // On one line on a narrow screen too, where a second line would cover the ball at the lower end of C.
    env.readout.style.whiteSpace = "nowrap";
    env.readout.style.fontSize = s.width < NARROW ? "0.9em" : "";
    // Above the verdict, since the line runs through the other two corners.
    const instruction = showInstructionBox(env, dragged ? "" : `Drag ${X}`, "bottom-right");
    instruction.style.marginBottom = `${env.readout.offsetHeight + 8}px`;

    // Labels keep off the line and the dot.
    const [ax, ay] = s.project(v3(l0)), [bx, by] = s.project(v3(l1)), [sx, sy] = s.project(v3(x));
    s.avoidSegment(ax, ay, bx, by);
    s.avoidSegment(sx - DOT, sy, sx + DOT, sy);
    const font = labelFont(s);
    const onLine = (q: Pt, side: 1 | -1): [number, number, number, number][] => {
      const [px, py] = s.project(v3(q));
      // Perpendicular to the line, above it (side 1) or below it.
      return [[px, py, -side * u[1], -side * u[0]]];
    };
    s.labelAway(tex("\\vect{x}"), [...onLine(x, -1), ...pointAnchors(sx, sy)], OKABE_ITO.blue, font, pointGap(s, DOT));
    // Below the ball, or above it where a box is in the way (on a narrow screen).
    for (const box of [env.calc, env.readout, instruction]) {
      const { offsetLeft: left, offsetTop: top, offsetWidth: w, offsetHeight: h } = box;
      if (w) for (const y of [top, top + h / 2, top + h]) s.avoidSegment(left, y, left + w, y);
    }
    const [tx, ty] = s.project(v3([x[0], x[1] + r])), [ux, uy] = s.project(v3([x[0], x[1] - r]));
    s.labelAway(tex("B(\\vect{x}, r)"), [[ux, uy, 0, 1], [tx, ty, 0, -1], ...anchorsAround(tx, ty)], ball, font, 6);
    // Along C, clear of the ball.
    for (const t of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const w = r * Math.sqrt(1 - t * t), y = x[1] + r * t;
      const [x0, y0] = s.project(v3([x[0] - w, y])), [x1, y1] = s.project(v3([x[0] + w, y]));
      s.avoidSegment(x0, y0, x1, y1);
    }
    s.labelAway(tex("C"), [0.2, 0.5, 0.65].flatMap(t => onLine(along(a, t * length), 1)), OKABE_ITO.blue, font, 7);
    s.labelAway(tex("\\operatorname{aff} C"), onLine(along(middle, affLabelAt), -1), AFF_COLOR, font, 7);
    s.finish();
  };
};
