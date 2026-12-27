// ╭───────────────────────────────────────────────────────────────╮
// │      Sets as disks in a Venn diagram: operations and relations  │
// ╰───────────────────────────────────────────────────────────────╯
// A rectangle for the set X that the sets are in, with a disk for a set A (and one for a set B). For an operation
// (complement, union, intersection, set difference, symmetric difference), the result is shaded in blue, with its
// boundary in blue, and a box gives its definition in set-builder notation. A point x that the reader drags shows the
// definition at work: a verdict says whether x is in A and in B, and so whether x is in the result. Or, with `numbers`,
// numbers that the reader drags, each a dot with its label: the box lists the numbers in A, in B, and in the result (in
// place of the definition), and the numbers in the result are blue. For the intersection, the numbers in both sets are
// blue in the lists of A and B too; for the difference, they are dark red there (the difference removes them from A). The reader can drag the disks over the numbers, too. For a relation
// (subset, disjoint), the verdict says whether A and B have it, and the elements that break it are shaded: the part of A
// outside B in vermillion (subset), or the part in both sets in dark red, with A and B in gray (disjoint).
// The reader drags the disks. For `disjoint`, the rectangle X isn't drawn.
// The verdict, the definition, the key, and the buttons for choosing what to show go in a panel on the right (below
// the canvas on a narrow screen, or if the figure shows only `disjoint`: then the verdict is as wide as the figure).
//
// Params (all optional):
//   show:   what to show: "complement", "union", "intersection", "difference" (A \ B), "symmetric-difference",
//           "subset" (whether A ⊆ B), or "disjoint" (whether A and B are disjoint); or a list of these, for buttons
//           that choose one (the first is shown at the start). Default "union".
//   a, b:   the disks A and B, each as [x, y, r]: the center and the radius, in a rectangle X from (−2.4, −2) to (2.4, 2).
//           Default: two disks of radius 1.15 that overlap.
//   names:  the names of the sets, as TeX: { x: "X", a: "A", b: "B" } (each optional).
//   point:  the point x at the start, as [x, y], or false for no point (default: a point in A outside B, unless there
//           are `numbers`).
//   numbers: a list of numbers (shown for an operation, in place of x, and for `disjoint`), each a number, placed spread out over the
//           regions (in A only, in both, in B only, in neither, in turn), or [number, x, y] to place it.
//   sets:   in place of `numbers`, the sets { a: [1, 2, 3], b: [2, 3, 4], others: [5] } (others: in neither), of numbers
//           or words (such as { a: [apple, orange], b: [orange, banana] }), each element placed in its region, such as for an example of two given sets. The disks must have room for
//           each region used (such as disks apart, through `a` and `b`, for disjoint sets).
//           The elements are shown for `subset` and `disjoint` too (but `numbers` are not shown for `subset`). For
//           `disjoint`, the elements in the disks decide the verdict, and a box lists A, B, and A ∩ B before it.
//   drag:   false for a figure that the reader can't change (the buttons for `show` still work).

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
import { Pt } from "./geometry";
import { pointGap, Widget, addChoices, mathLabel, pointAnchors, showCalc, showInstructionBox, showKey, showReadout, texColor, texHTML } from "./widget";

// ⋘──────── The sets ────────⋙

export type VennShow = "complement" | "union" | "intersection" | "difference" | "symmetric-difference" | "subset" | "disjoint";
export const OPERATIONS: VennShow[] = ["complement", "union", "intersection", "difference", "symmetric-difference"];
export const isOperation = (show: VennShow) => OPERATIONS.includes(show);

/** A disk: its center and its radius. */
export interface Disk { x: number; y: number; r: number }

export const inDisk = (d: Disk, [x, y]: Pt) => Math.hypot(x - d.x, y - d.y) <= d.r;

/** Whether an element of X is in the result of an operation, from whether it is in A and whether it is in B. */
export function inResult(show: VennShow, inA: boolean, inB: boolean): boolean {
  switch (show) {
    case "complement": return !inA;
    case "union": return inA || inB;
    case "intersection": return inA && inB;
    case "difference": return inA && !inB;
    case "symmetric-difference": return inA !== inB;
    default: return false;
  }
}

