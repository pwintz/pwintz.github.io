// ╭───────────────────────────────────────────────────────────────╮
// │          Even and odd functions: f(−x) against f(x)            │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f with two points on it, (x, f(x)) and (−x, f(−x)), which the reader drags along the graph
// (dragging one moves the other). Dashed, in orange: the graph reflected across the vertical axis, y = f(−x), for even
// functions, or turned half a turn about the origin, y = −f(−x), for odd ones; and the point (x, f(x)) moved the same
// way, which is the point (−x, f(−x)) exactly when f(−x) = f(x) (or −f(x)) at that x. Buttons choose a function that
// has the symmetry or one that doesn't, and a menu chooses among examples of each, among them one whose domain isn't
// symmetric about 0. A box works out f(x) and f(−x) and compares them.
//
// Params:
//   kind:     "even" (default) or "odd": the symmetry that the figure checks, f(−x) = f(x) or f(−x) = −f(x).
//   example:  the id of the example shown first (see EVEN and ODD); default: the first one with the symmetry.
//   x:        where x starts (default 1.2).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect } from "./plot2d";
import {
  Widget, addChoices, addSelect, fitMenuWidth, fixed, mathLabel, pointGap, showCalc, showInstruction, showKey, showReadout,
  steadyFixedTex, texHTML,
} from "./widget";

export interface SymmetryExample {
  id: string;
  /** In the menu (plain text). */
  name: string;
  /** f(x) in TeX, such as "x^2". */
  tex: string;
  f: (x: number) => number;
  /** Whether f has the symmetry of the list it is in (even or odd). */
  symmetric: boolean;
  /** The domain, when it isn't all of ℝ. */
  domain?: [number, number];
  /** The range of the vertical axis. */
  y: [number, number];
}

export type Symmetry = "even" | "odd";

export const EVEN: SymmetryExample[] = [
  { id: "square", name: "x²", tex: "x^2", f: x => x * x, symmetric: true, y: [-1.5, 6.5] },
  { id: "cos", name: "cos x", tex: "\\cos x", f: Math.cos, symmetric: true, y: [-1.6, 1.6] },
  { id: "abs", name: "|x|", tex: "\\abs{x}", f: Math.abs, symmetric: true, y: [-1, 3] },
  { id: "quartic", name: "x⁴ − 2x²", tex: "x^4 - 2 x^2", f: x => x ** 4 - 2 * x * x, symmetric: true, y: [-1.5, 4] },
  { id: "bell", name: "e^(−x²)", tex: "e^{-x^2}", f: x => Math.exp(-x * x), symmetric: true, y: [-0.3, 1.3] },
  { id: "cube", name: "x³", tex: "x^3", f: x => x ** 3, symmetric: false, y: [-6, 6] },
  { id: "square-plus-x", name: "x² + x", tex: "x^2 + x", f: x => x * x + x, symmetric: false, y: [-1, 6] },
  { id: "exp", name: "eˣ", tex: "e^x", f: Math.exp, symmetric: false, y: [-1, 6] },
  { id: "shifted-square", name: "(x − 1)²", tex: "(x - 1)^2", f: x => (x - 1) ** 2, symmetric: false, y: [-1, 6] },
  { id: "square-on-interval", name: "x² on [−1, 2]", tex: "x^2", f: x => x * x, symmetric: false, domain: [-1, 2], y: [-1, 5] },
];

export const ODD: SymmetryExample[] = [
  { id: "cube", name: "x³", tex: "x^3", f: x => x ** 3, symmetric: true, y: [-6, 6] },
  { id: "sin", name: "sin x", tex: "\\sin x", f: Math.sin, symmetric: true, y: [-1.6, 1.6] },
  { id: "identity", name: "x", tex: "x", f: x => x, symmetric: true, y: [-3, 3] },
  { id: "x-abs-x", name: "x |x|", tex: "x \\abs{x}", f: x => x * Math.abs(x), symmetric: true, y: [-6.5, 6.5] },
  { id: "cubic", name: "x³ − 3x", tex: "x^3 - 3 x", f: x => x ** 3 - 3 * x, symmetric: true, y: [-4, 4] },
  { id: "square", name: "x²", tex: "x^2", f: x => x * x, symmetric: false, y: [-6.5, 6.5] },
  { id: "cube-plus-1", name: "x³ + 1", tex: "x^3 + 1", f: x => x ** 3 + 1, symmetric: false, y: [-6, 6] },
  { id: "exp", name: "eˣ", tex: "e^x", f: Math.exp, symmetric: false, y: [-6, 6] },
  { id: "cube-on-interval", name: "x³ on [−1, 2]", tex: "x^3", f: x => x ** 3, symmetric: false, domain: [-1, 2], y: [-6, 8.5] },
];

/** Whether x is in the example's domain. */
export const inDomain = (ex: SymmetryExample, x: number) => !ex.domain || (x >= ex.domain[0] - 1e-12 && x <= ex.domain[1] + 1e-12);

