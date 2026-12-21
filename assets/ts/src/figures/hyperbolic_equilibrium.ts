// ╭───────────────────────────────────────────────────────────────╮
// │    Hyperbolic and nonhyperbolic equilibria and fixed points     │
// ╰───────────────────────────────────────────────────────────────╯
// The solutions near the equilibrium x* = 0 of a system ẋ = f(x) in the plane, or, with `time: discrete`, the orbits
// near the fixed point x* = 0 of a map g, x ↦ g(x). Buttons above the plot choose a hyperbolic or a nonhyperbolic
// example, and a menu chooses among several of each kind, linear and nonlinear. The figure draws the solutions (or
// orbits) from starting points that the reader drags, the lines of eigenvectors of the Jacobian matrix at x* (for real
// eigenvalues), dashed, in the colors of their eigenvalues, and x* in black. A box gives the system, the Jacobian matrix
// at x*, its eigenvalues, and the real part (or, for a map, the absolute value) of each, compared with 0 (or with 1).
//
// Params:
//   time:    "continuous" (default) or "discrete".
//   kind:    "hyperbolic" (default) or "nonhyperbolic": the kind shown first.
//   system:  the id of the example shown first (default: the first of its kind; see FLOWS and MAPS).

import { enableDrag } from "../common/drag_points";
import { eigenpairs } from "./eigen_drag";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { firstStretchIn, integrate } from "./plane_figure";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addChoices, addSelect, fixed, mathLabel, showCalc, showInstruction, showReadout, texColor, texNumber } from "./widget";

type Mat = [[number, number], [number, number]];

export interface DynSystem {
  id: string;
  /** The name in the menu. */
  name: string;
  hyperbolic: boolean;
  /** The system, in TeX (a line, or a line for each equation when one line would be too wide). */
  tex: string | string[];
  /** The right side f of ẋ = f(x), or the map g. */
  f: (p: Pt) => Pt;
  /** The Jacobian matrix of f (or g) at x* = 0. */
  J: Mat;
  /** Where the solutions (or orbits) start. */
  starts: Pt[];
  /** How long each solution is followed (default 6), or how many steps of each orbit are drawn (default 30). */
  t?: number;
}

const r2 = (p: Pt) => p[0] * p[0] + p[1] * p[1];