/** Whether the disk A is a subset of the disk B. */
export const diskSubset = (a: Disk, b: Disk) => Math.hypot(a.x - b.x, a.y - b.y) + a.r <= b.r + 1e-9;

/** Whether the disks A and B are disjoint (disks that touch share a point, so they are not disjoint). */
export const disksDisjoint = (a: Disk, b: Disk) => Math.hypot(a.x - b.x, a.y - b.y) > a.r + b.r;

export interface VennNames { x: string; a: string; b: string }

/** TeX for the result of an operation, such as A \cup B. */
export function resultTex(show: VennShow, n: VennNames): string {
  switch (show) {
    case "complement": return `${n.a}^{c}`;
    case "union": return `${n.a} \\cup ${n.b}`;
    case "intersection": return `${n.a} \\cap ${n.b}`;
    case "difference": return `${n.a} \\setdiff ${n.b}`;
    case "symmetric-difference": return `${n.a} \\mathbin{\\triangle} ${n.b}`;
    case "subset": return `${n.a} \\subseteq ${n.b}`;
    case "disjoint": return `${n.a} \\cap ${n.b} = \\varnothing`;
  }
}

/** TeX for the definition of an operation's result in set-builder notation, such as A \cup B = \setdef{x \suchthat …}. */
export function definitionTex(show: VennShow, n: VennNames): string {
  const { a, b } = n;
  const cond: Record<string, string> = {
    complement: `x \\in ${n.x} \\suchthat x \\notin ${a}`,
    union: `x \\suchthat x \\in ${a} \\text{ or } x \\in ${b}`,
    intersection: `x \\suchthat x \\in ${a} \\text{ and } x \\in ${b}`,
    difference: `x \\suchthat x \\in ${a} \\text{ and } x \\notin ${b}`,
    "symmetric-difference": `x \\suchthat x \\text{ is in exactly one of } ${a} \\text{ and } ${b}`,
  };
  const lead = show === "complement" ? `${a}^{c} = ${n.x} \\setdiff ${a}` : resultTex(show, n);
  return `${lead} = \\setdef{${cond[show]}}`;
}

/** TeX for where x is: "x \in A and x \notin B" (only A, for the complement). */
export function membershipTex(show: VennShow, inA: boolean, inB: boolean, n: VennNames): string {
  const rel = (inside: boolean, set: string) => `x ${inside ? "\\in" : "\\notin"} ${set}`;
  return show === "complement" ? rel(inA, n.a) : `${rel(inA, n.a)} \\text{ and } ${rel(inB, n.b)}`;
}

/**
 * The runs of a closed curve, sampled at `count` points, where `on` holds: each run as the indices [start, end] of its
 * first and last samples (a run can wrap past the last sample). A curve where `on` holds everywhere is one run [0, count].
 */
export function runsOn(count: number, on: (i: number) => boolean): [number, number][] {
  const flags = Array.from({ length: count }, (_, i) => on(i));
  if (flags.every(f => f)) return [[0, count]];
  const start = flags.findIndex((f, i) => !f && flags[(i + 1) % count]);
  if (start < 0) return [];
  const runs: [number, number][] = [];
  let i = start + 1;
  for (let k = 0; k < count; k++, i++) {
    const j = i % count;
    if (flags[j] && !flags[(j - 1 + count) % count]) runs.push([i, i]);
    if (flags[j]) runs[runs.length - 1][1] = i;
  }
  return runs;
}

// ⋘──────── Numbers in the sets ────────⋙

/** An element of the sets: a number, or a word (such as "apple"). */
export type SetElement = number | string;

/** An element that the reader drags (or that is placed for an example), and where it is. */
export interface Token { value: SetElement; at: Pt }

/** TeX for an element: a number as it is, and a word as text. */
export const elementTex = (v: SetElement) => (typeof v === "number" ? String(v) : `\\text{${v}}`);

/**
 * TeX for the set of the elements in a list (numbers in increasing order; with words, in the order given), or \varnothing
 * for none, with the elements for which `color` gives a color in that color.
 */
