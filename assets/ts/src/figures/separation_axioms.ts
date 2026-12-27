// ╭───────────────────────────────────────────────────────────────╮
// │        Separation axioms: T₁, Hausdorff, regular, normal        │
// ╰───────────────────────────────────────────────────────────────╯
// Two objects (points or closed sets) and open sets U and V that separate them. In the plane, the reader drags the
// objects, and U and V change so that they separate the objects, unless the objects intersect. In a space that fails the axiom, the figure
// shows why no open sets work. The four axioms share one look: the objects in black, U in blue, V in orange, and dashed
// edges for open sets.
//
// Params:
//   axiom: "t1" (points x and y, and an open set V that contains y and not x, so that {x} is closed),
//          "hausdorff" (default; points x and y), "regular" (a point x and a closed set C), or
//          "normal" (closed sets A and B). Or "none", for examples: the open sets of the space, with nothing to
//          separate (for "sorgenfrey", "k-topology", and "two-origins").
//   space: "plane" (default), "sierpinski" (for t1: the points 0 and 1 with all of the open sets, and a menu or a click to choose x), or
//          one of these for the other axioms: "sorgenfrey" (the Sorgenfrey plane; not for normal, where the closed
//          sets that can't be separated can't be drawn), "k-topology" (the reals with the K-topology), or
//          "two-origins" (the line with two origins).
//   grid:  true for a grid and axes in the plane (default false: the axioms do not use coordinates).

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO, SUM_VIOLET, Vec3 } from "../common/scene3d";
import { Blob, Pt, blobBoundary, circlePoints, distanceToBoundary, pointInPolygon, translate } from "./geometry";
import {
  FigureEnv, Widget, addSelect, anchorsAround, beginPlane, labelFont, mathLabel, pointAnchors, pointGap, showKey, sideAnchors, texColor, texHTML,
} from "./widget";

export type Axiom = "t1" | "hausdorff" | "regular" | "normal";

const BLUE = { stroke: OKABE_ITO.blue, fill: "rgba(0, 114, 178, 0.14)" };
const ORANGE = { stroke: OKABE_ITO.vermillion, fill: "rgba(213, 94, 0, 0.13)" };
const GRAY = "#5f6368";
const INK = "#1f2328";
// The closed sets that are separated, which are not in the colors of the open sets around them.
const CLOSED_FILL = "rgba(0, 0, 0, 0.22)";
const DOT = 5.5;

const v3 = ([x, y]: Pt): Vec3 => [x, y, 0];
const label = (tex: string) => ({ text: tex.replace(/[\\{}]/g, ""), tex });

// ── Geometry ──

/** A point, or a convex closed set given by its boundary around (0, 0), placed at `at`. */
export interface Placed { at: Pt; shape: Pt[] | null }

export const SHAPE_1: Pt[] = blobBoundary({ center: [0, 0], radius: 0.52, wobble: [[2, 0.06, 0.6], [3, 0.012, 1]] } satisfies Blob);
export const SHAPE_2: Pt[] = blobBoundary({ center: [0, 0], radius: 0.5, wobble: [[2, 0.07, 2.4], [3, 0.01, 0]] } satisfies Blob);

/** How near two points come, in pixels, before the one that is dragged snaps onto the other. */
const SNAP = 10;

const outline = (p: Placed): Pt[] | null => p.shape && translate(p.shape, p.at[0], p.at[1]);

/** The distance between two objects: 0 if they intersect. */
export function gapBetween(a: Placed, b: Placed): number {
  const A = outline(a), B = outline(b);
  if (!A && !B) return Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]);
  if (A && B) {
    if (A.some(p => pointInPolygon(p, B)) || B.some(p => pointInPolygon(p, A))) return 0;
    return Math.min(...A.map(p => distanceToBoundary(p, B)), ...B.map(p => distanceToBoundary(p, A)));
  }
  const [p, S] = A ? [b.at, A] : [a.at, B!];
  return pointInPolygon(p, S) ? 0 : distanceToBoundary(p, S);
}

/** The boundary of the set of the points within `r` of the object (for a smooth convex set, its boundary moved out by `r`). */
export function around(p: Placed, r: number): Pt[] {
  const S = outline(p);
  if (!S) return circlePoints(p.at, r);
  const n = S.length;
  return S.map(([x, y], i): Pt => {
    const [px, py] = S[(i + n - 1) % n], [qx, qy] = S[(i + 1) % n];
    const len = Math.hypot(qx - px, qy - py);
    // The boundary is counterclockwise, so the outward normal is the tangent turned clockwise.
    return [x + (r * (qy - py)) / len, y - (r * (qx - px)) / len];
  });
}

/** How far U and V reach from their objects: less than half of the gap, so that U and V are disjoint. */
export const separatingRadius = (gap: number) => Math.min(0.5, 0.42 * gap);

/** How far U and V reach when the objects intersect, so that no open sets separate them. */
const MEETING_RADIUS = 0.12;

/** How far V reaches from y for T₁: less than the distance to x, so that x is not in V. */
export const excludingRadius = (gap: number) => Math.min(0.9, 0.8 * gap);

/** A point of the Sierpiński space {0, 1}. */
export type Point = 0 | 1;

/** All of the open sets of the Sierpiński space. */
export const SIERPINSKI_OPEN_SETS: Point[][] = [[], [1], [0, 1]];

/** The complement of {x} in {0, 1}. */
export const without = (x: Point): Point[] => ([0, 1] as Point[]).filter(p => p !== x);

export const isOpenInSierpinski = (set: Point[]): boolean => SIERPINSKI_OPEN_SETS.some(U => U.join() === set.join());

const setTex = (set: Point[]) => (set.length ? `\\setdef{${set.join(", ")}}` : "\\emptyset");

/** What each axiom separates: the names of its two objects, and whether each is a closed set. */
export const OBJECTS: Record<Axiom, { names: [string, string]; sets: [boolean, boolean] }> = {
  t1: { names: ["x", "y"], sets: [false, false] },
  hausdorff: { names: ["x", "y"], sets: [false, false] },
  regular: { names: ["x", "C"], sets: [false, true] },
  normal: { names: ["A", "B"], sets: [true, true] },
};

/** A key for the dashed loops of T₁'s open sets, with a small loop drawn like them. */
const showOpenKey = (env: FigureEnv, words: string) => showKey(env, [{
  symbol: `<span style="display: inline-block; width: 1.3em; height: 0.8em; border: 2px dashed; border-radius: 50%; background: ${ORANGE.fill}; vertical-align: -0.05em"></span>`,
  color: ORANGE.stroke,
  label: words,
}], "bottom-right");

const ADJECTIVE: Record<Axiom, string> = { t1: "T}_1", hausdorff: "Hausdorff}", regular: "regular}", normal: "normal}" };