/** Systems ẋ = f(x) with an equilibrium at 0. */
export const FLOWS: DynSystem[] = [
  {
    id: "saddle", name: "Saddle", hyperbolic: true, tex: "\\dot{x}_1 = x_1, \\quad \\dot{x}_2 = -x_2",
    f: ([x, y]) => [x, -y], J: [[1, 0], [0, -1]], starts: [[0.4, 1.8], [-0.4, 1.8], [0.4, -1.8], [-0.4, -1.8]], t: 4,
  },
  {
    id: "sink", name: "Sink", hyperbolic: true, tex: "\\dot{x}_1 = -x_1, \\quad \\dot{x}_2 = -2 x_2",
    f: ([x, y]) => [-x, -2 * y], J: [[-1, 0], [0, -2]], starts: [[1.8, 1.6], [-1.8, 1.2], [1.2, -1.8], [-1.6, -1.7]], t: 6,
  },
  {
    id: "source", name: "Source", hyperbolic: true, tex: "\\dot{x}_1 = x_1, \\quad \\dot{x}_2 = 2 x_2",
    f: ([x, y]) => [x, 2 * y], J: [[1, 0], [0, 2]], starts: [[0.3, 0.15], [-0.3, 0.1], [0.25, -0.15], [-0.3, -0.12]], t: 4,
  },
  {
    id: "spiral-sink", name: "Spiral sink", hyperbolic: true, tex: "\\dot{x}_1 = -0.2 x_1 - x_2, \\quad \\dot{x}_2 = x_1 - 0.2 x_2",
    f: ([x, y]) => [-0.2 * x - y, x - 0.2 * y], J: [[-0.2, -1], [1, -0.2]], starts: [[1.8, 0], [-1.5, -1.2]], t: 20,
  },
  {
    id: "nonlinear-saddle", name: "Nonlinear saddle", hyperbolic: true, tex: "\\dot{x}_1 = x_1 + x_2^2, \\quad \\dot{x}_2 = -x_2",
    f: ([x, y]) => [x + y * y, -y], J: [[1, 0], [0, -1]], starts: [[-0.6, 1.8], [-1.6, 1.8], [-0.6, -1.8], [-1.6, -1.8]], t: 4,
  },
  {
    id: "damped-pendulum", name: "Pendulum", hyperbolic: true,
    tex: "\\dot{x}_1 = x_2, \\quad \\dot{x}_2 = -\\sin x_1 - 0.5 x_2",
    f: ([x, y]) => [y, -Math.sin(x) - 0.5 * y], J: [[0, 1], [-1, -0.5]], starts: [[1.8, 0], [-1.8, 1.2]], t: 25,
  },
  {
    id: "center", name: "Center", hyperbolic: false, tex: "\\dot{x}_1 = -x_2, \\quad \\dot{x}_2 = x_1",
    f: ([x, y]) => [-y, x], J: [[0, -1], [1, 0]], starts: [[0.6, 0], [1.2, 0], [1.8, 0]], t: 6.3,
  },
  {
    id: "slow-spiral-in", name: "Slow spiral in", hyperbolic: false,
    tex: ["\\dot{x}_1 = -x_2 - x_1 (x_1^2 + x_2^2)", "\\dot{x}_2 = x_1 - x_2 (x_1^2 + x_2^2)"],
    f: p => [-p[1] - p[0] * r2(p), p[0] - p[1] * r2(p)], J: [[0, -1], [1, 0]], starts: [[1.8, 0]], t: 30,
  },
  {
    id: "slow-spiral-out", name: "Slow spiral out", hyperbolic: false,
    tex: ["\\dot{x}_1 = -x_2 + x_1 (x_1^2 + x_2^2)", "\\dot{x}_2 = x_1 + x_2 (x_1^2 + x_2^2)"],
    f: p => [-p[1] + p[0] * r2(p), p[0] + p[1] * r2(p)], J: [[0, -1], [1, 0]], starts: [[0.25, 0]], t: 8,
  },
  {
    id: "saddle-node", name: "Saddle-node", hyperbolic: false, tex: "\\dot{x}_1 = x_1^2, \\quad \\dot{x}_2 = -x_2",
    f: ([x, y]) => [x * x, -y], J: [[0, 0], [0, -1]], starts: [[-1.8, 1.6], [-0.7, 1.8], [0.4, 1.8], [-1.2, -1.8]], t: 6,
  },
  {
    id: "slow-sink", name: "Slow sink", hyperbolic: false, tex: "\\dot{x}_1 = -x_1^3, \\quad \\dot{x}_2 = -x_2",
    f: ([x, y]) => [-x * x * x, -y], J: [[0, 0], [0, -1]], starts: [[1.8, 1.8], [-1.8, 1.2], [1.4, -1.8], [-1.2, -1.6]], t: 8,
  },
  {
    id: "line-of-equilibria", name: "Line of equilibria", hyperbolic: false, tex: "\\dot{x}_1 = 0, \\quad \\dot{x}_2 = -x_2",
    f: ([, y]) => [0, -y], J: [[0, 0], [0, -1]], starts: [[-1.2, 1.8], [0.6, 1.8], [1.4, -1.8]], t: 5,
  },
];

const C40 = 0.85 * Math.cos((40 * Math.PI) / 180), S40 = 0.85 * Math.sin((40 * Math.PI) / 180);
const C30 = Math.cos(Math.PI / 6), S30 = Math.sin(Math.PI / 6);
const column = (a: string, b: string) => `g(\\vect{x}) = \\begin{bmatrix} ${a} \\\\ ${b} \\end{bmatrix}`;

