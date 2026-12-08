// ╭───────────────────────────────────────────────────────────────╮
// │      Sets as disks in a Venn diagram: operations and relations  │
// ╰───────────────────────────────────────────────────────────────╯
// A rectangle for the set X that the sets are in, with a disk for a set A (and one for a set B). For an operation
// (complement, union, intersection, set difference, symmetric difference), the result is shaded in blue, with its
// boundary in blue, and a box gives its definition in set-builder notation. A point x that the reader drags shows the
// definition at work: a verdict says whether x is in A and in B, and so whether x is in the result. For a relation
// (subset, disjoint), the verdict says whether A and B have it, and the elements that break it are shaded in
// vermillion: the part of A outside B (subset) or the part in both sets (disjoint). The reader drags the disks.
// The verdict, the definition, the key, and the buttons for choosing what to show go in a panel on the right (below
// the canvas on a narrow screen).
//
// Params (all optional):
//   show:   what to show: "complement", "union", "intersection", "difference" (A \ B), "symmetric-difference",
//           "subset" (whether A ⊆ B), or "disjoint" (whether A and B are disjoint); or a list of these, for buttons
//           that choose one (the first is shown at the start). Default "union".
//   a, b:   the disks A and B, each as [x, y, r]: the center and the radius, in a rectangle X from (−2.4, −2) to (2.4, 2).
//           Default: two disks of radius 1.15 that overlap.
//   names:  the names of the sets, as TeX: { x: "X", a: "A", b: "B" } (each optional).
//   point:  the point x at the start, as [x, y], or false for no point (default: a point in A outside B).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { Pt } from "./geometry";
import { Widget, addChoices, mathLabel, showCalc, showKey, showReadout, texColor, texHTML } from "./widget";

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

// ⋘──────── The figure ────────⋙