/** A line of the calculations, in TeX (in parts, if it can wrap between them), and a warning beside it, in words with $math$, so that a long one wraps. */
export interface Row { tex: string | string[]; warning?: string }

/**
 * The boxes below the drawing, the same for every axiom and space: the calculations, one line for each row, and then
 * whether the space X satisfies the axiom, or another conclusion (`words`, in TeX or in words with $math$). They are each version's own, because the figure's boxes go over the canvas.
 */
function results(env: FigureEnv, axiom: Axiom | null): (rows: Row[], holds: boolean, words?: string) => void {
  const panel = document.createElement("div"), calc = document.createElement("div"), conclusion = document.createElement("div");
  panel.className = "dict-figure__panel is-below";
  calc.className = "dict-figure__box dict-figure__calc";
  conclusion.className = "dict-figure__box dict-figure__readout dict-figure__readout--verdict";
  calc.setAttribute("aria-live", "polite");
  panel.append(calc, conclusion);
  env.canvas.parentElement!.after(panel);
  const write = (box: HTMLElement, html: string) => { if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; } };
  const mixed = (text: string) => text.replace(/\$([^$]+)\$/g, (_, t: string) => texHTML(env, t));
  return (rows, holds, words = "") => {
    // Smaller on a narrow screen, where the longest lines would not fit.
    calc.style.fontSize = env.canvas.clientWidth < NARROW ? "0.9em" : "";
    write(calc, rows.map(({ tex, warning }) => {
      const beside = warning ? `<span style="color: ${DARK_RED}">⚠ ${mixed(warning)}</span>` : "";
      return `<div style="display: flex; flex-wrap: wrap; column-gap: 1.5em"><span>${[tex].flat().map(t => texHTML(env, t)).join(" ")}</span>${beside}</div>`;
    }).join(""));
    conclusion.style.setProperty("--readout-accent", holds ? OKABE_ITO.bluishGreen : DARK_RED);
    write(conclusion, words.includes("$") ? mixed(words)
      : texHTML(env, axiom ? `X \\text{ is ${holds ? "" : "not "}${ADJECTIVE[axiom]}` : words));
  };
}

/** The names of U and V in their colors. */
const OPEN_TEX = [texColor(BLUE.stroke, "U"), texColor(ORANGE.stroke, "V")];

/** Whether U and V meet, in TeX. */
const meetTex = (meet: boolean) => (meet ? texColor(DARK_RED, "U \\cap V \\neq \\emptyset") : "U \\cap V = \\emptyset");

/** The set of the points of the plane within `r` of a point or a closed set, in TeX. */
export const nearTex = (name: string, isSet: boolean, r: number) =>
  `\\setdef{p \\in \\reals^2 \\suchthat ${isSet ? `\\operatorname{dist}(p, ${name})` : `\\norm{p - ${name}}`} < ${r.toFixed(2)}}`;

/** The width of the canvas, in pixels, below which it is square, so that the drawing has room. */
const NARROW = 440;

/** An instruction over the top right corner (hidden if it is empty), in a box of this version's own. */
function instruct(env: FigureEnv): (html: string) => void {
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__readout dict-figure__readout--instruction";
  box.dataset.corner = "top-right";
  env.canvas.parentElement!.append(box);
  return html => {
    box.hidden = html === "";
    if (box.innerHTML !== html) box.innerHTML = html;
  };
}

/**
 * Anchors for the name of an open set, just outside its edge all the way around, the nearest to the edge's corner in
 * the direction `toward` first, without those where the name would leave the canvas. Outside the open set, its name
 * can't cover the point or closed set in it.
 */
function outsideAnchors(env: FigureEnv, edge: Pt[], toward: Pt): [number, number, number, number][] {
  const s = env.scene, n = edge.length;
  const far = ([x, y]: Pt) => toward[0] * x + toward[1] * y;
  const best = edge.reduce((a, b) => (far(b) > far(a) ? b : a));
  const all = edge.map((p, i) => {
    const [ax, ay] = edge[(i + n - 1) % n], [bx, by] = edge[(i + 1) % n];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const [x, y] = s.project(v3(p));
    // The edge is counterclockwise, so its outward normal is its tangent turned clockwise (and y points down here).
    const anchor: [number, number, number, number] = [x, y, (by - ay) / len, (bx - ax) / len];
    return { anchor, away: Math.hypot(p[0] - best[0], p[1] - best[1]) };
  }).sort((a, b) => a.away - b.away).map(a => a.anchor);
  const room = all.filter(([x, y, ux, uy]) => {
    const cx = x + 16 * ux, cy = y + 16 * uy;
    return cx > 14 && cx < s.width - 14 && cy > 14 && cy < s.height - 14;
  });
  return room.length ? room : all;
}