/** Maps g with a fixed point at 0. */
export const MAPS: DynSystem[] = [
  {
    id: "saddle", name: "Saddle", hyperbolic: true, tex: column("2 x_1", "0.5 x_2"),
    f: ([x, y]) => [2 * x, 0.5 * y], J: [[2, 0], [0, 0.5]], starts: [[0.1, 1.8], [-0.25, 1.7], [0.2, -1.8], [-0.1, -1.6]],
  },
  {
    id: "sink", name: "Sink", hyperbolic: true, tex: column("0.7 x_1", "0.5 x_2"),
    f: ([x, y]) => [0.7 * x, 0.5 * y], J: [[0.7, 0], [0, 0.5]], starts: [[1.8, 1.8], [-1.8, 1.2], [1.2, -1.8], [-1.6, -1.6]],
  },
  {
    id: "spiral-sink", name: "Spiral sink", hyperbolic: true,
    tex: "g(\\vect{x}) = 0.85 \\begin{bmatrix} \\cos 40^{\\circ} & -\\sin 40^{\\circ} \\\\ \\sin 40^{\\circ} & \\cos 40^{\\circ} \\end{bmatrix} \\vect{x}",
    f: ([x, y]) => [C40 * x - S40 * y, S40 * x + C40 * y], J: [[C40, -S40], [S40, C40]], starts: [[1.8, 0], [-1.2, -1.2]],
  },
  {
    id: "flip-saddle", name: "Flipping saddle", hyperbolic: true, tex: column("-1.5 x_1", "0.6 x_2"),
    f: ([x, y]) => [-1.5 * x, 0.6 * y], J: [[-1.5, 0], [0, 0.6]], starts: [[0.12, 1.8], [-0.12, -1.8]],
  },
  {
    id: "nonlinear-saddle", name: "Nonlinear saddle", hyperbolic: true, tex: column("2 x_1 + x_2^2", "0.5 x_2"),
    f: ([x, y]) => [2 * x + y * y, 0.5 * y], J: [[2, 0], [0, 0.5]], starts: [[-1.2, 1.8], [-1.4, 1.6], [-1.2, -1.8]],
  },
  {
    id: "rotation", name: "Rotation", hyperbolic: false,
    tex: "g(\\vect{x}) = \\begin{bmatrix} \\cos 30^{\\circ} & -\\sin 30^{\\circ} \\\\ \\sin 30^{\\circ} & \\cos 30^{\\circ} \\end{bmatrix} \\vect{x}",
    f: ([x, y]) => [C30 * x - S30 * y, S30 * x + C30 * y], J: [[C30, -S30], [S30, C30]], starts: [[0.8, 0], [1.6, 0]], t: 12,
  },
  {
    id: "slow-sink", name: "Slow sink", hyperbolic: false, tex: column("x_1 - x_1^3", "0.5 x_2"),
    f: ([x, y]) => [x - x * x * x, 0.5 * y], J: [[1, 0], [0, 0.5]], starts: [[0.9, 1.8], [-0.9, 1.2], [0.6, -1.8]],
  },
  {
    id: "slow-source", name: "Slow source", hyperbolic: false, tex: column("x_1 + x_1^3", "0.5 x_2"),
    f: ([x, y]) => [x + x * x * x, 0.5 * y], J: [[1, 0], [0, 0.5]], starts: [[0.3, 1.8], [-0.4, -1.8]],
  },
  {
    id: "shear", name: "Shear", hyperbolic: false, tex: column("x_1 + x_2", "x_2"),
    f: ([x, y]) => [x + y, y], J: [[1, 1], [0, 1]], starts: [[-1.8, 0.3], [1.8, -0.4], [-1.6, -0.15]], t: 12,
  },
];

/** The eigenvalues of a 2 × 2 matrix: two real ones (the larger first), or a pair a ± bi with b > 0. */
export type Eigenvalues = { real: true; values: [number, number] } | { real: false; re: number; im: number };

export function eigenvalues2(m: Mat): Eigenvalues {
  const [[a, b], [c, d]] = m;
  const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
  if (disc >= -1e-12) {
    const root = Math.sqrt(Math.max(0, disc));
    return { real: true, values: [(tr + root) / 2, (tr - root) / 2] };
  }
  return { real: false, re: tr / 2, im: Math.sqrt(-disc) / 2 };
}

/** Whether x* is hyperbolic: every eigenvalue has a nonzero real part (flows) or an absolute value other than 1 (maps). */
export function isHyperbolic(m: Mat, time: "continuous" | "discrete"): boolean {
  const e = eigenvalues2(m), tol = 1e-9;
  if (time === "continuous") return e.real ? e.values.every(l => Math.abs(l) > tol) : Math.abs(e.re) > tol;
  return e.real ? e.values.every(l => Math.abs(Math.abs(l) - 1) > tol) : Math.abs(Math.hypot(e.re, e.im) - 1) > tol;
}

/** A number in TeX with at most two decimals, without zeros at the end ("1", "-0.25", "0.5"). */
export const shortTex = (v: number) => texNumber(fixed(v, 2).replace(/\.?0+$/, ""));

