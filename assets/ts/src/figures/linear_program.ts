// ╭───────────────────────────────────────────────────────────────╮
// │   A linear program: the best value of a linear expression on   │
// │   a set cut out by linear inequalities                          │
// ╰───────────────────────────────────────────────────────────────╯
// The feasible set of a problem in the plane (shaded), a point P of it that the reader drags, the level line (or level
// curve) of the objective through P (dashed), and the best point of the problem (in orange) with the level line through
// it. A box states the problem and works out the objective at P. Buttons choose a problem that is a linear program or
// one that isn't (with a curved constraint, or an objective that isn't linear), and a menu chooses among examples of
// each. The verdict says why the problem is or isn't a linear program and where its best value is: at a corner of the
// feasible set for each linear program here, and not at a corner for the others.
//
// Params (all optional):
//   example:  the id of the problem shown first (see PROBLEMS; default: the first linear program).
//   point:    [x, y], where P starts in that problem (default: the problem's own start); it is moved into the
//             feasible set.

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Pt, circlePoints, intoPolygon } from "./geometry";
import { Example, INK, avoidDot, avoidPath, begin2D, exampleChoice, readoutBand, roundTo, showVerdict, verdictHTML } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, pointGap, showCalc, steadyFixedTex } from "./widget";

export interface Problem extends Example {
  goal: "max" | "min";
  f: (p: Pt) => number;
  /** The objective in TeX, and in TeX with the coordinates of a point (as TeX) put in for x and y. */
  tex: string;
  at: (x: string, y: string) => string;
  /** The constraints, in TeX. */
  constraints: string;
  /** The feasible set as a polygon (a curved side as many short sides), and its corners. */
  region: Pt[];
  corners: Pt[];
  /** The level set where the objective equals v, as polylines. */
  level: (v: number) => Pt[][];
  /** The best point, and where P starts. */
  best: Pt;
  start: Pt;
  /** Why the problem is or isn't a linear program (HTML), to go before ", so …". */
  why: string;
}

/** The level line c · p = v of a linear objective, as one long polyline. */
const levelLine = (c: Pt) => (v: number): Pt[][] => {
  const n = c[0] * c[0] + c[1] * c[1], p0: Pt = [(c[0] * v) / n, (c[1] * v) / n], d: Pt = [-c[1], c[0]];
  return [[[p0[0] - 50 * d[0], p0[1] - 50 * d[1]], [p0[0] + 50 * d[0], p0[1] + 50 * d[1]]]];
};
const linear = (c: Pt) => ({
  f: ([x, y]: Pt) => c[0] * x + c[1] * y,
  level: levelLine(c),
});
const TRIANGLE: Pt[] = [[0, 0], [4, 0], [0, 4]];
const QUARTER: Pt[] = [[0, 0], ...circlePoints([0, 0], 4, 240).slice(0, 61)];
const LINEAR = "The expression and each constraint are linear";

export const PROBLEMS: Problem[] = [
  {
    id: "triangle", name: "Largest 3x + 2y on a triangle", yes: true, goal: "max", ...linear([3, 2]),
    tex: "3x + 2y", at: (x, y) => `3(${x}) + 2(${y})`, constraints: "x, y \\geq 0,\\ x + y \\leq 4",
    region: TRIANGLE, corners: TRIANGLE, best: [4, 0], start: [1, 1], why: LINEAR,
  },
  {
    id: "four-sides", name: "Largest x + y on a four-sided set", yes: true, goal: "max", ...linear([1, 1]),
    tex: "x + y", at: (x, y) => `${x} + ${y}`, constraints: "x, y \\geq 0,\\ x + 2y \\leq 8,\\ 3x + y \\leq 9",
    region: [[0, 0], [3, 0], [2, 3], [0, 4]], corners: [[0, 0], [3, 0], [2, 3], [0, 4]], best: [2, 3], start: [1, 1], why: LINEAR,
  },
  {
    id: "five-sides", name: "Smallest 2x + y on a five-sided set", yes: true, goal: "min", ...linear([2, 1]),
    tex: "2x + y", at: (x, y) => `2(${x}) + ${y}`, constraints: "x + y \\geq 2,\\ 0 \\leq x \\leq 4,\\ 0 \\leq y \\leq 4",
    region: [[2, 0], [4, 0], [4, 4], [0, 4], [0, 2]], corners: [[2, 0], [4, 0], [4, 4], [0, 4], [0, 2]], best: [0, 2], start: [2.5, 2], why: LINEAR,
  },
  {
    id: "quarter-disk", name: "Largest 3x + 2y on a quarter disk", yes: false, goal: "max", ...linear([3, 2]),
    tex: "3x + 2y", at: (x, y) => `3(${x}) + 2(${y})`, constraints: "x, y \\geq 0,\\ x^2 + y^2 \\leq 16",
    region: QUARTER, corners: [[0, 0], [4, 0], [0, 4]], best: [12 / Math.sqrt(13), 8 / Math.sqrt(13)], start: [1, 1],
    why: "The constraint <i>x</i>² + <i>y</i>² ≤ 16 isn't linear",
  },
  {
    id: "bowl", name: "Smallest (x − 1)² + (y − 1)² on a triangle", yes: false, goal: "min",
    f: ([x, y]) => (x - 1) ** 2 + (y - 1) ** 2,
    level: v => (v <= 0 ? [] : [[...circlePoints([1, 1], Math.sqrt(v), 160), [1 + Math.sqrt(v), 1]]]),
    tex: "(x - 1)^2 + (y - 1)^2", at: (x, y) => `(${x} - 1)^2 + (${y} - 1)^2`, constraints: "x, y \\geq 0,\\ x + y \\leq 4",
    region: TRIANGLE, corners: TRIANGLE, best: [1, 1], start: [2.5, 0.8],
    why: "The expression (<i>x</i> − 1)² + (<i>y</i> − 1)² isn't linear",
  },
  {
    id: "product", name: "Largest xy on a triangle", yes: false, goal: "max",
    f: ([x, y]) => x * y,
    // The branch of the hyperbola xy = v where x, y > 0, from y = 6 to x = 6 (the axes, for v = 0).
    level: v => (v > 0
      ? [Array.from({ length: 161 }, (_, k): Pt => { const x = (v / 6) * ((36 / v) ** (k / 160)); return [x, v / x]; })]
      : [[[-50, 0], [50, 0]], [[0, -50], [0, 50]]]),
    tex: "xy", at: (x, y) => `(${x})(${y})`, constraints: "x, y \\geq 0,\\ x + y \\leq 4",
    region: TRIANGLE, corners: TRIANGLE, best: [2, 2], start: [1, 0.8],
    why: "The expression <i>xy</i> isn't linear",
  },
];

