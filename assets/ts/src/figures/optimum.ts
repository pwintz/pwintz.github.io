// ╭───────────────────────────────────────────────────────────────╮
// │   The optimum of minimizing (or maximizing) f over X           │
// ╰───────────────────────────────────────────────────────────────╯
// The objective function f(x) = (x − 3)²/2 + 1, dashed, and over the feasible set X, an interval on the horizontal axis
// whose ends the reader drags, solid. Buttons choose whether to minimize or maximize f and whether X includes its ends.
// The optimal solutions x* are marked, with the optimum f(x*) as a dashed line over X; a point x of X, which the reader
// drags along the graph, checks that f(x*) ≤ f(x) (or ≥, when maximizing) in a box of calculations. When the best value
// isn't reached (X is open and the best value would be at an end), the value that f approaches is marked hollow, and the
// verdict says that the problem has no optimum.
//
// Params (all optional):
//   X:     the ends of X at the start (default [0, 2]).
//   x:     where the point x starts (default 0.8).
//   goal:  min (default) or max.
//   open:  true for X without its ends (default false).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { GUIDE, avoidAxes, avoidDot, avoidPath, begin2D, clamp, nearestKey, readoutBand, roundTo, showVerdict, verdictHTML } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, fixed, pointGap, showCalc, steadyFixedTex, texColor } from "./widget";

export const f = (x: number) => (x - 3) ** 2 / 2 + 1;
export type Goal = "min" | "max";

/**
 * The best value of f over X (from a to b, with or without its ends), the points where it is taken (the optimal
 * solutions), and whether it is taken at all: when it isn't, `at` is the end of X that the values approach.
 */
export function bestOver(a: number, b: number, open: boolean, goal: Goal): { value: number; at: number[]; attained: boolean } {
  if (goal === "min") {
    const x = clamp(3, a, b);
    return { value: f(x), at: [x], attained: !open || (x > a && x < b) };
  }
  // f is convex, so its largest values on X are at the ends: at the end farther from 3, or at both.
  const da = Math.abs(a - 3), db = Math.abs(b - 3);
  const at = Math.abs(da - db) < 1e-9 ? [a, b] : da > db ? [a] : [b];
  return { value: f(at[0]), at, attained: !open };
}

/** The verdict (HTML) for the best value found by `bestOver`. */
export function optimumText(best: { value: number; at: number[]; attained: boolean }): string {
  const v = fixed(best.value);
  if (!best.attained) return `No optimum: the values of <i>f</i> on <i>X</i> approach ${v}, but none is ${v}.`;
  return best.at.length > 1 ? `The optimum is ${v}, at two optimal solutions.` : `The optimum is <i>f</i>(<i>x</i>*) = ${v}.`;
}

const HINT = "Drag <i>x</i> or an end of <i>X</i>.";
// Each kind of verdict, for the room that the box needs.
const SAMPLES = [{ value: 0, at: [0], attained: true }, { value: 0, at: [0, 1], attained: true }, { value: 0, at: [0], attained: false }];

const XR: [number, number] = [-0.5, 5.5], YR: [number, number] = [-0.9, 6.6];
const LIMITS: [number, number] = [0, 5];
const BLUE = PLOT_COLORS[0], ORANGE = PLOT_COLORS[1], GREEN = PLOT_COLORS[2], GRAY = PLOT_COLORS[6];
const HANDLE = 6.5, END = 5.5;

type Target = "a" | "b" | "x";