/**
 * The lines of TeX for the eigenvalues of `m` and for the test of each: its real part compared with 0 (flows), or its
 * absolute value compared with 1 (maps). `colors` are the colors of λ₁ and λ₂ (the eigenvector lines' colors).
 */
export function eigenLines(m: Mat, time: "continuous" | "discrete", colors: [string, string] = ["#000", "#000"]): string[] {
  const e = eigenvalues2(m);
  const flow = time === "continuous";
  const test = (name: string, v: number) => {
    const part = flow ? `\\operatorname{Re} ${name}` : `\\abs{${name}}`;
    const ok = flow ? Math.abs(v) > 1e-9 : Math.abs(v - 1) > 1e-9;
    return `${part} = ${shortTex(v)}${ok ? ` \\neq ${flow ? 0 : 1}` : ""}`;
  };
  if (!e.real) {
    const l = "\\lambda", im = shortTex(e.im);
    const re = Math.abs(e.re) < 1e-12 ? "" : `${shortTex(e.re)} `;
    return [`${l} = ${re}\\pm ${im === "1" ? "" : `${im} `}i`, test(l, flow ? e.re : Math.hypot(e.re, e.im))];
  }
  const [l1, l2] = [texColor(colors[0], "\\lambda_1"), texColor(colors[1], "\\lambda_2")];
  const [a, b] = e.values;
  if (Math.abs(a - b) < 1e-12) {
    const l = `${texColor(colors[0], "\\lambda_1")} = ${texColor(colors[0], "\\lambda_2")}`;
    return [`${l} = ${shortTex(a)}`, test("\\lambda_1", flow ? a : Math.abs(a))];
  }
  return [
    `${l1} = ${shortTex(a)}, \\quad ${l2} = ${shortTex(b)}`,
    `${test(l1, flow ? a : Math.abs(a))}, \\quad ${test(l2, flow ? b : Math.abs(b))}`,
  ];
}

/** The orbit x₀, g(x₀), g(g(x₀)), …: `steps` steps, stopping early once it is farther than `bound` from the origin. */
export function orbit(g: (p: Pt) => Pt, x0: Pt, steps: number, bound: number): Pt[] {
  const pts: Pt[] = [x0];
  let p = x0;
  for (let k = 0; k < steps; k++) {
    p = g(p);
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) break;
    pts.push(p);
    if (Math.hypot(p[0], p[1]) > bound) break;
  }
  return pts;
}

const MAT_TEX = (m: Mat) => `\\begin{bmatrix} ${shortTex(m[0][0])} & ${shortTex(m[0][1])} \\\\ ${shortTex(m[1][0])} & ${shortTex(m[1][1])} \\end{bmatrix}`;
const PATH_COLOR = PLOT_COLORS[0], LINE_COLORS: [string, string] = [PLOT_COLORS[1], PLOT_COLORS[2]];
const HALF = 2;