/** Shades the part inside both of two closed curves, where U and V meet, in dark red. */
function shadeOverlap(env: FigureEnv, a: Pt[], b: Pt[]): void {
  const s = env.scene, ctx = s.ctx;
  const trace = (edge: Pt[]) => {
    ctx.beginPath();
    edge.forEach((p, k) => { const [x, y] = s.project(v3(p)); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.closePath();
  };
  ctx.save();
  trace(a);
  ctx.clip();
  trace(b);
  ctx.fillStyle = "rgba(178, 24, 43, 0.5)";
  ctx.fill();
  ctx.restore();
}

/** Keeps labels off a closed curve. */
function avoidCurve(env: FigureEnv, curve: Pt[]): void {
  const at = curve.map(p => env.scene.project(v3(p)));
  at.forEach(([x, y], i) => { const [u, v] = at[(i + 1) % at.length]; env.scene.avoidSegment(x, y, u, v); });
}

/** Lets the reader drag two points or closed sets, onto each other too. Returns whether the reader has dragged one yet. */
function dragObjects(env: FigureEnv, objects: [Placed, Placed]): () => boolean {
  let grab: Pt = [0, 0], dragged = false;
  enableDrag<0 | 1>(env.canvas, {
    pick: (px, py) => {
      const p = env.scene.unproject2D(px, py);
      for (const i of [0, 1] as const) {
        const o = objects[i], S = outline(o);
        const [sx, sy] = env.scene.project(v3(o.at));
        if (S ? pointInPolygon(p, S) : Math.hypot(px - sx, py - sy) < 18) {
          grab = [o.at[0] - p[0], o.at[1] - p[1]];
          return i;
        }
      }
      return null;
    },
    move: (i, px, py) => {
      dragged = true;
      const s = env.scene, o = objects[i], p = s.unproject2D(px, py);
      // Room for the whole object inside the view.
      const m = o.shape ? 0.62 : 12 / s.pxPerUnit;
      const inside = ([x, y]: Pt): Pt => [Math.min(s.hi[0] - m, Math.max(s.lo[0] + m, x)), Math.min(s.hi[1] - m, Math.max(s.lo[1] + m, y))];
      // An object can be moved onto the other one, and then a warning says that the axiom doesn't apply. Two points
      // would hardly ever be moved to exactly the same place, so a point near the other one snaps onto it.
      const to = inside([p[0] + grab[0], p[1] + grab[1]]), other = objects[1 - i];
      const snaps = !o.shape && !other.shape && Math.hypot(to[0] - other.at[0], to[1] - other.at[1]) < SNAP / s.pxPerUnit;
      o.at = snaps ? [...other.at] : to;
      env.redraw();
    },
  });
  return () => dragged;
}

// ── The plane ──

function plane(env: FigureEnv, axiom: Axiom): () => void {
  const { names, sets } = OBJECTS[axiom];
  const objects: [Placed, Placed] = [
    { at: [-0.95, -0.2], shape: sets[0] ? SHAPE_1 : null },
    { at: [0.95, 0.1], shape: sets[1] ? SHAPE_2 : null },
  ];
  const instruction = instruct(env), show = results(env, axiom);
  const dragged = dragObjects(env, objects);

  return () => {
    const s = env.scene;
    beginPlane({ ...env, params: { ...env.params, grid: env.params.grid === true } }, [0, 0], 1.6);
    const gap = gapBetween(objects[0], objects[1]);
    const r = gap === 0 ? MEETING_RADIUS : axiom === "t1" ? excludingRadius(gap) : separatingRadius(gap);
    const shown = ([0, 1] as const).filter(i => axiom !== "t1" || i === 1);
    const edges = shown.map(i => around(objects[i], r));
    shown.forEach((i, k) => {
      const c = i === 0 ? BLUE : ORANGE;
      s.region(edges[k].map(v3), c.fill, c.stroke, true);
    });
    if (gap === 0 && edges.length === 2) shadeOverlap(env, edges[0], edges[1]);
    ([0, 1] as const).forEach(i => {
      const o = objects[i], S = outline(o);
      const [sx, sy] = s.project(v3(o.at));
      if (S) {
        s.region(S.map(v3), CLOSED_FILL, INK, false);
        s.labelAway(label(names[i]), sideAnchors(sx, sy, "center"), INK, labelFont(s), 0);
      } else {
        s.dot(v3(o.at), DOT, INK);
        s.labelAway(label(names[i]), pointAnchors(sx, sy), INK, labelFont(s), pointGap(s, DOT));
        s.avoidSegment(sx - DOT, sy, sx + DOT, sy);
      }
    });
    // The open sets' names, on the sides away from each other.
    edges.forEach(edge => avoidCurve(env, edge));
    shown.forEach((i, k) => {
      s.labelAway(label(i === 0 ? "U" : "V"), outsideAnchors(env, edges[k], [i === 0 ? -1 : 1, 1]), (i === 0 ? BLUE : ORANGE).stroke, labelFont(s), 5);
    });
    s.finish();
    const near = (i: 0 | 1): Row => ({ tex: `${OPEN_TEX[i]} = ${nearTex(names[i], sets[i], r)}` });
    // The assumption of the axiom that the objects break, if they intersect.
    const broken = gap > 0 ? ""
      : sets[0] ? `$${names[0]}$ and $${names[1]}$ are not disjoint`
      : sets[1] ? `$${names[0]} \\in ${names[1]}$`
      : `$${names[0]}$ and $${names[1]}$ are not distinct`;
    show(axiom === "t1"
      ? [near(1), { tex: "x \\notin V \\text{ for every } y \\neq x", warning: broken }, { tex: "X \\setdiff \\setdef{x} \\text{ is open, so } \\setdef{x} \\text{ is closed}" }]
      : [near(0), near(1), { tex: meetTex(gap === 0), warning: broken }], true);
    instruction(dragged() ? "" : `Drag ${texHTML(env, names[0])} and ${texHTML(env, names[1])}`);
  };
}

// ── The Sorgenfrey plane ──

/** The square [p₁, p₁ + side) × [p₂, p₂ + side), counterclockwise from p, with enough points on each edge to test it. */
export function halfOpenSquare([x, y]: Pt, side: number, perEdge = 1): Pt[] {
  const corners: Pt[] = [[x, y], [x + side, y], [x + side, y + side], [x, y + side]];
  return corners.flatMap(([ax, ay], i) => {
    const [bx, by] = corners[(i + 1) % 4];
    return Array.from({ length: perEdge }, (_, k): Pt => [ax + ((bx - ax) * k) / perEdge, ay + ((by - ay) * k) / perEdge]);
  });
}

/** Rounds down to two decimals, or to one significant digit below 0.01, so that the number shown is the one drawn. */
export const roundDown = (v: number): number => {
  const unit = v >= 0.01 ? 0.01 : 10 ** Math.floor(Math.log10(v));
  return Math.floor(v / unit + 1e-9) * unit;
};
const sideTex = (v: number) => (v >= 0.01 ? v.toFixed(2) : String(Number(v.toPrecision(1))));

/** The sides of disjoint squares at two distinct points: at most the larger of the horizontal and vertical distances. */
export const disjointSide = (p: Pt, q: Pt): number =>
  roundDown(Math.min(0.7, 0.85 * Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]))));

/** The side of a square at p, which is not in the closed set, that contains no points of the closed set. */
export function missingSide(p: Pt, closed: Pt[]): number {
  const misses = (side: number) => {
    const square = halfOpenSquare(p, side, 24);
    return !square.some(q => pointInPolygon(q, closed)) && !closed.some(q => pointInPolygon(q, square));
  };
  let side = 0.7;
  while (side > 1e-4 && !misses(side)) side *= 0.96;
  return roundDown(0.9 * side);
}