/**
 * f(−x) and what the symmetry asks it to be (f(x) for even, −f(x) for odd), rounded as the figure shows them (to
 * `digits` decimals), and whether they agree. `value` is null when −x isn't in the domain.
 */
export function compareAt(ex: SymmetryExample, kind: Symmetry, x: number, digits = 2): { value: number | null; target: number; agree: boolean } {
  const fx = ex.f(x);
  const target = kind === "even" ? fx : -fx;
  if (!inDomain(ex, -x)) return { value: null, target, agree: false };
  const value = ex.f(-x);
  return { value, target, agree: fixed(value, digits) === fixed(target, digits) };
}

/** The examples' formulas with their domains, in TeX, such as "f(x) = x^2 \text{ on } [-1, 2]". */
export const formulaTex = (ex: SymmetryExample) =>
  `f(x) = ${ex.tex}${ex.domain ? ` \\text{ for } ${ex.domain[0]} \\leq x \\leq ${ex.domain[1]}` : ""}`;

const X_RANGE: [number, number] = [-2.5, 2.5];
const F_COLOR = PLOT_COLORS[0], MIRROR_COLOR = PLOT_COLORS[1], GUIDE = "rgba(60, 64, 67, 0.55)";

export const symmetricFunction: Widget = env => {
  const p = env.params;
  const kind: Symmetry = p.kind === "odd" ? "odd" : "even";
  const examples = kind === "even" ? EVEN : ODD;
  const word = kind === "even" ? "even" : "odd";
  let has = true;
  const ofKind = (yes: boolean) => examples.filter(ex => ex.symmetric === yes);
  // The example shown for each answer (the last one chosen).
  const chosen = { true: ofKind(true)[0], false: ofKind(false)[0] };
  const asked = examples.find(ex => ex.id === p.example);
  if (asked) { has = asked.symmetric; chosen[String(has) as "true" | "false"] = asked; }
  const current = () => chosen[String(has) as "true" | "false"];
  let x = Number(p.x ?? 1.2);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";

  const keepInDomain = () => {
    const d = current().domain;
    if (d) x = Math.min(d[1], Math.max(d[0], x));
  };
  addChoices(env, `The function ${mathLabel("f")} is`, [["yes", word[0].toUpperCase() + word.slice(1)], ["no", `Not ${word}`]], has ? "yes" : "no", v => {
    has = v === "yes";
    fillMenu();
    keepInDomain();
  });
  const menu = addSelect(env, mathLabel("f(x) ="), [], current().id, v => {
    chosen[String(has) as "true" | "false"] = examples.find(ex => ex.id === v) ?? current();
    keepInDomain();
  });
  const fillMenu = () => {
    menu.innerHTML = "";
    for (const ex of ofKind(has)) menu.add(new Option(ex.name, ex.id, ex === current(), ex === current()));
  };
  fillMenu();
  keepInDomain();

  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, X_RANGE, current().y);
  let dragged = false, menuSized = false;
  // The point (x, f(x)) or the point (−x, f(−x)), whichever is nearer the pointer.
  enableDrag<1 | -1>(env.canvas, {
    pick: (px, py) => {
      const ex = current();
      let best: 1 | -1 | null = null, bestD = 18;
      for (const side of [1, -1] as const) {
        const u = side * x;
        if (!inDomain(ex, u)) continue;
        const [qx, qy] = plot.px(u, ex.f(u));
        const d = Math.hypot(qx - px, qy - py);
        if (d < bestD) { best = side; bestD = d; }
      }
      return best;
    },
    move: (side, px, py) => {
      const u = Math.min(X_RANGE[1], Math.max(X_RANGE[0], plot.fromPx(px, py)[0]));
      x = Math.round(side * u * 100) / 100 + 0;
      keepInDomain();
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene, ex = current();
    if (!menuSized && menu.offsetParent) menuSized = fitMenuWidth(menu, examples.map(e => e.name));
    const fx = ex.f(x), { value, agree } = compareAt(ex, kind, x);
    const lo = Math.min(-9.99, ex.y[0]), hi = Math.max(9.99, ex.y[1]);
    const X = (v: number) => steadyFixedTex(v, X_RANGE[0], X_RANGE[1]);
    const at = (v: number) => `f(${X(v)})`;
    // f(x) and f(−x) (the menu gives the formula), and whether f(−x) = f(x) (or −f(x)) at this x.
    const lines = [`${at(x)} = ${steadyFixedTex(fx, lo, hi)}`];
    if (value === null) {
      const [a, b] = ex.domain ?? X_RANGE;
      lines.push(`${at(-x)} \\text{ is undefined}`, `${X(-x)} \\notin [${a}, ${b}]`);
    } else {
      lines.push(`${at(-x)} = ${steadyFixedTex(value, lo, hi)}`);
      lines.push(`${at(-x)} ${agree ? "=" : "\\neq"} ${kind === "even" ? "" : "-"}${at(x)}`);
    }
    showCalc(env, lines);
    showKey(env, [
      { line: "solid", color: F_COLOR, label: texHTML(env, "y = f(x)") },
      { line: "dashed", color: MIRROR_COLOR, label: texHTML(env, kind === "even" ? "y = f(-x)" : "y = -f(-x)") },
    ]);
    if (!dragged) showInstruction(env, "Drag a point along the graph", "bottom-left");
    else showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    plot = new Plot2D(s, canvasRect(s, 4, env.calc, env.key), X_RANGE, ex.y);
    plot.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: Math.abs(x) > 0.05 ? [x, -x] : [] });

    // The graph, on its domain, with dots at the ends of a closed interval; and the graph moved by the symmetry:
    // reflected across the vertical axis, or turned half a turn about the origin.
    const [a, b] = ex.domain ?? X_RANGE;
    const xs = (n: number) => Array.from({ length: n + 1 }, (_, k) => a + ((b - a) * k) / n);
    const mirror = (u: number): [number, number] => [-u, kind === "even" ? ex.f(u) : -ex.f(u)];
    const graph = (u: number): [number, number] => [u, ex.f(u)];
    plot.clipped(() => {
      plot.path(xs(400).map(graph), F_COLOR, 2.5);
      plot.path(xs(400).map(mirror), MIRROR_COLOR, 2.25, [7, 6]);
    });
    if (ex.domain) for (const e of ex.domain) plot.dot(e, ex.f(e), 4, F_COLOR);
    // Labels keep off the curves (as a few long pieces, so that crossing a curve costs a label about as much as crossing
    // a line), the axes, and the numbers under the horizontal axis.
    const avoid = (pts: [number, number][]) => pts.map(q => plot.px(...q)).forEach((q, i, all) => {
      if (i > 0 && Math.abs(q[1]) < 1e5 && Math.abs(all[i - 1][1]) < 1e5) s.avoidSegment(...all[i - 1], ...q);
    });
    avoid(xs(40).map(graph));
    avoid(xs(40).map(mirror));
    const [left, top] = plot.px(X_RANGE[0], ex.y[1]), [right, bottom] = plot.px(X_RANGE[1], ex.y[0]), [ax, ay] = plot.px(0, 0);
    s.avoidSegment(left, ay, right, ay);
    s.avoidSegment(left, ay + s.px(12), right, ay + s.px(12));
    s.avoidSegment(ax, top, ax, bottom);

    // Guides from x and −x on the axis to the points; the point (x, f(x)) moved by the symmetry, and the way it moves.
    const P: [number, number] = [x, fx], M = mirror(x), Q: [number, number] = [-x, value ?? 0];
    plot.clipped(() => {
      plot.path([[x, 0], P], GUIDE, 1.25, [4, 4], true);
      if (value !== null) plot.path([[-x, 0], Q], GUIDE, 1.25, [4, 4], true);
      plot.path([P, M], MIRROR_COLOR, 1.5, [3, 4], true);
    });
    const avoidDot = (q: [number, number], r: number) => {
      const [cx, cy] = plot.px(...q);
      s.avoidSegment(cx - r, cy, cx + r, cy);
      s.avoidSegment(cx, cy - r, cx, cy + r);
    };
    plot.dot(M[0], M[1], 9, MIRROR_COLOR, true);
    avoidDot(M, 9);
    plot.dot(x, fx, 6, F_COLOR);
    avoidDot(P, 6);
    if (value !== null) { plot.dot(-x, value, 6, F_COLOR); avoidDot(Q, 6); }
    // x and −x on the axis, on the side away from their points.
    if (Math.abs(x) > 0.05) {
      const [ux, uy] = plot.px(x, 0), [vx, vy] = plot.px(-x, 0);
      plot.label({ text: "x", tex: "x" }, x, 0, GUIDE, [[ux, uy, 0, fx >= 0 ? 1 : -1]], 6);
      plot.label({ text: "−x", tex: "-x" }, -x, 0, GUIDE, [[vx, vy, 0, (value ?? 0) >= 0 ? 1 : -1]], 6);
    }
    // The labels of the two points of the graph: on the side away from the vertical axis if it is clear (the space between
    // the points is the other point's), or else on another side (none for (−x, f(−x)) when the points are too close
    // together for two labels).
    const outward = (q: [number, number]): [number, number, number, number][] => {
      const [qx, qy] = plot.px(...q), o = q[0] >= 0 ? 1 : -1, d = Math.SQRT1_2;
      return [[qx, qy, o, 0], [qx, qy, o * d, d], [qx, qy, o * d, -d], [qx, qy, 0, 1], [qx, qy, 0, -1], [qx, qy, -o, 0]];
    };
    plot.label({ text: "(x, f(x))", tex: "(x, f(x))" }, x, fx, F_COLOR, outward(P), pointGap(s, 6));
    if (value !== null && Math.abs(plot.px(x, 0)[0] - plot.px(-x, 0)[0]) > s.px(70)) {
      plot.label({ text: "(−x, f(−x))", tex: "(-x, f(-x))" }, -x, value, F_COLOR, outward(Q), pointGap(s, agree ? 9 : 6));
    }
    s.finish();
  };
};