export const hyperbolicEquilibrium: Widget = env => {
  const p = env.params;
  const time = p.time === "discrete" ? "discrete" : "continuous";
  const flow = time === "continuous";
  const systems = (flow ? FLOWS : MAPS).map(sys => ({ ...sys, starts: sys.starts.map(q => [...q] as Pt) }));
  let kind: "hyperbolic" | "nonhyperbolic" = p.kind === "nonhyperbolic" ? "nonhyperbolic" : "hyperbolic";
  const ofKind = (k: typeof kind) => systems.filter(sys => sys.hyperbolic === (k === "hyperbolic"));
  // The example shown for each kind (the last one chosen).
  const chosen = { hyperbolic: ofKind("hyperbolic")[0], nonhyperbolic: ofKind("nonhyperbolic")[0] };
  const asked = systems.find(sys => sys.id === p.system);
  if (asked) { kind = asked.hyperbolic ? "hyperbolic" : "nonhyperbolic"; chosen[kind] = asked; }
  const current = () => chosen[kind];
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";

  const name = flow ? "equilibrium" : "fixed point";
  addChoices(env, `The ${name} ${mathLabel("\\vect{x}^{\\ast}")} is`, [["hyperbolic", "Hyperbolic"], ["nonhyperbolic", "Not hyperbolic"]], kind, v => {
    kind = v;
    fillMenu();
  });
  const menu = addSelect(env, "Example", [], current().id, v => {
    chosen[kind] = systems.find(sys => sys.id === v) ?? chosen[kind];
  });
  const fillMenu = () => {
    menu.innerHTML = "";
    for (const sys of ofKind(kind)) menu.add(new Option(sys.name, sys.id, sys === current(), sys === current()));
  };
  fillMenu();

  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-HALF, HALF], [-HALF, HALF]);
  let dragged = false;
  enableDrag<number>(env.canvas, {
    pick: (x, y) => {
      let best: number | null = null, bestD = 16;
      current().starts.forEach((q, i) => {
        const [px, py] = plot.px(...q);
        const d = Math.hypot(px - x, py - y);
        if (d < bestD) { best = i; bestD = d; }
      });
      return best;
    },
    move: (i, x, y) => {
      const [u, v] = plot.fromPx(x, y);
      const lim = (r: [number, number], w: number) => Math.max(r[0] + 0.02 * (r[1] - r[0]), Math.min(r[1] - 0.02 * (r[1] - r[0]), w));
      current().starts[i] = [lim(plot.xRange, u), lim(plot.yRange, v)];
      dragged = true;
      env.redraw();
    },
  });
  // Solutions, computed again only when their system or start changes.
  const cache = new Map<string, Pt[]>();
  const pathFrom = (sys: DynSystem, q: Pt): Pt[] => {
    const key = `${sys.id} ${q[0]} ${q[1]}`;
    let pts = cache.get(key);
    if (!pts) {
      pts = flow ? integrate(sys.f, q, sys.t ?? 6, 0.01, 10) : orbit(sys.f, q, sys.t ?? 30, 10);
      if (cache.size > 200) cache.clear();
      cache.set(key, pts);
    }
    return pts;
  };

  return () => {
    const s = env.scene;
    const sys = current();
    const J = sys.J;
    const D = flow ? "Df" : "Dg";
    showCalc(env, [...[sys.tex].flat(), `${D}(\\vect{x}^{\\ast}) = ${MAT_TEX(J)}`, ...eigenLines(J, time, LINE_COLORS)]);
    if (!dragged) showInstruction(env, flow ? "Drag the start of a solution" : "Drag the start of an orbit", "bottom-left");
    else showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // Below the box of calculations, so that it covers none of the plot.
    const rect = canvasRect(s, 4, env.calc);
    const [xr, yr] = equalRanges([-HALF, HALF], [-HALF, HALF], rect.w, rect.h);
    plot = new Plot2D(s, rect, xr, yr);
    const ctx = s.ctx;
    // The frame of the plot, for a figure without axes.
    ctx.strokeStyle = "rgba(95, 99, 104, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
    if (flow) drawField(plot, sys.f);

    // The eigenvector lines, through x*, dashed (none for complex eigenvalues).
    const far = 3 * (xr[1] - xr[0]);
    const pairs = eigenpairs(J);
    plot.clipped(() => {
      pairs.forEach((e, i) => {
        const a: Pt = [-far * e.vector[0], -far * e.vector[1]], b: Pt = [far * e.vector[0], far * e.vector[1]];
        plot.segment(a, b, LINE_COLORS[i % 2], 2.25, [9, 6]);
      });
    });
    pairs.forEach(e => {
      const [ax, ay] = plot.px(-far * e.vector[0], -far * e.vector[1]), [bx, by] = plot.px(far * e.vector[0], far * e.vector[1]);
      s.avoidSegment(ax, ay, bx, by);
    });

    // The solutions (or orbits), each from a dot that the reader drags, with arrowheads in the direction of motion.
    plot.clipped(() => {
      for (const q of sys.starts) {
        const pts = pathFrom(sys, q);
        if (flow) {
          plot.path(pts, PATH_COLOR, 2.25, [], true);
          const px = pts.map(([x, y]) => plot.px(x, y));
          const [i, j] = firstStretchIn(pts, [xr[0], yr[0]], [xr[1], yr[1]]);
          if (j - i >= 2) {
            const k = Math.min(j - 2, i + Math.max(1, Math.floor((j - i) * 0.35)));
            arrowhead(ctx, px[k], px[k + 1], PATH_COLOR, 11);
          }
        } else {
          for (let k = 1; k < pts.length; k++) {
            const [ax, ay] = plot.px(...pts[k - 1]), [bx, by] = plot.px(...pts[k]);
            const len = Math.hypot(bx - ax, by - ay);
            if (len < 1) continue;
            ctx.strokeStyle = PATH_COLOR;
            ctx.lineWidth = 1.25;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
            ctx.setLineDash([]);
            // The arrowhead stops short of the next dot.
            if (len > 16) arrowhead(ctx, [ax, ay], [bx - ((bx - ax) / len) * 7, by - ((by - ay) / len) * 7], PATH_COLOR, 8, true);
          }
          pts.slice(1).forEach(q2 => plot.dot(q2[0], q2[1], 3.5, PATH_COLOR));
        }
      }
    });
    for (const q of sys.starts) plot.dot(q[0], q[1], 5.5, PATH_COLOR);
    // Labels keep clear of the dots.
    const dots = [...sys.starts, ...(flow ? [] : sys.starts.flatMap(q => pathFrom(sys, q).slice(1)))];
    for (const q of dots) {
      const [px, py] = plot.px(...q), r = 6;
      s.avoidSegment(px - r, py, px + r, py);
      s.avoidSegment(px, py - r, px, py + r);
    }
    // The names of the eigenvector lines, near the edge of the plot.
    pairs.forEach((e, i) => {
      const seen = Math.min(...[xr, yr].map((r, c) => (Math.abs(e.vector[c]) < 1e-12 ? Infinity : (r[1] - r[0]) / 2 / Math.abs(e.vector[c]))));
      const t = 0.82 * seen;
      const end: Pt = e.vector[1] > 1e-9 || (Math.abs(e.vector[1]) <= 1e-9 && e.vector[0] > 0) ? [t * e.vector[0], t * e.vector[1]] : [-t * e.vector[0], -t * e.vector[1]];
      const name = `\\lambda_${i + 1}`;
      plot.label({ text: `λ${i + 1}`, tex: name }, end[0], end[1], LINE_COLORS[i % 2]);
    });
    // x*, in black, over everything.
    plot.dot(0, 0, 5.5, "#000");
    plot.pointLabel({ text: "x*", tex: "\\vect{x}^{\\ast}" }, 0, 0, "#000", 5.5);
    s.finish();
  };
};