function sorgenfrey(env: FigureEnv, axiom: Axiom): () => void {
  const { names, sets } = OBJECTS[axiom];
  const objects: [Placed, Placed] = [{ at: [-1.1, -0.35], shape: null }, { at: [0.6, 0.1], shape: sets[1] ? SHAPE_2 : null }];
  const instruction = instruct(env), show = results(env, axiom);
  const dragged = dragObjects(env, objects);

  /** A square with its left and bottom edges, which are in it, solid, and the other two dashed. */
  const drawSquare = (p: Pt, side: number, c: typeof BLUE) => {
    const s = env.scene, [a, b, d, e] = halfOpenSquare(p, side).map(v3);
    s.region([a, b, d, e], c.fill, "rgba(0, 0, 0, 0)", false);
    s.line(e, a, c.stroke, 2.5);
    s.line(a, b, c.stroke, 2.5);
    s.line(b, d, c.stroke, 1.75, [6, 4]);
    s.line(d, e, c.stroke, 1.75, [6, 4]);
  };

  return () => {
    const s = env.scene, [first, second] = objects, C = outline(second);
    beginPlane({ ...env, params: { ...env.params, grid: env.params.grid === true } }, [0, 0], 1.6);
    const broken = gapBetween(first, second) === 0;
    const side = broken ? 0.4 : C ? missingSide(first.at, C) : disjointSide(first.at, second.at);
    const square = halfOpenSquare(first.at, side);
    if (C) {
      // V is everything outside of the square.
      const ctx = s.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, s.width, s.height);
      square.forEach((p, k) => { const [x, y] = s.project(v3(p)); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.closePath();
      ctx.fillStyle = ORANGE.fill;
      ctx.fill("evenodd");
      ctx.restore();
      const [cx, cy] = s.project(v3(second.at));
      s.region(C.map(v3), CLOSED_FILL, INK, false);
      s.labelAway(label(names[1]), sideAnchors(cx, cy, "center"), INK, labelFont(s), 0);
    } else {
      drawSquare(second.at, side, ORANGE);
    }
    drawSquare(first.at, side, BLUE);
    if (broken && !C) shadeOverlap(env, square, halfOpenSquare(second.at, side));
    objects.forEach((o, i) => {
      if (o.shape) return;
      const [x, y] = s.project(v3(o.at));
      s.dot(v3(o.at), DOT, INK);
      s.labelAway(label(names[i]), [225, 180, 270].map((deg): [number, number, number, number] => {
        const t = (deg * Math.PI) / 180;
        return [x, y, Math.cos(t), -Math.sin(t)];
      }), INK, labelFont(s), pointGap(s, DOT));
      avoidCurve(env, halfOpenSquare(o.at, side));
    });
    if (C) avoidCurve(env, C);
    s.labelAway(label("U"), outsideAnchors(env, halfOpenSquare(first.at, side, 24), [-0.2, 1]), BLUE.stroke, labelFont(s), 5);
    if (C) {
      const corners: [number, number, number, number][] = [[s.width - 22, s.height - 20, 0, 0], [22, s.height - 20, 0, 0], [22, 20, 0, 0]];
      s.labelAway(label("V"), corners, ORANGE.stroke, labelFont(s), 0);
    } else {
      s.labelAway(label("V"), outsideAnchors(env, halfOpenSquare(second.at, side, 24), [1, 0.2]), ORANGE.stroke, labelFont(s), 5);
    }
    s.finish();
    const squareTex = (i: 0 | 1, name: string) => [1, 2].map(k => `${k === 1 ? `${OPEN_TEX[i]} =` : "\\times"} [${name}_${k}, ${name}_${k} + ${sideTex(side)})`);
    show([
      { tex: squareTex(0, names[0]) },
      C ? { tex: `${OPEN_TEX[1]} = X \\setdiff U`, warning: broken ? `$x \\in C$, so $C \\not\\subseteq V$` : "" }
        : { tex: squareTex(1, names[1]) },
      { tex: meetTex(broken && !C), warning: broken && !C ? "$x$ and $y$ are not distinct" : "" },
    ], true);
    instruction(dragged() ? "" : `Drag ${texHTML(env, names[0])} and ${texHTML(env, names[1])}`);
  };
}

// ── The K-topology ──

/** The interval of V around 1/n is (1/n − r/n², 1/n + r/n²). The intervals are disjoint for r up to MAX_V. */
export const MAX_V = 0.4;
const MAX_U = 0.55;

export const intervalOfV = (n: number, r: number): [number, number] => [1 / n - r / n ** 2, 1 / n + r / n ** 2];

/** The least n such that 1/n is in (−a, a), so that (−a, a) \ K meets every open set that contains 1/n, or null if a is 0. */
export const firstInside = (a: number): number | null => (a > 0 ? Math.floor(1 / a + 1e-9) + 1 : null);

/** The set K has its own color, different from U, V, and their overlap. */
const K_COLOR = SUM_VIOLET;
const K_TEX = texColor(K_COLOR, "K");

/** The real line with the points of K, from about −0.6 to 1.44. */
function kLine(env: FigureEnv) {
  const unit = () => env.scene.hi[0] / 1.02;
  const toX = (t: number) => (t - 0.42) * unit();
  const toT = (x: number) => x / unit() + 0.42;
  // How far apart the points 1/n are, in pixels.
  const spacing = (n: number) => (unit() * env.scene.pxPerUnit) / (n * (n + 1));
  return {
    unit, toX, toT,
    /** White cuts through a band from a to b, because the points of K are not in the set. */
    cutOutK(a: number, b: number, y: number, h: number) {
      for (let n = 1; spacing(n) > 7; n++) {
        if (a < 1 / n && 1 / n < b) env.scene.line([toX(1 / n), y - h, 0], [toX(1 / n), y + h, 0], "#fff", 2.5);
      }
    },
    /** The line, its name, and the points of K, smaller where they are close to each other. */
    draw(y: number, size: number) {
      const s = env.scene;
      s.line([-s.hi[0], y, 0], [s.hi[0], y, 0], INK, 1.5);
      for (let n = 1; n <= 300; n++) s.dot([toX(1 / n), y, 0], Math.max(0.8, Math.min(size, spacing(n) / 2.6)), K_COLOR);
      const [px, py] = s.project([s.hi[0], y, 0]);
      s.labelAway(label("\\reals"), [[px - 14, py, 0, -1]], INK, labelFont(s), 5);
    },
    /** What K is, in its color, below the line. */
    labelK(names: string, y: number) {
      const s = env.scene, [px, py] = s.project([toX(0.55), y, 0]);
      s.labelAway(label(`${names} = \\setdef{1, 1/2, 1/3, \\dots}`), [[px, py, 0, 1]], K_COLOR, labelFont(s), 0);
    },
  };
}

function kTopology(env: FigureEnv, axiom: Axiom): () => void {
  const { names, sets } = OBJECTS[axiom];
  const instruction = instruct(env), show = results(env, axiom);
  const twoPoints = !sets[1];
  const U_HEIGHT = 0.55, V_HEIGHT = 0.36;
  // For the Hausdorff axiom, the points x and y. Otherwise, U = (−a, a) \ K, and r gives the intervals of V.
  const at: [number, number] = [0, 0.5];
  let a = 0.4, r = 0.2, dragged = false;

  const line = kLine(env), { unit, toX, toT } = line;
  const px = (t: number) => env.scene.project([toX(t), 0, 0])[0];
  const round = (v: number) => Math.round(100 * v) / 100;

  enableDrag<number>(env.canvas, {
    pick: (x, y) => {
      const [, lineY] = env.scene.project([0, 0, 0]);
      if (Math.abs(y - lineY) > (U_HEIGHT + 0.1) * env.scene.pxPerUnit) return null;
      const targets = twoPoints ? at : [-a, a, 1 - r, 1 + r];
      const near = targets.map((t, i) => ({ i, d: Math.abs(px(t) - x) })).sort((p, q) => p.d - q.d)[0];
      return near.d < 16 ? near.i : null;
    },
    move: (i, x, y) => {
      dragged = true;
      const t = toT(env.scene.unproject2D(x, y)[0]);
      if (twoPoints) {
        const other = at[1 - i], to = round(Math.max(-0.5, Math.min(1.35, t)));
        at[i] = Math.abs(to - other) < Math.max(0.02, SNAP / (unit() * env.scene.pxPerUnit)) ? other : to;
      } else if (i < 2) {
        // At 0, U is empty, and a warning says that it doesn't contain 0.
        const to = round(Math.min(MAX_U, Math.max(0, i === 0 ? -t : t)));
        a = to < 0.04 ? 0 : to;
      } else {
        // At 0, V is only K, and a warning says that it is not open.
        const to = round(Math.min(MAX_V, Math.max(0, i === 2 ? 1 - t : t - 1)));
        r = to < 0.03 ? 0 : to;
      }
      env.redraw();
    },
  });

  const band = (lo: number, hi: number, h: number): Pt[] => [[toX(lo), -h], [toX(hi), -h], [toX(hi), h], [toX(lo), h]];

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1.6 });
    const ctx = s.ctx;
    const [, lineY] = s.project([0, 0, 0]);
    const pxUnit = unit() * s.pxPerUnit;
    const fillBand = (lo: number, hi: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(px(lo), lineY - h * s.pxPerUnit, (hi - lo) * pxUnit, 2 * h * s.pxPerUnit);
    };
    /** A bar on an edge, which shows that the edge can be dragged. */
    const grip = (t: number, h: number, color: string) => s.line([toX(t), 0.4 * h, 0], [toX(t), 0.8 * h, 0], color, 6);
    const above = (t: number, h: number): [number, number, number, number][] => [[px(t), lineY - h * s.pxPerUnit, 0, -1]];
    let rows: Row[];
    if (twoPoints) {
      const gap = Math.abs(at[0] - at[1]);
      const half = gap === 0 ? 0.1 : Math.min(0.25, Math.floor(50 * gap + 1e-9) / 100);
      const edges = at.map(t => band(t - half, t + half, V_HEIGHT));
      edges.forEach((edge, i) => { const c = i === 0 ? BLUE : ORANGE; s.region(edge.map(v3), c.fill, c.stroke, true); });
      if (gap === 0) shadeOverlap(env, edges[0], edges[1]);
      const left = at[0] <= at[1] ? 0 : 1;
      ([0, 1] as const).forEach(i => {
        const shift = (i === left ? -0.5 : 0.5) * half;
        s.labelAway(label(i === 0 ? "U" : "V"), above(at[i] + shift, V_HEIGHT), (i === 0 ? BLUE : ORANGE).stroke, labelFont(s), 5);
      });
      const interval = (i: 0 | 1) => `(${round(at[i] - half).toFixed(2)}, ${round(at[i] + half).toFixed(2)})`;
      rows = [
        { tex: `${OPEN_TEX[0]} = ${interval(0)}` },
        { tex: `${OPEN_TEX[1]} = ${interval(1)}` },
        { tex: meetTex(gap === 0), warning: gap === 0 ? "$x$ and $y$ are not distinct" : "" },
      ];
    } else {
      if (a > 0) {
        s.region(band(-a, a, U_HEIGHT).map(v3), BLUE.fill, BLUE.stroke, true);
        // The points of K are not in U.
        line.cutOutK(-a, a, 0, U_HEIGHT);
      }
      for (let n = 1; r > 0 && n <= 300; n++) {
        const [lo, hi] = intervalOfV(n, r);
        if ((hi - lo) * pxUnit > 9) s.region(band(lo, hi, V_HEIGHT).map(v3), ORANGE.fill, ORANGE.stroke, true);
        else fillBand(lo, hi, V_HEIGHT, "rgba(213, 94, 0, 0.5)");
        if (lo < a) fillBand(lo, Math.min(hi, a), V_HEIGHT, "rgba(178, 24, 43, 0.5)");
      }
      for (const t of [-a, a]) grip(t, U_HEIGHT, BLUE.stroke);
      for (const t of [1 - r, 1 + r]) grip(t, V_HEIGHT, ORANGE.stroke);
      if (a > 0) s.labelAway(label("U"), above(-a / 2, U_HEIGHT), BLUE.stroke, labelFont(s), 5);
      // V is all of the intervals together, so its name is on more than one of them.
      for (const t of a < 0.45 ? [1, 1 / 2] : [1]) s.labelAway(label("V"), above(t, V_HEIGHT), ORANGE.stroke, labelFont(s), 5);
      const n = firstInside(a), meet = n !== null && r > 0, set = names[0] === "x" ? "\\notin" : "\\not\\subseteq";
      const around1 = (sign: string) => `1/n ${sign} ${r.toFixed(2)}/n^2`;
      rows = [
        { tex: `${OPEN_TEX[0]} = ${a > 0 ? `(-${a.toFixed(2)}, ${a.toFixed(2)}) \\setdiff ${K_TEX}` : "\\emptyset"}`, warning: a > 0 ? "" : `$${names[0]} ${set} U$` },
        {
          tex: r > 0 ? [`${OPEN_TEX[1]} = \\textstyle\\bigcup_{n=1}^{\\infty} (${around1("-")},`, `${around1("+")})`] : `${OPEN_TEX[1]} = ${K_TEX}`,
          warning: r > 0 ? "" : "$V$ is not open because it contains $1$ but not the points of the line near $1$",
        },
        { tex: meet ? [meetTex(true), texColor(DARK_RED, `\\text{because } U \\text{ and } V \\text{ meet near } 1/${n}`)] : meetTex(false) },
      ];
    }

    line.draw(0, twoPoints ? 3.5 : 4.5);
    const below = (t: number): [number, number, number, number][] => [[px(t), lineY, 0, 1]];
    line.labelK(twoPoints ? "K" : `${names[1]} = K`, -0.72);
    if (twoPoints) {
      at.forEach((t, i) => {
        s.dot([toX(t), 0, 0], DOT, INK);
        s.labelAway(label(names[i]), below(t), INK, labelFont(s), pointGap(s, DOT));
      });
    } else {
      s.dot([toX(0), 0, 0], DOT, INK);
      s.labelAway(label(names[0] === "x" ? "x = 0" : `${names[0]} = \\setdef{0}`), below(-0.02), INK, labelFont(s), pointGap(s, DOT));
    }
    s.finish();
    show(rows, twoPoints);
    instruction(dragged ? "" : twoPoints ? `Drag ${texHTML(env, "x")} and ${texHTML(env, "y")}` : `Drag the edges of ${texHTML(env, "U")} and ${texHTML(env, "V")}`);
  };
}