export const optimum: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const p0 = env.params;
  const ends = (Array.isArray(p0.X) ? p0.X.map(Number) : [0, 2]) as [number, number];
  let x = Number(p0.x ?? 0.8), goal: Goal = p0.goal === "max" ? "max" : "min", open = p0.open === true;
  addChoices(env, "Goal:", [["min", "Minimize <i>f</i>"], ["max", "Maximize <i>f</i>"]], goal, v => { goal = v; });
  addChoices(env, "<i>X</i> includes its ends:", [["closed", "Yes"], ["open", "No"]], open ? "open" : "closed", v => { open = v === "open"; });
  // x as shown: kept in X (inside it, when X doesn't include its ends).
  const shownX = () => {
    const room = open ? 0.05 : 0;
    return clamp(x, ends[0] + room, ends[1] - room);
  };
  let plot: Plot2D | null = null, dragged = false;
  enableDrag<Target>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const p = plot, u = shownX();
      return nearestKey<Target>([
        { key: "x", at: p.px(u, f(u)) }, { key: "a", at: p.px(ends[0], 0) }, { key: "b", at: p.px(ends[1], 0) },
      ], px, py, 16);
    },
    move: (target, px, py) => {
      if (!plot) return;
      const u = roundTo(plot.fromPx(px, py)[0], 0.05);
      if (target === "x") x = u;
      else if (target === "a") ends[0] = clamp(u, LIMITS[0], ends[1] - 0.2);
      else ends[1] = clamp(u, ends[0] + 0.2, LIMITS[1]);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const [a, b] = ends, u = shownX(), fu = f(u);
    const best = bestOver(a, b, open, goal);
    const F = (v: number) => steadyFixedTex(v, 0, 9.99);
    const fx = `f(${texColor(BLUE, "x")})`, fs = `f(${texColor(ORANGE, "x^{\\ast}")})`;
    const holds = goal === "min" ? "\\leq" : "\\geq";
    showCalc(env, best.attained
      ? [`${fx} = ${F(fu)}`, `${fs} = ${F(best.value)} ${holds} ${fx}`]
      : [`${fx} = ${F(fu)}`, `${fx} ${goal === "min" ? ">" : "<"} ${fixed(best.value)}`]);
    showVerdict(env, best.attained, optimumText(best), dragged ? "" : HINT);

    // The plot keeps clear of the verdict box, whatever it says.
    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    rect.h -= readoutBand(env, SAMPLES.flatMap(b => [verdictHTML(optimumText(b), HINT), verdictHTML(optimumText(b))]));
    const p = (plot = new Plot2D(s, rect, XR, YR));
    p.axes({ clearOf: [u, ...best.at] });
    const along = (lo: number, hi: number, n = 200) => Array.from({ length: n + 1 }, (_, k): [number, number] => {
      const v = lo + ((hi - lo) * k) / n;
      return [v, f(v)];
    });
    p.clipped(() => {
      p.path(along(XR[0], XR[1], 300), GRAY, 1.75, [6, 5]);
      p.path(along(a, b), BLUE, 3);
      // The optimum (or the value approached) over X, and the guides from the axis to the graph.
      p.segment([a, best.value], [b, best.value], ORANGE, 2, [7, 5]);
      for (const v of best.at) p.segment([v, 0], [v, f(v)], ORANGE, 1.25, [4, 4]);
      p.segment([u, 0], [u, fu], GUIDE, 1.25, [4, 4]);
      // X, on the horizontal axis.
      p.segment([a, 0], [b, 0], GREEN, 5);
    });
    avoidPath(s, along(XR[0], XR[1], 30).map(q => p.px(...q)));
    avoidPath(s, [p.px(a, best.value), p.px(b, best.value)]);
    for (const v of [a, b]) {
      p.dot(v, 0, END, GREEN, open);
      avoidDot(s, ...p.px(v, 0), END + 2);
    }
    for (const v of best.at) {
      p.dot(v, f(v), 5.5, ORANGE, !best.attained);
      avoidDot(s, ...p.px(v, f(v)), 7);
    }
    p.dot(u, fu, HANDLE, BLUE);
    avoidDot(s, ...p.px(u, fu), HANDLE);
    avoidAxes(s, p);
    const below = (v: number): [number, number, number, number][] => {
      const [qx, qy] = p.px(v, 0), d = Math.SQRT1_2;
      return [[qx, qy, 0, 1], [qx, qy, d, d], [qx, qy, -d, d], [qx, qy, 0, -1]];
    };
    p.label({ text: "x", tex: "x" }, u, 0, BLUE, below(u), pointGap(s, 3));
    if (best.attained) for (const v of best.at) p.label({ text: "x*", tex: "x^{\\ast}" }, v, 0, ORANGE, below(v), pointGap(s, 3));
    const [mx, my] = p.px((a + b) / 2, 0);
    p.label({ text: "X", tex: "X" }, (a + b) / 2, 0, GREEN, [[mx, my, 0, -1], [mx, my, 0, 1]], pointGap(s, 3));
    const [fx0, fy0] = p.px(4.9, f(4.9));
    p.label({ text: "f", tex: "f" }, 4.9, f(4.9), GRAY, [[fx0, fy0, 1, 0], [fx0, fy0, -1, 0]], 6);
    s.finish();
  };
};
