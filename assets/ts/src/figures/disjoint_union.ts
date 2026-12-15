// ╭───────────────────────────────────────────────────────────────╮
// │      The disjoint union of two sets: each element tagged        │
// ╰───────────────────────────────────────────────────────────────╯
// On top, two sets A (dark red) and B (blue) as overlapping disks, with their elements as dots that the reader drags in
// and out of the disks; the label above each disk gives its elements. Each element is in the color of the set it is in,
// or violet if it is in both. Below them, the disjoint union A ⊔ B as two separate disks, {1} × A and {2} × B, with the
// pair (1, x) for each element x of A (dark red) and the pair (2, x) for each element x of B (blue), so an element in
// both A and B appears twice, once with each tag, and is itself violet in both pairs. Below A and B, A ∪ B is written
// out (with `union`), its elements colored as in the disks, and below the disks of A ⊔ B, A ⊔ B, its pairs in the colors
// of their sets (on two lines, and in smaller type, only if needed to fit). The canvas's height follows its width.
// A box over the top-left corner says which elements to drag. When A or B changes, the pairs slide to their new places
// and fade in or out, and the label of a dragged element stays on its side of the dot while that side is clear.
//
// Params (all optional):
//   sets:  the elements at the start, { a: [a, b], b: [b, c], others: [d] } (others: in neither set), each a letter, a
//          number, or a word. Default: A = {a, b}, B = {b, c}, and d in neither.
//   names: the names of the sets, as TeX: { a: "A", b: "B" }.
//   tags:  the two tags, as TeX (default ["1", "2"]).
//   union: true to list A ∪ B as well, and to compare the counts (default: true).
//   drag:  false for a figure that the reader can't change.

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { Pt } from "./geometry";
import { Disk, inDisk, spotsInRegions } from "./venn";
import { Widget, pointGap, showCalc, showInstruction, showKey, texColor, texHTML } from "./widget";

// ⋘──────── The sets ────────⋙

/** An element of the sets: a letter, a number, or a word. */
export type Element = string;

/** TeX for an element: a letter or a number as it is, and a word as text. */
export const elementTex = (v: Element) => (/^([A-Za-z]|-?\d+(\.\d+)?)$/.test(v) ? v : `\\text{${v}}`);

/** TeX for a set of elements, in the order given, or \varnothing for none; `color` colors some of them. */
export function listTex(items: string[], color: (i: number) => string | undefined = () => undefined): string {
  if (items.length === 0) return "\\varnothing";
  return `\\setdef{${items.map((t, i) => { const c = color(i); return c ? texColor(c, t) : t; }).join(", ")}}`;
}

/** The tagged pairs of the disjoint union of A and B: (tags[0], x) for x in A, then (tags[1], x) for x in B. */
export function disjointUnion(a: Element[], b: Element[], tags: [string, string] = ["1", "2"]): { tag: string; value: Element }[] {
  return [...a.map(value => ({ tag: tags[0], value })), ...b.map(value => ({ tag: tags[1], value }))];
}

/** TeX for a tagged pair, such as (1, a). */
/** TeX for a tagged pair, such as (1, a). `wrap` can restyle the element, for example to color it. */
export const pairTex = (tag: string, v: Element, wrap: (tex: string) => string = t => t) => `(${tag}, ${wrap(elementTex(v))})`;

/**
 * Heights for `count` pairs stacked in a disk of radius r, centered on the disk's center: a step of at most 0.5 between
 * them, less if they would not fit in 1.4 r.
 */
export function stackHeights(count: number, r: number): number[] {
  const step = count > 1 ? Math.min(0.5, (1.4 * r) / (count - 1)) : 0;
  return Array.from({ length: count }, (_, i) => ((count - 1) / 2 - i) * step);
}

// ⋘──────── The figure ────────⋙

const INK = "#2f3542";
// A in dark red and B in blue; an element of both is violet, a mix of the two.
const A_COLOR = DARK_RED;
const B_COLOR = OKABE_ITO.blue;
const BOTH_COLOR = SUM_VIOLET;
const A_FILL = "rgba(178, 24, 43, 0.12)";
const B_FILL = "rgba(0, 114, 178, 0.14)";
// The top part (A and B, in the box LEFT × [−HALF_H, HALF_H]) and the part below it (A ⊔ B), in world units.
const LEFT: [number, number] = [-5.5, -0.2];
const MID_X = (LEFT[0] + LEFT[1]) / 2;
const HALF_H = 1.55;
const DOT = 5.5;
// The width, in world units, that the figure needs: that of the wider of its two parts.
const PART_W = 5.8;