// ── The Sierpiński space ──

function sierpinski(env: FigureEnv): () => void {
  const place = (k: number): Pt => [k === 0 ? -0.8 : 0.8, -0.05];
  let x: Point = 1;
  const menu = addSelect<string>(env, mathLabel("x ="), [["0", "0"], ["1", "1"]], String(x), v => { x = v === "0" ? 0 : 1; });
  // The menu goes beside the buttons that choose the space, above the canvas.
  env.figure.querySelector(".dict-figure__choices")?.append(menu.parentElement!);
  // A click on a point makes it x, too.
  const pointAt = (e: PointerEvent): Point | undefined => {
    const r = env.canvas.getBoundingClientRect();
    return ([0, 1] as const).find(k => {
      const [px, py] = env.scene.project(v3(place(k)));
      return Math.hypot(e.clientX - r.left - px, e.clientY - r.top - py) < 28;
    });
  };
  env.canvas.addEventListener("pointermove", e => { env.canvas.style.cursor = pointAt(e) === undefined ? "" : "pointer"; });
  env.canvas.addEventListener("pointerdown", e => {
    const k = pointAt(e);
    if (k === undefined) return;
    x = k;
    menu.value = String(k);
    env.redraw();
  });
  const instruction = instruct(env), show = results(env, "t1");
  // Typesets the menu's label, which was added after this frame's labels were typeset.
  env.redraw();

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1.6 });
    // The open sets with points, the largest first: a dashed loop around the points of each.
    for (const set of SIERPINSKI_OPEN_SETS.filter(U => U.length > 0).sort((a, b) => b.length - a.length)) {
      const [cx, w, h] = set.length === 2 ? [0, 1.65, 0.8] : [place(1)[0], 0.45, 0.45];
      const loop = Array.from({ length: 160 }, (_, i): Pt => {
        const t = (2 * Math.PI * i) / 160;
        return [cx + w * Math.cos(t), place(1)[1] + h * Math.sin(t)];
      });
      s.region(loop.map(v3), ORANGE.fill, ORANGE.stroke, true);
      const [lx, ly] = s.project(v3(loop[set.length === 2 ? 22 : 60]));
      s.labelAway(label(setTex(set)), set.length === 2 ? anchorsAround(lx, ly) : [anchorsAround(lx, ly)[1]], ORANGE.stroke, labelFont(s), 5);
    }
    for (const k of [0, 1] as const) {
      const color = k === x ? BLUE.stroke : GRAY;
      const [px, py] = s.project(v3(place(k)));
      s.dot(v3(place(k)), DOT + 1, color);
      s.labelAway(label(k === x ? `x = ${k}` : String(k)), sideAnchors(px, py, "s"), color, labelFont(s), pointGap(s, DOT + 1));
    }
    s.finish();
    showOpenKey(env, "open sets");
    instruction("Click 0 or 1");
    const rest = without(x), open = isOpenInSierpinski(rest);
    show([
      { tex: `\\setdef{x} = \\setdef{${x}}` },
      { tex: `X \\setdiff \\setdef{x} = ${setTex(rest)} \\text{ is ${open ? "open" : "not open"}}` },
      { tex: open ? `\\setdef{${x}} \\text{ is closed, but } \\setdef{1} \\text{ is not closed}` : `\\setdef{${x}} \\text{ is not closed}` },
    ], false);
  };
}