/** Short gray arrows of one length on a grid, pointing along the field f. */
export function drawField(plot: Plot2D, f: (p: Pt) => Pt): void {
  const ctx = plot.ctx, r = plot.rect;
  const spacing = Math.max(26, Math.min(r.w, r.h) / 13);
  const len = spacing * 0.42;
  ctx.strokeStyle = "rgba(95, 99, 104, 0.45)";
  ctx.fillStyle = "rgba(95, 99, 104, 0.45)";
  ctx.lineWidth = 1.1;
  for (let px = r.x + spacing / 2; px < r.x + r.w; px += spacing) {
    for (let py = r.y + spacing / 2; py < r.y + r.h; py += spacing) {
      const [u, w] = f(plot.fromPx(px, py));
      const norm = Math.hypot(u, w);
      if (!Number.isFinite(norm)) continue;
      if (norm < 1e-9) { ctx.beginPath(); ctx.arc(px, py, 1.5, 0, 2 * Math.PI); ctx.fill(); continue; }
      // The canvas's y points down.
      const ux = u / norm, uy = -w / norm;
      const x0 = px - (ux * len) / 2, y0 = py - (uy * len) / 2, x1 = px + (ux * len) / 2, y1 = py + (uy * len) / 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - ux * 5 - uy * 3, y1 - uy * 5 + ux * 3);
      ctx.lineTo(x1 - ux * 5 + uy * 3, y1 - uy * 5 - ux * 3);
      ctx.closePath();
      ctx.fill();
    }
  }
}

/** An arrowhead (canvas points) pointing from `from` to `to`: centered on `to`, or with its tip at `to` if `tip`. */
function arrowhead(ctx: CanvasRenderingContext2D, from: [number, number], to: [number, number], color: string, size: number, tip = false): void {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  if (len < 1e-6) return;
  const ux = (to[0] - from[0]) / len, uy = (to[1] - from[1]) / len;
  let [bx, by] = to;
  if (tip) { bx -= ux * size * 0.5; by -= uy * size * 0.5; }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(bx + ux * size * 0.5, by + uy * size * 0.5);
  ctx.lineTo(bx - ux * size * 0.5 - uy * size * 0.45, by - uy * size * 0.5 + ux * size * 0.45);
  ctx.lineTo(bx - ux * size * 0.5 + uy * size * 0.45, by - uy * size * 0.5 - ux * size * 0.45);
  ctx.closePath();
  ctx.fill();
}
