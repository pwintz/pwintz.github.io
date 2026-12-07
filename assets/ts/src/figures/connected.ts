// ╭───────────────────────────────────────────────────────────────╮
// │            A shape in pieces: connected or not                  │
// ╰───────────────────────────────────────────────────────────────╯
// A shape made of round pieces that the reader drags around. Pieces that overlap, or come within a short gap of each
// other, merge into one piece through a smooth neck, like drops of water (the metaballs of the Dating Simulator tool,
// assets/ts/src/stable_pairing.ts), and each piece of the shape has its own color. A box in a corner says whether the
// shape is connected (all one piece) or how many pieces it has. With `simply`, the box also says whether the shape is
// simply connected (one piece with no holes), and the holes, the places outside the shape that a loop in the shape
// goes around, are shaded.
//
// Params:
//   disks:  [[x, y], ...], the centers of the round pieces, in a view about 8 units across (default: four pieces, two
//           of them merged).
//   simply: true to show whether the shape is simply connected, and its holes (default: false).
//   components: true to say "set" and "component" in the box, the technical terms, instead of "shape" and "piece"
//               (default: false).

import { OKABE_ITO } from "../common/scene3d";
import { enableDrag } from "../common/drag_points";
import { Pt } from "./geometry";
import { Widget, showKey, showReadout } from "./widget";

/** The radius of each round piece, and how close two pieces must come (between their edges) to merge. */
export const RADIUS = 0.75;
export const GAP = 0.45;

/**
 * The piece of the shape that each disk belongs to, numbered 0, 1, 2, … in the order of the first disk of each piece:
 * two disks are in one piece when a chain of disks joins them, each within `join` (center to center) of the next.
 */
export function pieces(centers: Pt[], join: number): number[] {
  const parent = centers.map((_, i) => i);
  const root = (i: number): number => (parent[i] === i ? i : (parent[i] = root(parent[i])));
  for (let i = 0; i < centers.length; i++) {
    for (let j = i + 1; j < centers.length; j++) {
      if (Math.hypot(centers[i][0] - centers[j][0], centers[i][1] - centers[j][1]) < join) parent[root(j)] = root(i);
    }
  }
  const numbers = new Map<number, number>();
  return centers.map((_, i) => {
    const r = root(i);
    if (!numbers.has(r)) numbers.set(r, numbers.size);
    return numbers.get(r)!;
  });
}

/**
 * The holes of a shape drawn as a mask of w × h pixels (nonzero where the shape is): the pieces of the background, made
 * of pixels joined through their sides, that don't reach the edge of the mask. Returns how many there are, and, for
 * each pixel, the number (1, 2, …) of the hole it is in, or 0.
 */
export function findHoles(mask: Uint8Array, w: number, h: number): { count: number; hole: Int32Array } {
  // −1 marks background that reaches the edge, found by filling from every background pixel on the edge.
  const hole = new Int32Array(w * h);
  const stack: number[] = [];
  const fill = (startAt: number, mark: number) => {
    stack.push(startAt);
    hole[startAt] = mark;
    while (stack.length) {
      const k = stack.pop()!;
      const x = k % w, y = (k - x) / w;
      for (const n of [x > 0 ? k - 1 : -1, x < w - 1 ? k + 1 : -1, y > 0 ? k - w : -1, y < h - 1 ? k + w : -1]) {
        if (n >= 0 && !mask[n] && hole[n] === 0) { hole[n] = mark; stack.push(n); }
      }
    }
  };
  for (let x = 0; x < w; x++) for (const k of [x, (h - 1) * w + x]) if (!mask[k] && hole[k] === 0) fill(k, -1);
  for (let y = 0; y < h; y++) for (const k of [y * w, y * w + w - 1]) if (!mask[k] && hole[k] === 0) fill(k, -1);
  let count = 0;
  for (let k = 0; k < w * h; k++) if (!mask[k] && hole[k] === 0) fill(k, ++count);
  for (let k = 0; k < w * h; k++) if (hole[k] < 0) hole[k] = 0;
  return { count, hole };
}