interface Token { value: Element; at: Pt }

export const disjointUnionFigure: Widget = env => {
  const p = env.params;
  const given = (p.names ?? {}) as { a?: string; b?: string };
  const nA = String(given.a ?? "A"), nB = String(given.b ?? "B");
  const tagList = Array.isArray(p.tags) && p.tags.length === 2 ? p.tags.map(String) : ["1", "2"];
  const tags: [string, string] = [tagList[0], tagList[1]];
  const showUnion = p.union !== false;
  const draggable = p.drag !== false;

  const a: Disk = { x: -3.85, y: 0, r: 1.35 };
  const b: Disk = { x: -1.95, y: 0, r: 1.35 };
  const tagA: Disk = { x: MID_X - 1.425, y: 0, r: 1.35 };
  const tagB: Disk = { x: MID_X + 1.425, y: 0, r: 1.35 };

  // The elements, each placed in its region of the left part.
  const sets = (p.sets ?? { a: ["a", "b"], b: ["b", "c"], others: ["d"] }) as { a?: unknown[]; b?: unknown[]; others?: unknown[] };
  const elements = (v: unknown[] | undefined): Element[] => (v ?? []).map(String).filter(e => e !== "");
  const inA0 = new Set(elements(sets.a)), inB0 = new Set(elements(sets.b));
  const values = [...new Set([...inA0, ...inB0, ...elements(sets.others)])];
  const regions = values.map(v => (inA0.has(v) ? (inB0.has(v) ? 1 : 0) : inB0.has(v) ? 2 : 3));
  // The spots are found in a frame centered on the left part, then moved there.
  const midX = (LEFT[0] + LEFT[1]) / 2, halfW = (LEFT[1] - LEFT[0]) / 2;
  const shift = (d: Disk): Disk => ({ ...d, x: d.x - midX });
  const spots = spotsInRegions(regions, shift(a), shift(b), halfW, HALF_H, 0.3);
  const tokens: Token[] = values.map((value, i) => ({ value, at: [(spots[i] ?? [0, 0])[0] + midX, (spots[i] ?? [0, 0])[1]] }));

  const s = env.scene;

  // ── World ↔ canvas ──
  let k = 1, ox = 0, oy = 0;
  // The right edge, in canvas pixels, of the instruction box over the top-left corner (0 with none).
  let boxRight = 0;
  const toCanvas = ([wx, wy]: Pt): Pt => [ox + k * wx, oy - k * wy];
  const toWorld = (cx: number, cy: number): Pt => [(cx - ox) / k, (oy - cy) / k];
  const clampTo = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  enableDrag<Token>(env.canvas, {
    pick: (cx, cy) => {
      if (!draggable) return null;
      for (let i = tokens.length - 1; i >= 0; i--) {
        const [px, py] = toCanvas(tokens[i].at);
        if (Math.hypot(cx - px, cy - py) <= s.px(14)) return tokens[i];
      }
      return null;
    },
    move: (t, cx, cy) => {
      const [wx, wy] = toWorld(cx, cy), m = (DOT + 2) / k;
      t.at = [clampTo(wx, LEFT[0] + m, LEFT[1] - m), clampTo(wy, -HALF_H + m, HALF_H - m)];
      tokens.push(...tokens.splice(tokens.indexOf(t), 1));
      env.redraw();
    },
  });


  // The side of its dot that each element's label was on last (an index into the anchors below), so that the label of
  // a dragged element stays on that side instead of hopping around the dot.
  const side = new Map<Element, number>();
  // The tagged pairs as drawn: each slides to its new height when the pairs in its disk change, and fades in when it
  // comes and out when it goes, instead of jumping.
  const shown = new Map<string, { tag: string; value: Element; y: number; alpha: number; live: boolean }>();
  let lastTime: number | null = null;
  let frameQueued = false;
  let firstFrame = true;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  return () => {
    // Elements in the order of the tokens' values at the start, so that the lists don't reorder while dragging.
    const ordered = values.map(v => tokens.find(t => t.value === v)!);
    const inA = ordered.filter(t => inDisk(a, t.at)).map(t => t.value);
    const inB = ordered.filter(t => inDisk(b, t.at)).map(t => t.value);
    const union = ordered.filter(t => inDisk(a, t.at) || inDisk(b, t.at)).map(t => t.value);
    const pairs = disjointUnion(inA, inB, tags);

    // ── The sets, written out: A and B in their labels, A ∪ B below them, and A ⊔ B below its disks ──
    const aTex = `${nA} = ${listTex(inA.map(elementTex))}`;
    const bTex = `${nB} = ${listTex(inB.map(elementTex))}`;
    // The color of an element on the left and in A ∪ B: that of the set it is in, violet if it is in both, or ink if neither.
    const colorOf = (v: Element) => (inA.includes(v) ? (inB.includes(v) ? BOTH_COLOR : A_COLOR) : inB.includes(v) ? B_COLOR : INK);
    const unionTex = `${nA} \\cup ${nB} = ${listTex(union.map(v => texColor(colorOf(v), elementTex(v))))}`;
    // Each pair in the color of the set that it comes from (dark red for A, tagged 1, and blue for B, tagged 2), except
    // that an element of both sets is violet, as on the left.
    const bothWrap = (v: Element) => (t: string) => (colorOf(v) === BOTH_COLOR ? texColor(BOTH_COLOR, t) : t);
    const pairColored = (tag: string, v: Element) => pairTex(tag, v, bothWrap(v));
    const pairList = (items: Element[], tag: string) => items.map(v => texColor(tag === tags[0] ? A_COLOR : B_COLOR, pairColored(tag, v))).join(", ");
    // A ⊔ B on one line, or, if it doesn't fit (below), on two: the pairs tagged 1 and then the pairs tagged 2.
    const oneLineTex = pairs.length === 0 ? `${nA} \\sqcup ${nB} = \\varnothing`
      : `${nA} \\sqcup ${nB} = \\setdef{${[pairList(inA, tags[0]), pairList(inB, tags[1])].filter(t => t).join(", ")}}`;
    const twoLineTex = `\\begin{aligned} ${nA} \\sqcup ${nB} = \\{ & ${pairList(inA, tags[0])}, \\\\ & ${pairList(inB, tags[1])} \\} \\end{aligned}`;

    // ── Panel ──
    showCalc(env, []);
    // The instruction, in a box over the top-left corner: "Drag a, b, c, and d".
    const names = values.map(v => texHTML(env, elementTex(v)));
    const listed = names.length <= 2 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
    showInstruction(env, draggable && values.length ? `Drag ${listed}` : "", "top-left");
    showKey(env, []);

    // ── Layout ──
    // A and B on top, and A ⊔ B below them; the canvas is made as tall as the two parts need at its width.
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const margin = s.px(14);
    const lineH = s.px(17) * 1.6;
    const labelEm = s.px(17) * 1.15;
    // The estimated width of the label of A or B with n elements: about 3.4 em, and 1.2 em for each element.
    const labelWidth = (n: number) => (n ? 3.4 + 1.2 * n : 2.8) * labelEm;
    // Room, in pixels, above A and B for their labels (two lines, in case they don't fit side by side); between the
    // parts for A ∪ B, a gap, and the labels of the disks of A ⊔ B; and below for A ⊔ B, written out on two lines
    // always (it takes two when both A and B have elements), so that the disks keep their size while the reader drags.
    // With the instruction box over the top-left corner, the box takes the place of the upper line (whose label then
    // goes right of the box), so the labels sit just below the box.
    const canvasBox = env.canvas.getBoundingClientRect();
    const boxRect = env.readout.hidden || env.readout.parentElement !== env.canvas.parentElement ? null : env.readout.getBoundingClientRect();
    const boxBottom = boxRect ? boxRect.bottom - canvasBox.top : 0;
    boxRight = boxRect ? boxRect.right - canvasBox.left : 0;
    const topPx = lineH + Math.max(lineH, boxBottom + s.px(4) - margin);
    const between = 2 * lineH + s.px(16);
    const below = 2 * lineH + s.px(10);
    k = Math.max(1, Math.min((s.width - 2 * margin) / PART_W, 3.5 * labelEm));
    tagA.y = tagB.y = -(2 * HALF_H + between / k);
    ox = s.width / 2 - k * MID_X;
    oy = margin + topPx + k * HALF_H;
    // The canvas's height for this width (it changes only when the width does, never while dragging); a change resizes
    // the canvas, which draws the figure again.
    const height = 2 * margin + topPx + 4 * HALF_H * k + between + below;
    if (Math.abs(s.height - height) > 1) env.canvas.style.aspectRatio = `${Math.round(s.width)} / ${Math.round(height)}`;
    const font = `${s.px(17)}px serif`;

    const circle = (d: Disk, fill: string, stroke: string) => {
      const [cx, cy] = toCanvas([d.x, d.y]);
      ctx.beginPath();
      ctx.arc(cx, cy, d.r * k, 0, 2 * Math.PI);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      for (let i = 0; i < 48; i++) {
        const t0 = (i * Math.PI) / 24, t1 = ((i + 1) * Math.PI) / 24;
        const [ax, ay] = toCanvas([d.x + d.r * Math.cos(t0), d.y + d.r * Math.sin(t0)]);
        const [bx, by] = toCanvas([d.x + d.r * Math.cos(t1), d.y + d.r * Math.sin(t1)]);
        s.avoidSegment(ax, ay, bx, by);
      }
    };
    circle(a, A_FILL, A_COLOR);
    circle(b, B_FILL, B_COLOR);
    circle(tagA, A_FILL, A_COLOR);
    circle(tagB, B_FILL, B_COLOR);

    // A line between the two parts, below A ∪ B.
    const [, sBottom] = toCanvas([0, -HALF_H]);
    ctx.beginPath();
    ctx.moveTo(margin, sBottom + lineH + s.px(8));
    ctx.lineTo(s.width - margin, sBottom + lineH + s.px(8));
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(47, 53, 66, 0.3)";
    ctx.stroke();

    const dot = (at: Pt, color: string, alpha = 1) => {
      const [px, py] = toCanvas(at);
      ctx.beginPath();
      ctx.arc(px, py, DOT, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
      s.avoidSegment(px - DOT, py, px + DOT, py);
      s.avoidSegment(px, py - DOT, px, py + DOT);
      return [px, py] as Pt;
    };

    // ── The elements of A and B ──
    const placed = tokens.map(t => ({ t, at: dot(t.at, colorOf(t.value)) }));
    for (const { t, at: [px, py] } of placed) {
      // Right, left, above, below; the side used last goes first, so the label leaves it only when another is clearer.
      const sides: [number, number, number, number][] = [[px, py, 1, 0], [px, py, -1, 0], [px, py, 0, -1], [px, py, 0, 1]];
      const last = side.get(t.value) ?? 0;
      const order = [last, ...[0, 1, 2, 3].filter(i => i !== last)];
      const used = s.labelAway({ text: t.value, tex: elementTex(t.value) }, order.map(i => sides[i]),
        colorOf(t.value), font, pointGap(s, DOT));
      if (used >= 0) side.set(t.value, order[used]);
    }

    // ── The tagged pairs ──
    // Each pair's height in its disk (relative to the disk's center), as the stacks have them now.
    const now = performance.now();
    // Infinity (no animation) on the first frame and for readers who ask for reduced motion; one frame's time after a
    // pause, when nothing was moving.
    const dt = firstFrame ? Infinity : reduceMotion ? Infinity
      : lastTime === null ? 16 : Math.min(now - lastTime, 100);
    lastTime = now;
    firstFrame = false;
    for (const entry of shown.values()) entry.live = false;
    const target = new Map<string, number>();
    for (const [items, tag] of [[inA, tags[0]], [inB, tags[1]]] as [Element[], string][]) {
      const ys = stackHeights(items.length, tagA.r);
      items.forEach((v, i) => {
        const key = `${tag}|${v}`;
        target.set(key, ys[i]);
        const entry = shown.get(key);
        // A new pair fades in where it belongs (at once on the first frame).
        if (!entry) shown.set(key, { tag, value: v, y: ys[i], alpha: dt === Infinity ? 1 : 0, live: true });
        else entry.live = true;
      });
    }
    // Slide (about 80 ms to close most of the way) and fade (150 ms).
    const ease = dt === Infinity ? 1 : 1 - Math.exp(-dt / 80);
    const fade = dt === Infinity ? 1 : dt / 150;
    let moving = false;
    for (const [key, entry] of shown) {
      const goal = target.get(key);
      if (goal !== undefined) entry.y += (goal - entry.y) * ease;
      entry.alpha = Math.max(0, Math.min(1, entry.alpha + (entry.live ? fade : -fade)));
      if (!entry.live && entry.alpha === 0) {
        shown.delete(key);
        continue;
      }
      if (Math.abs(entry.y - (goal ?? entry.y)) > 0.002) moving = true;
      else if (goal !== undefined) entry.y = goal;
      if (entry.alpha > 0 && entry.alpha < 1) moving = true;
      const d = entry.tag === tags[0] ? tagA : tagB;
      const color = entry.tag === tags[0] ? A_COLOR : B_COLOR;
      const [px, py] = dot([d.x - 0.45, d.y + entry.y], color, entry.alpha);
      s.labelAway({ text: `(${entry.tag}, ${entry.value})`, tex: pairColored(entry.tag, entry.value) }, [[px, py, 1, 0]],
        color, font, pointGap(s, DOT), false, entry.alpha);
    }
    // While pairs are moving or fading, the figure is drawn again on the next animation frame.
    if (moving && !frameQueued) {
      frameQueued = true;
      requestAnimationFrame(() => {
        frameQueued = false;
        env.redraw();
      });
    } else if (!moving) {
      lastTime = null;
    }

    // ── Labels of the sets ──
    // Each label centered directly above its disk. The labels of {1} × A, {2} × B, and B go first; if the labels of A
    // and B are too wide to fit side by side, they move apart (below), and only if they still don't fit, the label of
    // A goes a line higher.
    const above = (d: Disk, tex: string, color: string, shifts: number[] = [0], width = 0) => {
      const [cx, cy] = toCanvas([d.x, d.y + d.r]);
      const anchors: [number, number, number, number][] = shifts.map(shift => [cx + shift, cy, 0, -1]);
      // A line higher, right of the instruction box (whose row that line shares).
      anchors.push([boxRight ? Math.max(cx, boxRight + s.px(8) + width / 2) : cx, cy - lineH, 0, -1]);
      s.labelAway({ text: tex, tex }, anchors, color, font, 4);
    };
    above(tagA, `\\setdef{${tags[0]}} \\times ${nA}`, A_COLOR);
    above(tagB, `\\setdef{${tags[1]}} \\times ${nB}`, B_COLOR);
    // If the labels of A and B (their widths estimated: about 3.4 em, and 1.2 em for each element) would overlap
    // centered, the label of A moves left, up to the edge of the canvas, and the label of B moves right, up to the other
    // edge, each as little as it can.
    const wA = labelWidth(inA.length), wB = labelWidth(inB.length);
    const [aCx] = toCanvas([a.x, 0]), [bCx] = toCanvas([b.x, 0]);
    const leftRoom = Math.max(0, aCx - wA / 2 - margin / 2);
    const rightRoom = Math.max(0, s.width - margin / 2 - (bCx + wB / 2));
    const need = Math.max(0, (wA + wB) / 2 + s.px(10) - (bCx - aCx));
    const bShift = Math.min(rightRoom, Math.max(0, need - leftRoom));
    const step = s.px(4);
    const steps = (from: number, to: number) => Array.from({ length: Math.max(1, Math.ceil((to - from) / step) + 1) }, (_, i) => Math.min(from + i * step, to));
    above(b, bTex, B_COLOR, steps(bShift, Math.max(bShift, rightRoom)), wB);
    above(a, aTex, A_COLOR, steps(0, Math.max(0, aCx - margin)).map(x => -x), wA);
    // A ∪ B below A and B, and A ⊔ B below its disks.
    const [ux, uy] = toCanvas([(LEFT[0] + LEFT[1]) / 2, -HALF_H]);
    if (showUnion) s.labelAway({ text: "A ∪ B", tex: unionTex }, [[ux, uy, 0, 1]], INK, font, 4);
    const [lx, ly] = toCanvas([(tagA.x + tagB.x) / 2, tagA.y - HALF_H]);
    // A ⊔ B goes on one line if it fits, else on two, and with many pairs, in smaller type. Its width is estimated from
    // the pairs on a line (each about 2.6 em, after about 4.4 em for "A ⊔ B = {").
    const room = s.width - 2 * margin;
    const lineWidth = (n: number) => (4.4 + 2.6 * Math.max(n, 1)) * labelEm;
    const oneLine = !(inA.length && inB.length) || lineWidth(pairs.length) <= room;
    const fit = room / lineWidth(oneLine ? pairs.length : Math.max(inA.length, inB.length));
    const rightFont = `${s.px(17) * Math.max(0.6, Math.min(1, fit))}px serif`;
    s.labelAway({ text: "A ⊔ B", tex: oneLine ? oneLineTex : twoLineTex }, [[lx, ly, 0, 1]], INK, rightFont, 4);
    s.finish();
  };
};