// ── The line with two origins ──

/**
 * A set in the line with two origins, drawn as a rectangle from `lo` to `hi` whose middle is at height `mid`: the part
 * of the line and the origins inside the rectangle.
 */
export interface OpenBox { lo: number; hi: number; mid: number }

/** The heights of the origins 0₁ and 0₂ in the drawing, and half of the height of a rectangle. */
export const ORIGIN_Y: [number, number] = [0.28, -0.28];
export const BOX_HALF_HEIGHT = 0.38;

/** The part of the rectangle at height y, from its left side to its right side, or null if there is none. */
export const boxAt = (box: OpenBox, y: number): [number, number] | null =>
  (Math.abs(y - box.mid) < BOX_HALF_HEIGHT ? [box.lo, box.hi] : null);

const containsZero = (part: [number, number] | null) => part !== null && part[0] < 0 && 0 < part[1];

/** Whether an origin is in the set. */
export const hasOrigin = (box: OpenBox, i: 0 | 1): boolean => containsZero(boxAt(box, ORIGIN_Y[i]));

/**
 * Whether the set is open: if an origin is in an open set, then so are the points of the line near the origin, on both
 * of its sides. A set with no origins is an open interval of the line (without 0) or is empty, so it is open.
 */
export const isOpenBox = (box: OpenBox): boolean => (!hasOrigin(box, 0) && !hasOrigin(box, 1)) || containsZero(boxAt(box, 0));

/** Why a set that is not open isn't: it has an origin, but its rectangle doesn't reach the line. */
export function notOpenText(name: string, box: OpenBox): string {
  const origin = `$0_${hasOrigin(box, 0) ? 1 : 2}$`;
  return `$${name}$ is not open because it contains ${origin} but not the points of the line near ${origin}`;
}

/** Whether two sets have a point in common: a part of the line, or an origin. */
export function boxesMeet(u: OpenBox, v: OpenBox): boolean {
  const p = boxAt(u, 0), q = boxAt(v, 0);
  if (p && q && Math.max(p[0], q[0]) < Math.min(p[1], q[1])) return true;
  return ([0, 1] as const).some(i => hasOrigin(u, i) && hasOrigin(v, i));
}

/** The set in TeX, such as "(-1.30, 0) ∪ {0₁} ∪ (0, 1.00)". */
export function boxTex(box: OpenBox): string {
  const num = (v: number) => (v === 0 ? "0" : v.toFixed(2)), line = boxAt(box, 0);
  const origins = ([0, 1] as const).filter(i => hasOrigin(box, i)).map(i => `0_${i + 1}`);
  const middle = origins.length ? [`\\setdef{${origins.join(", ")}}`] : [];
  const parts = !line ? middle
    : containsZero(line) ? [`(${num(line[0])}, 0)`, ...middle, `(0, ${num(line[1])})`]
    : [`(${num(line[0])}, ${num(line[1])})`];
  return parts.length ? parts.join(" \\cup ") : "\\emptyset";
}

/** The boundary of a rectangle, with corners slightly rounded. */
function roundedBox({ lo, hi, mid }: OpenBox): Pt[] {
  const r = 0.08, h = BOX_HALF_HEIGHT;
  const corners: [number, number, number][] = [[hi - r, mid + h - r, 0], [lo + r, mid + h - r, 1], [lo + r, mid - h + r, 2], [hi - r, mid - h + r, 3]];
  return corners.flatMap(([x, y, q]) => Array.from({ length: 13 }, (_, i): Pt => {
    const t = (Math.PI / 2) * (q + i / 12);
    return [x + r * Math.cos(t), y + r * Math.sin(t)];
  }));
}