/** The shading of the holes, and the scale (canvas pixels per mask pixel) at which the shape is tested for them. */
const HOLE_SHADE: [number, number, number, number] = [213, 94, 0, 70];
const MASK_SCALE = 2;

const COLORS = [OKABE_ITO.blue, OKABE_ITO.orange, OKABE_ITO.bluishGreen, OKABE_ITO.reddishPurple, OKABE_ITO.skyBlue, OKABE_ITO.vermillion];

/**
 * Fills the neck that joins two circles of radius r, so that, with the circles, they look like two merging drops
 * (after Hiroyuki Sato's construction of 2D metaballs, as in stable_pairing.ts). Each side of the neck is a cubic
 * Bézier curve that leaves each circle along its tangent.
 */
function neck(ctx: CanvasRenderingContext2D, [x1, y1]: Pt, [x2, y2]: Pt, r: number, fill: string, spread = 0.5): void {
  const d = Math.hypot(x2 - x1, y2 - y1);
  if (d > 6 * r || d < 1e-6) return;
  const u = d < 2 * r ? Math.acos(d / (2 * r)) : 0;
  const base = Math.atan2(y2 - y1, x2 - x1);
  const maxSpread = Math.PI / 2;
  const a1 = base + u + (maxSpread - u) * spread;
  const a2 = base - u - (maxSpread - u) * spread;
  const a3 = base + Math.PI - u - (Math.PI - u - maxSpread) * spread;
  const a4 = base - Math.PI + u + (Math.PI - u - maxSpread) * spread;
  const at = (x: number, y: number, a: number, len: number): Pt => [x + len * Math.cos(a), y + len * Math.sin(a)];
  const p1 = at(x1, y1, a1, r), p2 = at(x1, y1, a2, r), p3 = at(x2, y2, a3, r), p4 = at(x2, y2, a4, r);
  const h = Math.min(spread * 2.4, Math.hypot(p3[0] - p1[0], p3[1] - p1[1]) / (2 * r)) * Math.min(1, d / r) * r;
  const h1 = at(p1[0], p1[1], a1 - Math.PI / 2, h), h2 = at(p2[0], p2[1], a2 + Math.PI / 2, h);
  const h3 = at(p3[0], p3[1], a3 + Math.PI / 2, h), h4 = at(p4[0], p4[1], a4 - Math.PI / 2, h);
  ctx.beginPath();
  ctx.moveTo(...p1);
  ctx.bezierCurveTo(...h1, ...h3, ...p3);
  ctx.lineTo(...p4);
  ctx.bezierCurveTo(...h4, ...h2, ...p2);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export const connected: Widget = env => {
  const centers: Pt[] = ((env.params.disks as Pt[] | undefined) ?? [[-2.2, 0.8], [-1.2, 0.3], [1.4, 1.1], [1.3, -1.4]]).map(([x, y]): Pt => [x, y]);
  const join = 2 * RADIUS + GAP;
  const simply = env.params.simply === true;
  const piece = env.params.components === true ? "component" : "piece";
  const shape = env.params.components === true ? "set" : "shape";
  const s = env.scene;
  // The shape drawn in one color at a lower resolution, to find its holes.
  const maskCanvas = document.createElement("canvas");
  enableDrag<number>(env.canvas, {
    pick: (x, y) => {
      // The disk under the pointer (the last drawn, which is on top).
      for (let i = centers.length - 1; i >= 0; i--) {
        const [px, py] = s.project([centers[i][0], centers[i][1], 0]);
        if (Math.hypot(x - px, y - py) <= RADIUS * s.pxPerUnit + 4) return i;
      }
      return null;
    },
    move: (i, x, y) => {
      const [wx, wy] = s.unproject2D(x, y);
      // Inside the view, so that a piece can't be lost off the edge.
      centers[i] = [Math.max(s.lo[0] + RADIUS, Math.min(s.hi[0] - RADIUS, wx)), Math.max(s.lo[1] + RADIUS, Math.min(s.hi[1] - RADIUS, wy))];
      env.redraw();
    },
  });

  return () => {
    // The shape is centered below the box in the corner, so that the box covers none of it.
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 2.9, avoid: env.key, avoidBelow: true });
    const ctx = s.ctx;
    const which = pieces(centers, join);
    const count = Math.max(0, ...which) + 1;
    const r = RADIUS * s.pxPerUnit;
    // Each piece keeps the color of its first disk, so that a piece's color stays put when other pieces merge.
    const first = which.map(k => which.indexOf(k));
    const color = (i: number) => COLORS[first[i] % COLORS.length];
    const px = centers.map(([x, y]): Pt => { const [a, b] = s.project([x, y, 0]); return [a, b]; });
    // The necks first, then the disks over them, each in the color of its piece.
    for (let i = 0; i < centers.length; i++) {
      for (let j = i + 1; j < centers.length; j++) {
        if (Math.hypot(centers[i][0] - centers[j][0], centers[i][1] - centers[j][1]) < join) neck(ctx, px[i], px[j], r, color(i));
      }
    }
    px.forEach(([x, y], i) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = color(i);
      ctx.fill();
    });
    let holes = 0;
    if (simply) {
      // The shape in black on a clear canvas, read back as a mask; the holes are then shaded on the figure.
      const w = Math.max(1, Math.ceil(s.width / MASK_SCALE)), h = Math.max(1, Math.ceil(s.height / MASK_SCALE));
      maskCanvas.width = w;
      maskCanvas.height = h;
      const mctx = maskCanvas.getContext("2d", { willReadFrequently: true })!;
      mctx.setTransform(1 / MASK_SCALE, 0, 0, 1 / MASK_SCALE, 0, 0);
      for (let i = 0; i < centers.length; i++) {
        for (let j = i + 1; j < centers.length; j++) {
          if (Math.hypot(centers[i][0] - centers[j][0], centers[i][1] - centers[j][1]) < join) neck(mctx, px[i], px[j], r, "#000");
        }
      }
      mctx.fillStyle = "#000";
      for (const [x, y] of px) {
        mctx.beginPath();
        mctx.arc(x, y, r, 0, 2 * Math.PI);
        mctx.fill();
      }
      const image = mctx.getImageData(0, 0, w, h);
      const mask = new Uint8Array(w * h);
      for (let k = 0; k < w * h; k++) mask[k] = image.data[4 * k + 3] > 127 ? 1 : 0;
      const found = findHoles(mask, w, h);
      holes = found.count;
      for (let k = 0; k < w * h; k++) {
        if (found.hole[k]) image.data.set(HOLE_SHADE, 4 * k);
        else image.data[4 * k + 3] = 0;
      }
      mctx.putImageData(image, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(maskCanvas, 0, 0, w * MASK_SCALE, h * MASK_SCALE);
      ctx.restore();
    }
    s.finish();
    const entries = [count === 1
      ? { symbol: "✓", color: OKABE_ITO.bluishGreen, label: `Connected: the ${shape} is one ${piece}.` }
      : { symbol: "✗", color: OKABE_ITO.vermillion, label: `Not connected: the ${shape} has ${count} ${piece}s.` }];
    if (simply) {
      entries.push(count === 1 && holes === 0
        ? { symbol: "✓", color: OKABE_ITO.bluishGreen, label: `Simply connected: the ${shape} is one ${piece} with no holes.` }
        : count > 1
          ? { symbol: "✗", color: OKABE_ITO.vermillion, label: `Not simply connected: the ${shape} is not one ${piece}.` }
          : { symbol: "✗", color: OKABE_ITO.vermillion, label: `Not simply connected: the ${shape} has ${holes === 1 ? "a hole" : `${holes} holes`} (shaded).` });
    }
    showKey(env, entries, "top-left");
    showReadout(env, "");
  };
};