const INK = "#2f3542";
const RESULT = OKABE_ITO.blue;
const BAD = OKABE_ITO.vermillion;
const GOOD = OKABE_ITO.bluishGreen;
const FILL = "rgba(0, 114, 178, 0.25)";
const BAD_FILL = "rgba(213, 94, 0, 0.35)";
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
  const hasPoint = p.point !== false;
  let x: Pt = startPoint && startPoint.length === 2 ? [startPoint[0], startPoint[1]] : [a.x - 0.6 * a.r, a.y + 0.2];
  const s = env.scene;
  const usesB = () => show !== "complement";
  const pointShown = () => hasPoint && isOperation(show);

  // ── Panel ──
  const panel = document.createElement("div");
  panel.className = "dict-figure__panel";
  env.canvas.parentElement!.append(panel);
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

  type Target = "x" | "a" | "b";
  enableDrag<Target>(env.canvas, {
    pick: (cx, cy) => {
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
      if (target === "x") {
        const [wx, wy] = toWorld(cx, cy);
        x = [clampTo(wx, -HALF_W + 0.05, HALF_W - 0.05), clampTo(wy, -HALF_H + 0.05, HALF_H - 0.05)];
      } else {
        // The disk moves with the pointer and stays inside X.
        const d = target === "a" ? a : b;
        d.x = clampTo(d.x + dx / k, -HALF_W + d.r, HALF_W - d.r);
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
      showCalc(env, [texColor(RESULT, definitionTex(show, n))]);
      if (pointShown()) {
        const inside = inResult(show, inA, inB);
        const verdict = `${T(membershipTex(show, inA, inB, n))}, so ${T(`x ${inside ? "\\in" : "\\notin"} ${resultTex(show, n)}`)}.`;
        showReadout(env, verdict, "bottom-left", { accent: inside ? RESULT : BAD });
      } else showReadout(env, "");
      showKey(env, []);
    } else {
      showCalc(env, []);
      const holds = show === "subset" ? diskSubset(a, b) : disksDisjoint(a, b);
      const verdict = show === "subset"
        ? holds ? `Every element of ${T(n.a)} is in ${T(n.b)}, so ${T(`${n.a} \\subseteq ${n.b}`)}.`
          : `Some elements of ${T(n.a)} are not in ${T(n.b)}, so ${T(`${n.a} \\not\\subseteq ${n.b}`)}.`
        : holds ? `No element is in both ${T(n.a)} and ${T(n.b)}, so ${T(n.a)} and ${T(n.b)} are disjoint.`
          : `Some elements are in both ${T(n.a)} and ${T(n.b)}, so ${T(n.a)} and ${T(n.b)} are not disjoint.`;
      showReadout(env, verdict, "bottom-left", { accent: holds ? GOOD : BAD });
      showKey(env, holds ? [] : [{
        symbol: "■", color: BAD,
        label: show === "subset" ? `Elements of ${T(`${n.a} \\setdiff ${n.b}`)}` : `Elements of ${T(`${n.a} \\cap ${n.b}`)}`,
      }]);
    }

    // showReadout puts the verdict over the canvas, since the figure has no controls panel; it goes in this panel.
    if (env.readout.parentElement !== panel) panel.insertBefore(env.readout, env.calc);

    // ── Layout ──
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const ctx = s.ctx;
    const narrow = s.width < 520;
    panel.classList.toggle("is-below", narrow);
    const right = narrow ? 0 : panel.offsetWidth + 16;
    const margin = s.px(16);
    k = Math.min((s.width - right - 2 * margin) / (2 * HALF_W), (s.height - 2 * margin) / (2 * HALF_H));
    ox = (s.width - right) / 2;
    oy = s.height / 2;

    // Paths in canvas pixels.
    const [rx0, ry0] = toCanvas([-HALF_W, HALF_H]);
    const rect = () => ctx.rect(rx0, ry0, 2 * HALF_W * k, 2 * HALF_H * k);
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
    if (show === "disjoint") fillWith(BAD_FILL, [() => circle(a)], () => circle(b));

    // ── Outlines ──
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    rect();
    circle(a);
    if (usesB()) circle(b);
    ctx.stroke();
    // The labels keep clear of the circles.
    for (const d of usesB() ? [a, b] : [a]) {
      for (let i = 0; i < 48; i++) {
        const [x0, y0] = toCanvas([d.x + d.r * Math.cos((i * Math.PI) / 24), d.y + d.r * Math.sin((i * Math.PI) / 24)]);
        const [x1, y1] = toCanvas([d.x + d.r * Math.cos(((i + 1) * Math.PI) / 24), d.y + d.r * Math.sin(((i + 1) * Math.PI) / 24)]);
        s.avoidSegment(x0, y0, x1, y1);
      }
    }
    // For an operation, the parts of the curves that bound the result, in its color: where the result is on one side
    // of the curve and not on the other.
    if (isOperation(show)) {
      const eps = 1.5 / k;
      const member = (q: Pt) => Math.abs(q[0]) < HALF_W && Math.abs(q[1]) < HALF_H && inResult(show, inDisk(a, q), inDisk(b, q));
      const curves: { at: (t: number) => Pt; normal: (t: number) => Pt }[] = [];
      const diskCurve = (d: Disk) => ({
        at: (t: number): Pt => [d.x + d.r * Math.cos(2 * Math.PI * t), d.y + d.r * Math.sin(2 * Math.PI * t)],
        normal: (t: number): Pt => [Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)],
      });
      curves.push(diskCurve(a));
      if (usesB()) curves.push(diskCurve(b));
      // The rectangle, as a curve around it from its lower-left corner.
      const perimeter = 4 * (HALF_W + HALF_H);
      curves.push({
        at: t => {
          let u = t * perimeter;
          if (u < 2 * HALF_W) return [-HALF_W + u, -HALF_H];
          u -= 2 * HALF_W;
          if (u < 2 * HALF_H) return [HALF_W, -HALF_H + u];
          u -= 2 * HALF_H;
          if (u < 2 * HALF_W) return [HALF_W - u, HALF_H];
          return [-HALF_W, HALF_H - (u - 2 * HALF_W)];
        },
        normal: t => {
          const u = t * perimeter;
          return u < 2 * HALF_W ? [0, -1] : u < 2 * (HALF_W + HALF_H) ? [1, 0] : u < 2 * (2 * HALF_W + HALF_H) ? [0, 1] : [-1, 0];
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

    // ── Labels ──
    const font = `${s.px(17)}px serif`;
    s.labelAway({ text: n.x, tex: n.x }, [[rx0, ry0, 1, 1]], INK, font, 4);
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
      s.labelAway({ text: "x", tex: "x" }, [[px, py, 0.7, -0.7], [px, py, -0.7, -0.7], [px, py, 0.7, 0.7], [px, py, -0.7, 0.7]], inside ? RESULT : BAD, font, 6);
    }
    s.finish();
  };
};
