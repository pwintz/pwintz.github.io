// ╭───────────────────────────────────────────────────────────────╮
// │   Voltage between two points of a circuit                       │
// ╰───────────────────────────────────────────────────────────────╯
// A 9 V battery driving a 100 Ω resistor and a 200 Ω resistor in series, drawn as a loop of wires. The reader drags two
// points, a (dark) and b (dark red), which slide along the wires. A box below works out the voltage from a to b as the
// change in the electric potential energy of a charge q = 2 C moved from a to b, divided by q: V = ΔU/q. Every point of
// one wire has the same potential, so the voltage changes only when a point crosses the battery or a resistor.
//
// Params (all optional):
//   a, b:  the points at the start, as [x, y] on the wires of the loop (default [3, 0] on the bottom wire, the battery's
//          negative side, and [6, 2.6] on the wire between the resistors).

import { DARK_RED } from "../common/scene3d";
import { INK, begin2D } from "./kit";
import { dragPoints } from "./plane_arrows";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, showCalc, showInstruction, texColor, texHTML } from "./widget";

type Pt = [number, number];

/** The wires of the loop, by node, with each node's potential (in volts, the battery's negative side at 0). */
export const NODES: { potential: number; wires: [Pt, Pt][] }[] = [
  { potential: 9, wires: [[[0, 1.7], [0, 3]], [[0, 3], [2, 3]]] },
  { potential: 6, wires: [[[4, 3], [6, 3]], [[6, 3], [6, 2]]] },
  { potential: 0, wires: [[[6, 1], [6, 0]], [[6, 0], [0, 0]], [[0, 0], [0, 1.3]]] },
];
/** The charge moved from a to b, in coulombs. */
export const MOVED_CHARGE = 2;

/** The point of the wires nearest p, and the index of its node in NODES. */
export function nearestOnWires(p: Pt): { at: Pt; node: number } {
  let best = { at: p, node: 0, d: Infinity };
  NODES.forEach((n, i) => {
    for (const [a, b] of n.wires) {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));
      const at: Pt = [a[0] + t * dx, a[1] + t * dy];
      const d = Math.hypot(at[0] - p[0], at[1] - p[1]);
      if (d < best.d) best = { at, node: i, d };
    }
  });
  return { at: best.at, node: best.node };
}

/** The lines of TeX for the box: the charge, the change in its energy, and V = ΔU/q. */
export function voltageLines(a: Pt, b: Pt, colors: { a: string; b: string } = { a: "#000000", b: "#000000" }): string[] {
  const dv = NODES[nearestOnWires(b).node].potential - NODES[nearestOnWires(a).node].potential;
  const du = MOVED_CHARGE * dv;
  const A = texColor(colors.a, "a"), B = texColor(colors.b, "b");
  return [
    `\\text{charge moved from } ${A} \\text{ to } ${B}{:} \\quad q = ${MOVED_CHARGE} \\text{ C}`,
    `\\text{change in its energy}{:} \\quad \\Delta U = ${du} \\text{ J}`,
    `\\displaystyle V = \\frac{\\Delta U}{q} = \\frac{${du} \\text{ J}}{${MOVED_CHARGE} \\text{ C}} = ${dv} \\text{ V}`,
  ];
}

/** A resistor's zigzag from a to b (plot coordinates), with `teeth` peaks of height h on each side. */
function zigzag(a: Pt, b: Pt, h: number, teeth = 3): Pt[] {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
  const pts: Pt[] = [a];
  const n = teeth * 2;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, side = i % 2 === 0 ? 1 : -1;
    pts.push([a[0] + t * dx + side * h * nx, a[1] + t * dy + side * h * ny]);
  }
  pts.push(b);
  return pts;
}

const A_COLOR = INK, B_COLOR = DARK_RED, DOT = 7;

export const circuitVoltage: Widget = env => {
  const p = env.params;
  const start = (v: unknown, fallback: Pt): Pt => (Array.isArray(v) && v.length === 2 ? nearestOnWires(v.map(Number) as Pt).at : fallback);
  const points: Record<string, Pt> = { a: start(p.a, [3, 0]), b: start(p.b, [6, 2.6]) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let plot: Plot2D | null = null;
  dragPoints(env, () => plot!, points, 0, () => {}, () => {}, (_, q) => nearestOnWires(q).at);
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = begin2D(env);
    showInstruction(env, `Drag ${T(texColor(A_COLOR, "a"))} and ${T(texColor(B_COLOR, "b"))}`);
    showCalc(env, voltageLines(points.a, points.b, { a: A_COLOR, b: B_COLOR }), "bottom-left");
    const rect = canvasRect(s, 4, env.calc, env.readout);
    const [xr, yr] = equalRanges([-1.6, 7.6], [-0.6, 3.6], rect.w, rect.h);
    const pl = new Plot2D(s, rect, xr, yr);
    plot = pl;
    // The wires, the battery (the long plate is its positive side), and the resistors.
    for (const n of NODES) for (const [a, b] of n.wires) pl.segment(a, b, INK, 2.5);
    pl.segment([-0.35, 1.7], [0.35, 1.7], INK, 3);
    pl.segment([-0.18, 1.3], [0.18, 1.3], INK, 5);
    pl.path(zigzag([2, 3], [4, 3], 0.18), INK, 2.5);
    pl.path(zigzag([6, 2], [6, 1], 0.18), INK, 2.5);
    for (const n of NODES) for (const [a, b] of n.wires) s.avoidSegment(...pl.px(...a), ...pl.px(...b));
    const lab = (text: string, tex: string, x: number, y: number, dx: number, dy: number) => pl.label({ text, tex }, x, y, INK, [[...pl.px(x, y), dx, dy]], 8);
    lab("9 V", "9 \\text{ V}", -0.35, 1.5, -1, 0);
    lab("+", "+", 0.35, 1.7, 1, -1);
    lab("100 Ω", "100 \\ \\Omega", 3, 3.2, 0, -1);
    lab("200 Ω", "200 \\ \\Omega", 6.2, 1.5, 1, 0);
    // The two points that the reader drags.
    pl.dot(points.a[0], points.a[1], DOT, A_COLOR);
    pl.dot(points.b[0], points.b[1], DOT, B_COLOR);
    pl.pointLabel({ text: "a", tex: "a" }, points.a[0], points.a[1], A_COLOR, DOT);
    pl.pointLabel({ text: "b", tex: "b" }, points.b[0], points.b[1], B_COLOR, DOT);
    s.finish();
  };
};