/** Moves a rectangle to the pointer, inside the view, with its sides at the two decimals that are shown. */
function moveBox(env: FigureEnv, box: OpenBox, px: number, py: number, grab: Pt): void {
  const s = env.scene, [x, y] = s.unproject2D(px, py), width = box.hi - box.lo;
  const edge = s.hi[0] - 0.05, top = s.hi[1] - BOX_HALF_HEIGHT - 0.05;
  box.lo = round2(clamp(x + grab[0], -edge, edge - width));
  box.hi = round2(box.lo + width);
  box.mid = clamp(y + grab[1], -top, top);
}

/** The space, in black: the line without 0, and the two origins that take the place of 0, with labels. */
function drawTwoOrigins(env: FigureEnv, labels: string[]): void {
  const s = env.scene, GAP = 7 / s.pxPerUnit;
  for (const side of [-1, 1]) s.line([side * GAP, 0, 0], [side * s.hi[0], 0, 0], INK, 3);
  labels.forEach((name, i) => {
    const [ox, oy] = s.project([0, ORIGIN_Y[i], 0]);
    s.dot([0, ORIGIN_Y[i], 0], DOT, INK);
    s.labelAway(label(name), sideAnchors(ox, oy, "e"), INK, labelFont(s), pointGap(s, DOT));
  });
  const [, lineY] = s.project([0, 0, 0]);
  s.avoidSegment(0, lineY, s.width, lineY);
}

function twoOrigins(env: FigureEnv, axiom: Axiom): () => void {
  const { names, sets } = OBJECTS[axiom];
  const boxes: [OpenBox, OpenBox] = [{ lo: -1.3, hi: 1, mid: 0.24 }, { lo: -0.8, hi: 1.4, mid: -0.24 }];
  const instruction = instruct(env), show = results(env, axiom);
  let grab: Pt = [0, 0], dragged = false;

  enableDrag<0 | 1>(env.canvas, {
    pick: (px, py) => {
      const p = env.scene.unproject2D(px, py);
      // Where the rectangles overlap, the one whose middle is nearer in height.
      const under = ([0, 1] as const).filter(i => Math.abs(p[1] - boxes[i].mid) < BOX_HALF_HEIGHT && p[0] > boxes[i].lo && p[0] < boxes[i].hi)
        .sort((i, k) => Math.abs(p[1] - boxes[i].mid) - Math.abs(p[1] - boxes[k].mid));
      if (!under.length) return null;
      grab = [boxes[under[0]].lo - p[0], boxes[under[0]].mid - p[1]];
      return under[0];
    },
    move: (i, px, py) => {
      dragged = true;
      moveBox(env, boxes[i], px, py, grab);
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1.6 });
    // The open sets, behind the space.
    const edges = boxes.map(roundedBox);
    ([0, 1] as const).forEach(i => {
      const c = i === 0 ? BLUE : ORANGE;
      s.region(edges[i].map(v3), c.fill, c.stroke, true);
    });
    const meet = boxesMeet(boxes[0], boxes[1]);
    if (meet) shadeOverlap(env, edges[0], edges[1]);
    drawTwoOrigins(env, ([0, 1] as const).map(i => (sets[i] ? `${names[i]} = \\setdef{0_${i + 1}}` : `${names[i]} = 0_${i + 1}`)));
    const [lx, ly] = s.project([s.hi[0] - 0.15, 0, 0]);
    s.labelAway(label("X"), sideAnchors(lx, ly, "n"), INK, labelFont(s), 6);
    edges.forEach(edge => avoidCurve(env, edge));
    ([0, 1] as const).forEach(i => {
      const up = i === 0;
      s.labelAway(label(up ? "U" : "V"), outsideAnchors(env, edges[i], up ? [-0.3, 1] : [0.3, -1]), (up ? BLUE : ORANGE).stroke, labelFont(s), 6);
    });
    s.finish();
    // Open sets that contain x and y (or A and B) always meet. A warning beside U or V says which condition it breaks.
    const rows = ([0, 1] as const).map((i): Row => {
      const name = i === 0 ? "U" : "V";
      const broken = [
        ...(hasOrigin(boxes[i], i) ? [] : [`$${names[i]} ${sets[i] ? "\\not\\subseteq" : "\\notin"} ${name}$`]),
        ...(isOpenBox(boxes[i]) ? [] : [notOpenText(name, boxes[i])]),
      ];
      return { tex: `${OPEN_TEX[i]} = ${boxTex(boxes[i])}`, warning: broken.join(", and ") };
    });
    show([...rows, { tex: meetTex(meet) }], false);
    instruction(dragged ? "" : `Drag ${texHTML(env, "U")} and ${texHTML(env, "V")}`);
  };
}

// ── The open sets of a space, with no axiom (for the examples) ──

/** Drags one of several points of the plane: the nearest within reach of the pointer. Returns whether one was dragged. */
function dragPoints(env: FigureEnv, points: () => Pt[], move: (i: number, to: Pt) => void): () => boolean {
  let dragged = false;
  enableDrag<number>(env.canvas, {
    pick: (px, py) => {
      const near = points().map((p, i) => {
        const [x, y] = env.scene.project(v3(p));
        return { i, d: Math.hypot(px - x, py - y) };
      }).sort((p, q) => p.d - q.d)[0];
      return near.d < 22 ? near.i : null;
    },
    move: (i, px, py) => {
      dragged = true;
      move(i, env.scene.unproject2D(px, py));
      env.redraw();
    },
  });
  return () => dragged;
}