export function setTex(values: SetElement[], color: (v: SetElement) => string | undefined = () => undefined): string {
  if (values.length === 0) return "\\varnothing";
  const sorted = values.every(v => typeof v === "number") ? [...values].sort((u, v) => (u as number) - (v as number)) : values;
  const items = sorted.map(v => {
    const c = color(v);
    return c ? texColor(c, elementTex(v)) : elementTex(v);
  });
  return `\\setdef{${items.join(", ")}}`;
}

/**
 * Spots for `count` numbers in the rectangle from (−halfW, −halfH) to (halfW, halfH), spread over the regions of the disks
 * A and B in turn: in A only, in both, in B only, and in neither (a region with no room is skipped). Each spot keeps
 * `clear` from the curves, and is as far as it can be from the spots before it.
 */
export function spreadSpots(count: number, a: Disk, b: Disk, halfW: number, halfH: number, clear = 0.25): Pt[] {
  return spotsInRegions(Array.from({ length: count }, (_, i) => i % 4), a, b, halfW, halfH, clear);
}

/** The region of a point: 0 in A only, 1 in both, 2 in B only, and 3 in neither. */
export const regionOf = (a: Disk, b: Disk, q: Pt) => (inDisk(a, q) ? (inDisk(b, q) ? 1 : 0) : inDisk(b, q) ? 2 : 3);

/**
 * Spots for numbers in the given regions (see `regionOf`), in the rectangle from (−halfW, −halfH) to (halfW, halfH): each
 * keeps `clear` from the curves and is as far as it can be from the spots before it. A region with no room is replaced
 * by the next one.
 */
export function spotsInRegions(regions: number[], a: Disk, b: Disk, halfW: number, halfH: number, clear = 0.25): Pt[] {
  const step = 0.05;
  const candidates: { at: Pt; region: number; room: number }[] = [];
  for (let x = -halfW + clear; x <= halfW - clear + 1e-9; x += step) {
    for (let y = -halfH + clear; y <= halfH - clear + 1e-9; y += step) {
      const q: Pt = [x, y];
      const room = Math.min(halfW - Math.abs(x), halfH - Math.abs(y),
        Math.abs(Math.hypot(x - a.x, y - a.y) - a.r), Math.abs(Math.hypot(x - b.x, y - b.y) - b.r));
      if (room < clear) continue;
      candidates.push({ at: q, region: regionOf(a, b, q), room });
    }
  }
  const spots: Pt[] = [];
  for (let i = 0; i < regions.length && candidates.length; i++) {
    let region = regions[i];
    for (let t = 0; t < 4 && !candidates.some(c => c.region === region); t++) region = (region + 1) % 4;
    let best: Pt | null = null, bestScore = -Infinity;
    for (const c of candidates) {
      if (c.region !== region) continue;
      const near = spots.reduce((m, q) => Math.min(m, Math.hypot(q[0] - c.at[0], q[1] - c.at[1])), Infinity);
      const score = Math.min(near, 0.9) + 0.3 * Math.min(c.room, 0.6);
      if (score > bestScore) { bestScore = score; best = c.at; }
    }
    spots.push(best!);
  }
  return spots;
}

// ⋘──────── The figure ────────⋙

const INK = "#2f3542";
const RESULT = OKABE_ITO.blue;
const BAD = OKABE_ITO.vermillion;
const GOOD = OKABE_ITO.bluishGreen;
const FILL = "rgba(0, 114, 178, 0.25)";
const BAD_FILL = "rgba(213, 94, 0, 0.35)";
// For whether A and B are disjoint: both sets in gray, so that the part in both, in dark red, stands out.
const SET_FILL = "rgba(0, 0, 0, 0.12)";
const BOTH_FILL = "rgba(178, 24, 43, 0.75)";
const BOTH_FILL_LIGHT = "rgba(178, 24, 43, 0.25)";