/** A number with at most two decimals and no trailing zeros, with a true minus sign. */
export const short = (v: number): string => {
  const r = Number(v.toFixed(2));
  return (Object.is(r, -0) ? 0 : r).toString().replace("-", "−");
};

/** Whether the problem's best point is one of the corners of its feasible set. */
export const atCorner = (pr: Problem): boolean => pr.corners.some(c => Math.hypot(c[0] - pr.best[0], c[1] - pr.best[1]) < 1e-9);

/** The verdict (HTML): why the problem is or isn't a linear program, and where its best value is. */
export function verdictText(pr: Problem): string {
  const so = pr.yes ? "so this is a linear program" : "so this isn't a linear program";
  const which = pr.goal === "max" ? "largest" : "smallest", where = `(${short(pr.best[0])}, ${short(pr.best[1])})`;
  const place = atCorner(pr) ? `the corner ${where}` : `${where}, which isn't a corner`;
  return `${pr.why}, ${so}. The ${which} value, ${short(pr.f(pr.best))}, is at ${place}.`;
}

const XR: [number, number] = [-1, 5.6], YR: [number, number] = [-1, 5.3];
const BLUE = PLOT_COLORS[0], BEST = PLOT_COLORS[1], FILL = "rgba(0, 114, 178, 0.16)", LEVEL = "rgba(60, 64, 67, 0.7)";
const HINT = "Drag <i>P</i>.";

export const linearProgram: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const given = env.params.point, asked = Array.isArray(given) ? ([Number(given[0]), Number(given[1])] as Pt) : null;
  let point: Pt = [1, 1], first = true;
  const reset = () => {
    const pr = choice.current();
    point = intoPolygon(first && asked ? asked : pr.start, pr.region);
    first = false;
  };
  const choice = exampleChoice(env, "The problem is", ["A linear program", "Not a linear program"], { html: "Problem:" }, PROBLEMS, () => reset());
  reset();
  let plot: Plot2D | null = null, dragged = false;
  enableDrag<"p">(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const [x, y] = plot.px(...point);
      return Math.hypot(x - px, y - py) <= 18 ? "p" : null;
    },
    move: (_k, px, py) => {
      if (!plot) return;
      const [x, y] = plot.fromPx(px, py);
      point = intoPolygon([roundTo(x, 0.05), roundTo(y, 0.05)], choice.current().region);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    choice.fit();
    const pr = choice.current(), value = pr.f(point), best = pr.f(pr.best);
    const num = (v: number) => short(v).replace("−", "-"), coord = (v: number) => steadyFixedTex(v, 0, 4);
    const [px, py] = [coord(point[0]), coord(point[1])];
    showCalc(env, [
      `\\text{${pr.goal === "max" ? "maximize" : "minimize"} } ${pr.tex}`,
      `\\text{subject to } ${pr.constraints}`,
      `P = (${px}, ${py})`,
      `${pr.tex} = ${pr.at(px, py)} = ${fixed(value).replace("−", "-")}`,
    ], "top-right");
    const verdict = verdictText(pr);
    showVerdict(env, pr.yes, verdict, dragged ? "" : HINT);

    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    rect.h -= readoutBand(env, PROBLEMS.flatMap(q => [verdictHTML(verdictText(q), HINT), verdictHTML(verdictText(q))]));
    const [xr, yr] = equalRanges(XR, YR, rect.w, rect.h);
    const p = (plot = new Plot2D(s, rect, xr, yr));
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], xStep: 1, yStep: 1 });
    const closed = [...pr.region, pr.region[0]];
    p.clipped(() => {
      p.polygon(pr.region, FILL);
      p.path(closed, BLUE, 2.5);
      for (const line of pr.level(value)) p.path(line, LEVEL, 1.5, [6, 5]);
      for (const line of pr.level(best)) p.path(line, BEST, 2, [8, 5]);
    });
    avoidPath(s, closed.map(q => p.px(...q)));
    for (const v of [value, best]) for (const line of pr.level(v)) avoidPath(s, line.map(q => p.px(...q)));
    p.dot(pr.best[0], pr.best[1], 6, BEST);
    avoidDot(s, ...p.px(...pr.best), 6);
    p.dot(point[0], point[1], 6.5, INK);
    avoidDot(s, ...p.px(...point), 6.5);
    p.label({ text: `(${short(pr.best[0])}, ${short(pr.best[1])})`, tex: `(${num(pr.best[0])}, ${num(pr.best[1])})` }, pr.best[0], pr.best[1], BEST, undefined, pointGap(s, 6));
    p.label({ text: "P", tex: "P" }, point[0], point[1], INK, undefined, pointGap(s, 6.5));
    s.finish();
  };
};