const round2 = (v: number) => Math.round(100 * v) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The K-topology: an interval (a, b) and, on a second copy of the line, (a, b) \ K. */
function kOpenSets(env: FigureEnv): () => void {
  const instruction = instruct(env), show = results(env, null);
  const LINES = [0.6, -0.55], HEIGHT = 0.27;
  const ends: [number, number] = [-0.35, 0.8];
  const line = kLine(env);
  const targets = () => LINES.flatMap(y => ends.map((t): Pt => [line.toX(t), y]));
  const dragged = dragPoints(env, targets, (i, [x]) => { ends[i % 2] = round2(clamp(line.toT(x), -0.55, 1.35)); });

  return () => {
    const s = env.scene, [a, b] = ends;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1.6 });
    LINES.forEach((y, k) => {
      const c = k === 0 ? BLUE : ORANGE;
      const at = (t: number, dy: number, down: 1 | -1): [number, number, number, number][] => {
        const [px, py] = s.project([line.toX(t), y + dy, 0]);
        return [[px, py, 0, down]];
      };
      if (a < b) {
        const [lo, hi] = [line.toX(a), line.toX(b)];
        s.region([[lo, y - HEIGHT, 0], [hi, y - HEIGHT, 0], [hi, y + HEIGHT, 0], [lo, y + HEIGHT, 0]], c.fill, c.stroke, true);
        if (k === 1) line.cutOutK(a, b, y, HEIGHT);
        s.labelAway(label(k === 0 ? "(a, b)" : "(a, b) \\setdiff K"), at((a + b) / 2, HEIGHT, -1), c.stroke, labelFont(s), 5);
      }
      line.draw(y, 4);
      // Bars on the ends, which show that they can be dragged.
      ends.forEach((t, i) => {
        s.line([line.toX(t), y - 0.12, 0], [line.toX(t), y + 0.12, 0], c.stroke, 5);
        if (k === 0) s.labelAway(label(i === 0 ? "a" : "b"), at(t, -HEIGHT, 1), BLUE.stroke, labelFont(s), 5);
      });
    });
    line.labelK("K", -1.05);
    s.finish();
    const interval = `(${a.toFixed(2)}, ${b.toFixed(2)})`;
    const empty = a >= b ? "$a \\geq b$, so $(a, b)$ is empty" : "";
    show([
      { tex: `${texColor(BLUE.stroke, "(a, b)")} = ${interval}`, warning: empty },
      { tex: `${texColor(ORANGE.stroke, "(a, b) \\setdiff K")} = ${interval} \\setdiff K` },
    ], true, "(a, b) \\text{ and } (a, b) \\setdiff K \\text{ are open}");
    instruction(dragged() ? "" : `Drag ${texHTML(env, "a")} and ${texHTML(env, "b")}`);
  };
}

/** The Sorgenfrey plane: a rectangle [a, b) × [c, d), with its left and bottom edges solid. */
function sorgenfreyOpenSets(env: FigureEnv): () => void {
  const instruction = instruct(env), show = results(env, null);
  const corners: [Pt, Pt] = [[-0.8, -0.6], [0.7, 0.5]];
  const dragged = dragPoints(env, () => corners, (i, [x, y]) => {
    const s = env.scene;
    corners[i] = [round2(clamp(x, s.lo[0] + 0.3, s.hi[0] - 0.3)), round2(clamp(y, s.lo[1] + 0.25, s.hi[1] - 0.25))];
  });
  return () => {
    const s = env.scene, [[a, c], [b, d]] = corners;
    beginPlane(env, [0, 0], 1.6);
    const empty = a >= b || c >= d;
    if (!empty) {
      s.region([[a, c, 0], [b, c, 0], [b, d, 0], [a, d, 0]], BLUE.fill, "rgba(0, 0, 0, 0)", false);
      s.line([a, d, 0], [a, c, 0], BLUE.stroke, 2.5);
      s.line([a, c, 0], [b, c, 0], BLUE.stroke, 2.5);
      s.line([b, c, 0], [b, d, 0], BLUE.stroke, 1.75, [6, 4]);
      s.line([b, d, 0], [a, d, 0], BLUE.stroke, 1.75, [6, 4]);
    }
    // The first corner is in the rectangle, and the second one isn't.
    s.dot([a, c, 0], DOT, BLUE.stroke);
    s.dot([b, d, 0], DOT, BLUE.stroke);
    s.dot([b, d, 0], DOT - 2, "#fff");
    const [ax, ay] = s.project([a, c, 0]), [bx, by] = s.project([b, d, 0]);
    s.labelAway(label("(a, c)"), sideAnchors(ax, ay, "s"), BLUE.stroke, labelFont(s), pointGap(s, DOT));
    s.labelAway(label("(b, d)"), sideAnchors(bx, by, "n"), BLUE.stroke, labelFont(s), pointGap(s, DOT));
    s.finish();
    const side = (lo: number, hi: number) => `[${lo.toFixed(2)}, ${hi.toFixed(2)})`;
    const why = [...(a >= b ? ["$a \\geq b$"] : []), ...(c >= d ? ["$c \\geq d$"] : [])].join(" and ");
    show([{
      tex: [`${texColor(BLUE.stroke, "[a, b) \\times [c, d)")}`, `= ${side(a, b)} \\times ${side(c, d)}`],
      warning: empty ? `${why}, so the rectangle is empty` : "",
    }], true, "[a, b) \\times [c, d) \\text{ is open}");
    instruction(dragged() ? "" : `Drag the corners ${texHTML(env, "(a, c)")} and ${texHTML(env, "(b, d)")}`);
  };
}

/** The line with two origins: a set S that can be moved, and whether it is open. */
function twoOriginsOpenSets(env: FigureEnv): () => void {
  const instruction = instruct(env), show = results(env, null);
  const box: OpenBox = { lo: -1.1, hi: 0.9, mid: 0.24 };
  let grab: Pt = [0, 0], dragged = false;
  enableDrag<true>(env.canvas, {
    pick: (px, py) => {
      const [x, y] = env.scene.unproject2D(px, py);
      grab = [box.lo - x, box.mid - y];
      return x > box.lo && x < box.hi && Math.abs(y - box.mid) < BOX_HALF_HEIGHT ? true : null;
    },
    move: (_, px, py) => {
      dragged = true;
      moveBox(env, box, px, py, grab);
      env.redraw();
    },
  });
  return () => {
    const s = env.scene, edge = roundedBox(box);
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1.6 });
    s.region(edge.map(v3), BLUE.fill, BLUE.stroke, true);
    drawTwoOrigins(env, ["0_1", "0_2"]);
    avoidCurve(env, edge);
    s.labelAway(label("S"), outsideAnchors(env, edge, [-0.3, 1]), BLUE.stroke, labelFont(s), 6);
    s.finish();
    const open = isOpenBox(box);
    show([{ tex: `${texColor(BLUE.stroke, "S")} = ${boxTex(box)}` }], open, open ? "S \\text{ is open}" : notOpenText("S", box));
    instruction(dragged ? "" : `Drag ${texHTML(env, "S")}`);
  };
}

export const separationAxioms: Widget = env => {
  const axiom = (String(env.params.axiom ?? "hausdorff") in OBJECTS ? String(env.params.axiom ?? "hausdorff") : "hausdorff") as Axiom;
  const draw = env.params.axiom === "none" ? (env.params.space === "k-topology" ? kOpenSets : env.params.space === "sorgenfrey" ? sorgenfreyOpenSets : twoOriginsOpenSets)(env)
    : env.params.space === "sierpinski" ? sierpinski(env)
    : env.params.space === "two-origins" ? twoOrigins(env, axiom)
    : env.params.space === "sorgenfrey" ? sorgenfrey(env, axiom)
    : env.params.space === "k-topology" ? kTopology(env, axiom)
    : plane(env, axiom);
  const wide = env.canvas.style.aspectRatio;
  return () => {
    const aspect = env.canvas.clientWidth < NARROW ? "1 / 1" : wide;
    if (env.canvas.style.aspectRatio !== aspect) env.canvas.style.aspectRatio = aspect;
    draw();
  };
};