/** The items as a list in a sentence: "1", "1 and 2", or "1, 2, and 3". */
export const sentenceList = (items: string[]) =>
  (items.length < 3 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`);
// The rectangle X, in world units.
const HALF_W = 2.4, HALF_H = 2;
// Samples along each boundary curve, for drawing the parts of it that bound the result.
const SAMPLES = 360;

const LABELS: Record<VennShow, string> = {
  complement: "Complement", union: "Union", intersection: "Intersection", difference: "Difference",
  "symmetric-difference": "Symmetric difference", subset: "Subset", disjoint: "Disjoint",
};

const diskFrom = (v: unknown, fallback: Disk): Disk => {
  const [x, y, r] = Array.isArray(v) ? v.map(Number) : [];
  return [x, y, r].every(Number.isFinite) && r > 0 ? { x, y, r } : fallback;
};

export const venn: Widget = env => {
  const p = env.params;
  const list = (Array.isArray(p.show) ? p.show : [p.show ?? "union"]).map(String).filter((v): v is VennShow => v in LABELS);
  const shows: VennShow[] = list.length ? list : ["union"];
  let show = shows[0];
  const given = (p.names ?? {}) as Partial<VennNames>;
  const n: VennNames = { x: String(given.x ?? "X"), a: String(given.a ?? "A"), b: String(given.b ?? "B") };
  const a = diskFrom(p.a, { x: -0.7, y: 0, r: 1.15 });
  const b = diskFrom(p.b, { x: 0.7, y: 0, r: 1.15 });
  const startPoint = Array.isArray(p.point) ? p.point.map(Number) : null;
  const tokens: Token[] = [];
  let givenSets = false;
  if (Array.isArray(p.numbers)) {
    const items = (p.numbers as unknown[]).map(v => (Array.isArray(v) ? v.map(Number) : [Number(v)]))
      .filter(v => Number.isFinite(v[0]));
    // For the complement, only A matters: the numbers alternate between in A and outside A.
    const spots = spreadSpots(items.filter(v => v.length < 3).length, a, show === "complement" ? a : b, HALF_W, HALF_H);
    let next = 0;
    for (const v of items) {
      const at: Pt = v.length >= 3 && Number.isFinite(v[1]) && Number.isFinite(v[2]) ? [v[1], v[2]] : spots[next++] ?? [0, 0];
      tokens.push({ value: v[0], at });
    }
  } else if (p.sets && typeof p.sets === "object") {
    // Given sets: each element (a number or a word) goes in its region.
    givenSets = true;
    const given = p.sets as { a?: unknown[]; b?: unknown[]; others?: unknown[] };
    const elements = (v: unknown[] | undefined): SetElement[] =>
      (v ?? []).map(e => (typeof e === "number" ? e : String(e))).filter(e => e !== "");
    const inA = new Set(elements(given.a)), inB = new Set(elements(given.b));
    const values = [...new Set([...inA, ...inB, ...elements(given.others)])];
    const regions = values.map(v => (inA.has(v) ? (inB.has(v) ? 1 : 0) : inB.has(v) ? 2 : 3));
    const spots = spotsInRegions(regions, a, b, HALF_W, HALF_H);
    values.forEach((value, i) => tokens.push({ value, at: spots[i] ?? [0, 0] }));
  }
  const draggable = p.drag !== false;
  // A figure only about whether A and B are disjoint has its verdict below the canvas, as wide as the figure, so the
  // region where the disks can be dragged widens to fill the canvas.
  const verdictBelow = shows.length === 1 && show === "disjoint";
  let halfW = HALF_W;
  let dragged = false;
  const hasPoint = p.point !== false && !(tokens.length > 0 && !startPoint);
  let x: Pt = startPoint && startPoint.length === 2 ? [startPoint[0], startPoint[1]] : [a.x - 0.6 * a.r, a.y + 0.2];
  const s = env.scene;
  const usesB = () => show !== "complement";
  const pointShown = () => hasPoint && isOperation(show);
  // The elements of given sets are shown for a relation, too, as in an example of two given sets.
  const tokensShown = () => tokens.length > 0 && (isOperation(show) || show === "disjoint" || givenSets);
  // The values of the elements in both sets.
  const inBoth = () => tokens.filter(t => inDisk(a, t.at) && inDisk(b, t.at)).map(t => t.value);
  // The radius of a number's dot, in pixels, and how near the pointer must be to grab it.
  const TOKEN_DOT = 5.5;
  const tokenReach = () => s.px(14);

  // ── Panel ──
  const panel = document.createElement("div");
  panel.className = "dict-figure__panel";
  // Below the canvas, the verdict goes after the canvas's box, so that the box over a bottom corner stays on the canvas.
  if (verdictBelow) env.canvas.parentElement!.after(panel);
  else env.canvas.parentElement!.append(panel);
  if (shows.length > 1) {
    panel.append(addChoices(env, "Show", shows.map((v): [VennShow, string] => [v, `${LABELS[v]} ${mathLabel(resultTex(v, n))}`]),
      show, v => { show = v; }, "top-right"));
  }
  panel.append(env.readout, env.calc, env.key);

  // ── World ↔ canvas ──
  let k = 1, ox = 0, oy = 0;
  const toCanvas = ([wx, wy]: Pt): Pt => [ox + k * wx, oy - k * wy];
  const toWorld = (cx: number, cy: number): Pt => [(cx - ox) / k, (oy - cy) / k];
  const clampTo = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  type Target = "x" | "a" | "b" | Token;
  enableDrag<Target>(env.canvas, {
    pick: (cx, cy) => {
      if (!draggable) return null;
      if (tokensShown()) {
        // The number drawn last (on top) under the pointer.
        for (let i = tokens.length - 1; i >= 0; i--) {
          const [px, py] = toCanvas(tokens[i].at);
          if (Math.hypot(cx - px, cy - py) <= tokenReach()) return tokens[i];
        }
      }
      if (pointShown()) {
        const [px, py] = toCanvas(x);
        if (Math.hypot(cx - px, cy - py) < 14) return "x";
      }
      const w = toWorld(cx, cy);
      // The smaller disk under the pointer, so that a disk inside another can be grabbed.
      const under = ([["a", a], ["b", b]] as [Target, Disk][]).filter(([t, d]) => (t === "a" || usesB()) && inDisk(d, w));
      under.sort((u, v) => u[1].r - v[1].r);
      return under.length ? under[0][0] : null;
    },
    move: (target, cx, cy, dx, dy) => {
      dragged = true;
      if (typeof target === "object") {
        const [wx, wy] = toWorld(cx, cy), m = (TOKEN_DOT + 2) / k;
        target.at = [clampTo(wx, -halfW + m, halfW - m), clampTo(wy, -HALF_H + m, HALF_H - m)];
        // On top of the others.
        tokens.push(...tokens.splice(tokens.indexOf(target), 1));
      } else if (target === "x") {
        const [wx, wy] = toWorld(cx, cy);
        x = [clampTo(wx, -halfW + 0.05, halfW - 0.05), clampTo(wy, -HALF_H + 0.05, HALF_H - 0.05)];
      } else {
        // The disk moves with the pointer and stays inside X.
        const d = target === "a" ? a : b;
        d.x = clampTo(d.x + dx / k, -halfW + d.r, halfW - d.r);
        d.y = clampTo(d.y - dy / k, -HALF_H + d.r, HALF_H - d.r);
      }
      env.redraw();
    },
  });

  const T = (t: string) => texHTML(env, t);

  return () => {
    // ── Panel text ──
    const inA = inDisk(a, x), inB = inDisk(b, x);
    if (isOperation(show)) {
      // With numbers, the box lists the sets of numbers instead of the definition.
      const lines = tokensShown() ? [] : [texColor(RESULT, definitionTex(show, n))];
      if (tokensShown()) {
        const values = (keep: (t: Token) => boolean) => tokens.filter(keep).map(t => t.value);
        const result = values(t => inResult(show, inDisk(a, t.at), inDisk(b, t.at)));
        // The numbers in both sets stand out in the lists of A and B: in the result's color for the intersection, and in
        // dark red for the difference, which removes them from A.
        const both = new Set(values(t => inDisk(a, t.at) && inDisk(b, t.at)));
        const mark = show === "intersection" ? RESULT : show === "difference" ? DARK_RED : undefined;
        const color = (v: SetElement) => (mark && both.has(v) ? mark : undefined);
        lines.push(`${n.a} = ${setTex(values(t => inDisk(a, t.at)), color)}`);
        if (usesB()) lines.push(`${n.b} = ${setTex(values(t => inDisk(b, t.at)), color)}`);
        lines.push(`${texColor(RESULT, resultTex(show, n))} = ${texColor(RESULT, setTex(result))}`);
      }
      showCalc(env, lines);
      if (pointShown()) {
        const inside = inResult(show, inA, inB);
        const verdict = `${T(membershipTex(show, inA, inB, n))}, so ${T(`x ${inside ? "\\in" : "\\notin"} ${resultTex(show, n)}`)}.`;
        showReadout(env, verdict, "bottom-left", { accent: inside ? RESULT : BAD });
      } else showReadout(env, "");
      showKey(env, []);
    } else {
      // With elements, whether A and B are disjoint is up to the elements: disks that overlap in a part with no
      // elements are disjoint sets. The box lists the elements of A, of B, and of both, before the verdict.
      const listed = show === "disjoint" && tokensShown();
      const both = listed ? inBoth() : [];
      if (listed) {
        const color = (v: SetElement) => (both.includes(v) ? DARK_RED : undefined);
        const values = (d: Disk) => tokens.filter(t => inDisk(d, t.at)).map(t => t.value);
        showCalc(env, [
          `${n.a} = ${setTex(values(a), color)}`,
          `${n.b} = ${setTex(values(b), color)}`,
          `${n.a} \\cap ${n.b} = ${setTex(both, color)}`,
        ]);
      } else showCalc(env, []);
      const holds = show === "subset" ? diskSubset(a, b) : listed ? both.length === 0 : disksDisjoint(a, b);
      const some = listed
        ? `The element${both.length > 1 ? "s" : ""} ${sentenceList(both.map(v => T(texColor(DARK_RED, elementTex(v)))))} ${both.length > 1 ? "are" : "is"}`
        : `<b style="color: ${DARK_RED}">Some elements</b> are`;
      const verdict = show === "subset"
        ? holds ? `Every element of ${T(n.a)} is in ${T(n.b)}, so ${T(`${n.a} \\subseteq ${n.b}`)}.`
          : `Some elements of ${T(n.a)} are not in ${T(n.b)}, so ${T(`${n.a} \\not\\subseteq ${n.b}`)}.`
        : holds ? `No element is in both ${T(n.a)} and ${T(n.b)}, so ${T(n.a)} and ${T(n.b)} are disjoint.`
          : `${some} in both ${T(n.a)} and ${T(n.b)}, so ${T(n.a)} and ${T(n.b)} are not disjoint.`;
      showReadout(env, verdict, "bottom-left", { accent: holds ? GOOD : show === "subset" ? BAD : DARK_RED });
      showKey(env, holds || show === "disjoint" ? [] : [{
        symbol: "■", color: BAD, label: `Elements of ${T(`${n.a} \\setdiff ${n.b}`)}`,
      }]);
    }

    // For disjoint sets, the lists of the elements come before the verdict.
    env.readout.style.order = show === "disjoint" ? "1" : "";
    // The verdict goes in this panel (showReadout leaves it there once it is in a panel).
    if (env.readout.parentElement !== panel) panel.insertBefore(env.readout, env.calc);

    if (verdictBelow) {
      showInstructionBox(env, draggable && !dragged ? `Drag ${tokensShown() ? "the points or the sets" : `${T(n.a)} and ${T(n.b)}`}` : "", "bottom-left");
    }

    // ── Layout ──
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const below = verdictBelow || s.width < 520;
    panel.classList.toggle("is-below", below);
    const right = below ? 0 : panel.offsetWidth + 16;
    const margin = s.px(16);
    if (verdictBelow) halfW = Math.max(HALF_W, (HALF_H * (s.width - 2 * margin)) / (s.height - 2 * margin));
    k = Math.min((s.width - right - 2 * margin) / (2 * halfW), (s.height - 2 * margin) / (2 * HALF_H));
    ox = (s.width - right) / 2;
    oy = s.height / 2;

    // Paths in canvas pixels.
    const [rx0, ry0] = toCanvas([-halfW, HALF_H]);
    const rect = () => ctx.rect(rx0, ry0, 2 * halfW * k, 2 * HALF_H * k);
    const circle = (d: Disk) => {
      const [cx, cy] = toCanvas([d.x, d.y]);
      ctx.moveTo(cx + d.r * k, cy);
      ctx.arc(cx, cy, d.r * k, 0, 2 * Math.PI);
    };
    const fillWith = (color: string, clips: (() => void)[], shape: () => void, rule: CanvasFillRule = "nonzero") => {
      ctx.save();
      for (const clip of clips) { ctx.beginPath(); clip(); ctx.clip("evenodd"); }
      ctx.beginPath();
      shape();
      ctx.fillStyle = color;
      ctx.fill(rule);
      ctx.restore();
    };
    const outsideB = () => { rect(); circle(b); };

    // ── Shading ──
    if (show === "complement") fillWith(FILL, [], () => { rect(); circle(a); }, "evenodd");
    if (show === "union") fillWith(FILL, [], () => { circle(a); circle(b); });
    if (show === "intersection") fillWith(FILL, [() => circle(a)], () => circle(b));
    if (show === "difference") fillWith(FILL, [() => circle(a), outsideB], rect);
    if (show === "symmetric-difference") fillWith(FILL, [], () => { circle(a); circle(b); }, "evenodd");
    if (show === "subset") {
      fillWith(FILL, [() => circle(a), () => circle(b)], rect);
      fillWith(BAD_FILL, [() => circle(a), outsideB], rect);
    }
    if (show === "disjoint") {
      // The part in both sets is only dark red, not a blend with the gray.
      fillWith(SET_FILL, [], () => { circle(a); circle(b); }, "evenodd");
      // With elements, it is dark red only if it has an element, and lighter, so that the elements can be read on it.
      const fill = !tokensShown() ? BOTH_FILL : inBoth().length ? BOTH_FILL_LIGHT : SET_FILL;
      fillWith(fill, [() => circle(a)], () => circle(b));
    }

    // ── Outlines ──
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    // The definition of disjoint sets has no set X, so its figure has no rectangle.
    if (show !== "disjoint") rect();
    circle(a);
    if (usesB()) circle(b);
    ctx.stroke();
    // For an operation, the parts of the curves that bound the result, in its color: where the result is on one side
    // of the curve and not on the other.
    if (isOperation(show)) {
      const eps = 1.5 / k;
      const member = (q: Pt) => Math.abs(q[0]) < halfW && Math.abs(q[1]) < HALF_H && inResult(show, inDisk(a, q), inDisk(b, q));
      const curves: { at: (t: number) => Pt; normal: (t: number) => Pt }[] = [];
      const diskCurve = (d: Disk) => ({
        at: (t: number): Pt => [d.x + d.r * Math.cos(2 * Math.PI * t), d.y + d.r * Math.sin(2 * Math.PI * t)],
        normal: (t: number): Pt => [Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)],
      });
      curves.push(diskCurve(a));
      if (usesB()) curves.push(diskCurve(b));
      // The rectangle, as a curve around it from its lower-left corner.
      const perimeter = 4 * (halfW + HALF_H);
      curves.push({
        at: t => {
          let u = t * perimeter;
          if (u < 2 * halfW) return [-halfW + u, -HALF_H];
          u -= 2 * halfW;
          if (u < 2 * HALF_H) return [halfW, -HALF_H + u];
          u -= 2 * HALF_H;
          if (u < 2 * halfW) return [halfW - u, HALF_H];
          return [-halfW, HALF_H - (u - 2 * halfW)];
        },
        normal: t => {
          const u = t * perimeter;
          return u < 2 * halfW ? [0, -1] : u < 2 * (halfW + HALF_H) ? [1, 0] : u < 2 * (2 * halfW + HALF_H) ? [0, 1] : [-1, 0];
        },
      });
      ctx.strokeStyle = RESULT;
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      for (const c of curves) {
        const on = (i: number) => {
          const t = i / SAMPLES;
          const [qx, qy] = c.at(t), [nx, ny] = c.normal(t);
          return member([qx + eps * nx, qy + eps * ny]) !== member([qx - eps * nx, qy - eps * ny]);
        };
        for (const [i0, i1] of runsOn(SAMPLES, on)) {
          ctx.beginPath();
          for (let i = i0; i <= i1; i++) {
            const [cx, cy] = toCanvas(c.at((i % SAMPLES) / SAMPLES));
            if (i === i0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      }
      ctx.lineCap = "butt";
    }

    // ── Numbers ──
    // Each label to the right of its dot (a word: above it) (or on another side, if a label is there), and over the circles if need be: the
    // labels of the sets keep clear of the numbers, but not the other way around.
    const font = `${s.px(17)}px serif`;
    const tokenColor = (t: Token) => {
      if (show === "disjoint") return inDisk(a, t.at) && inDisk(b, t.at) ? DARK_RED : INK;
      return inResult(show, inDisk(a, t.at), inDisk(b, t.at)) ? RESULT : INK;
    };
    if (tokensShown()) {
      for (const t of tokens) {
        const [px, py] = toCanvas(t.at);
        ctx.beginPath();
        ctx.arc(px, py, TOKEN_DOT, 0, 2 * Math.PI);
        ctx.fillStyle = tokenColor(t);
        ctx.fill();
        s.avoidSegment(px - TOKEN_DOT, py, px + TOKEN_DOT, py);
        s.avoidSegment(px, py - TOKEN_DOT, px, py + TOKEN_DOT);
      }
      for (const t of tokens) {
        const [px, py] = toCanvas(t.at);
        // A word is wide, so it goes centered above (or below) its dot, to stay in the dot's region.
        const sides: [number, number][] = typeof t.value === "number" ? [[1, 0], [-1, 0], [0, -1], [0, 1]] : [[0, -1], [0, 1], [1, 0], [-1, 0]];
        s.labelAway({ text: String(t.value), tex: elementTex(t.value) }, sides.map(([ux, uy]): [number, number, number, number] => [px, py, ux, uy]), tokenColor(t), font, pointGap(s, TOKEN_DOT));
      }
    }

    // ── Labels ──
    // The labels keep clear of the circles.
    for (const d of usesB() ? [a, b] : [a]) {
      for (let i = 0; i < 48; i++) {
        const [x0, y0] = toCanvas([d.x + d.r * Math.cos((i * Math.PI) / 24), d.y + d.r * Math.sin((i * Math.PI) / 24)]);
        const [x1, y1] = toCanvas([d.x + d.r * Math.cos(((i + 1) * Math.PI) / 24), d.y + d.r * Math.sin(((i + 1) * Math.PI) / 24)]);
        s.avoidSegment(x0, y0, x1, y1);
      }
    }
    if (show !== "disjoint") s.labelAway({ text: n.x, tex: n.x }, [[rx0, ry0, 1, 1]], INK, font, 4);
    const diskLabel = (d: Disk, name: string, side: number) => {
      // Outside the disk's upper-left (A) or upper-right (B) edge, or a little lower or higher if a curve is there.
      const anchors = [45, 25, 65, 5, 85].map((deg): [number, number, number, number] => {
        const t = Math.PI / 2 + (side * (90 - deg) * Math.PI) / 180;
        const [cx, cy] = toCanvas([d.x + d.r * Math.cos(t), d.y + d.r * Math.sin(t)]);
        return [cx, cy, Math.cos(t), -Math.sin(t)];
      });
      s.labelAway({ text: name, tex: name }, anchors, INK, font, 4);
    };
    diskLabel(a, n.a, 1);
    if (usesB()) diskLabel(b, n.b, -1);
    if (pointShown()) {
      const [px, py] = toCanvas(x);
      const inside = inResult(show, inA, inB);
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, 2 * Math.PI);
      ctx.fillStyle = inside ? RESULT : "#fff";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = inside ? RESULT : BAD;
      ctx.stroke();
      s.labelAway({ text: "x", tex: "x" }, pointAnchors(px, py), inside ? RESULT : BAD, font, pointGap(s, 5.5));
    }
    s.finish();
  };
};
