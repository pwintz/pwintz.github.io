// ╭───────────────────────────────────────────────────────────────╮
// │            The graph of a function, point by point             │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function on coordinate axes, with equal scales. The reader drags the point (x, f(x)) along the graph
// (or x along the x-axis), with dashed lines from the point to both axes. With `functions`, buttons above the canvas
// choose the function; the view fits all of them, so that the axes stay in place, and x stays too when it can. A box
// below the drawing works out f(x) and the point's coordinates. Where f(x) is undefined, such as √x for x < 0, there
// is no point, x turns red, and a warning in the box says so.
//
// Params (all optional):
//   fn:        the function shown first, a key of GRAPHS (default "square").
//   functions: a list of keys of GRAPHS that the reader chooses from (default: only `fn`, with no buttons).
//   x:         where x starts (default 1.5).
//   equation:  whether to describe the graph by its equation, "y = x²," and its points as (x, y) (default false: it is
//              the graph of f, with the points (x, f(x))).

import { enableDrag } from "../common/drag_points";
import { DARK_RED } from "../common/scene3d";
import { CURVE, HANDLE } from "./integral";
import { begin2D } from "./kit";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import {
  Widget, addChoices, fixed, mathLabel, showCalc, showInstruction, showKey, steadyFixedTex, texColor, texHTML,
  texNumber,
} from "./widget";

export interface GraphFunction {
  f: (x: number) => number;
  /** f(x) in TeX, for x written as `x` ("x", or a number such as "-1.5"). */
  tex: (x: string) => string;
  /** The least part of the plane to show: [xMin, xMax] and [yMin, yMax]. */
  x: [number, number];
  y: [number, number];
}

/** A number put in for x in TeX, in parentheses ("(1.5)^2"), but the letter x without them ("x^2"). */
const paren = (x: string) => (x === "x" ? x : `(${x})`);

export const GRAPHS: Record<string, GraphFunction> = {
  "square": { f: x => x * x, tex: x => `${paren(x)}^2`, x: [-2.6, 2.6], y: [-0.8, 4.6] },
  "line": { f: x => 0.5 * x + 1, tex: x => `0.5 ${paren(x)} + 1`, x: [-4, 4], y: [-1.4, 3.4] },
  "abs": { f: Math.abs, tex: x => `\\abs{${x}}`, x: [-4, 4], y: [-0.8, 4.4] },
  "sqrt": { f: Math.sqrt, tex: x => `\\sqrt{${x}}`, x: [-2, 4], y: [-0.8, 2.6] },
  "sin": { f: Math.sin, tex: x => (x === "x" ? "\\sin x" : `\\sin(${x})`), x: [-4, 4], y: [-1.6, 1.6] },
};

/** The part of the plane that shows all of the functions' own parts. */
export function sharedView(fns: GraphFunction[]): { x: [number, number]; y: [number, number] } {
  const around = (ranges: [number, number][]): [number, number] => [Math.min(...ranges.map(r => r[0])), Math.max(...ranges.map(r => r[1]))];
  return { x: around(fns.map(g => g.x)), y: around(fns.map(g => g.y)) };
}

/**
 * The multiple of 0.1 nearest to x where the point (x, f(x)) is in view, a little inside the edges, or where f(x) is
 * undefined (so that the reader can see that there is no point).
 */
export function nearestStop(f: (x: number) => number, x: number, xs: [number, number], ys: [number, number]): number {
  const mx = 0.02 * (xs[1] - xs[0]), my = 0.04 * (ys[1] - ys[0]);
  let best = 0, bestD = Infinity;
  for (let k = Math.ceil((xs[0] + mx) * 10); k <= Math.floor((xs[1] - mx) * 10); k++) {
    const t = k / 10 + 0, y = f(t), d = Math.abs(t - x);
    if (d < bestD && (Number.isNaN(y) || (y > ys[0] + my && y < ys[1] - my))) { best = t; bestD = d; }
  }
  return best;
}

/** The box's lines: f(x) worked out at x, and the point's coordinates ("≈" where two decimals round the value). */
export function graphLines(g: GraphFunction, x: number, equation = false, range: [number, number] = [-9.9, 9.9]): string[] {
  const X = steadyFixedTex(x, ...range, 1), y = g.f(x);
  const left = equation ? "y" : `f(${X})`;
  // Keeps the box's height as the value's formula changes, such as from a square root to "undefined".
  const strut = "\\vphantom{\\sqrt{(1)^2}}";
  if (Number.isNaN(y)) {
    return [`${strut}${left} = ${g.tex(X)} \\text{ is undefined}`, texColor(DARK_RED, `\\text{⚠ no point at } x = ${texNumber(fixed(x, 1))}`)];
  }
  const equals = Math.abs(y * 100 - Math.round(y * 100)) < 1e-9 ? "=" : "\\approx", Y = texNumber(fixed(y));
  return [
    `${strut}${left} = ${g.tex(X)} ${equals} ${Y}`,
    `${texColor(CURVE, equation ? "(x, y)" : "(x, f(x))")} ${equals} (${X}, ${Y})`,
  ];
}

export const functionGraph: Widget = env => {
  const p = env.params;
  const equation = p.equation === true;
  const known = (key: unknown) => String(key) in GRAPHS;
  let key = known(p.fn) ? String(p.fn) : "square";
  const keys = Array.isArray(p.functions) ? p.functions.filter(known).map(String) : [];
  if (!keys.includes(key)) keys.unshift(key);
  const view = sharedView(keys.map(k => GRAPHS[k]));
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, view.x, view.y);
  let x = Number(p.x ?? 1.5), dragged = false;
  const wideAspect = env.canvas.style.aspectRatio;

  if (keys.length > 1) {
    const row = addChoices(env, mathLabel("f(x) ="), keys.map((k): [string, string, string] => [k, mathLabel(`\\displaystyle ${GRAPHS[k].tex("x")}`), CURVE]), key, k => { key = k; });
    row.classList.add("dict-figure__choices--full-size", "dict-figure__choices--inline");
  }
  enableDrag<"x">(env.canvas, {
    // Anywhere near the dashed line from x to the point, or its ends.
    pick: (px, py) => {
      const y = GRAPHS[key].f(x);
      const [ax, ay] = plot.px(x, 0), [, by] = plot.px(x, Number.isNaN(y) ? 0 : y);
      const off = Math.max(Math.min(ay, by) - py, py - Math.max(ay, by), 0);
      return Math.hypot(px - ax, off) < 18 ? "x" : null;
    },
    move: (_, px, py) => {
      x = nearestStop(GRAPHS[key].f, plot.fromPx(px, py)[0], plot.xRange, view.y);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const g = GRAPHS[key];
    // On a phone, a taller canvas, since the boxes above and below the plot take more of it.
    if (env.canvas.clientWidth > 0) {
      const aspect = env.canvas.clientWidth < 420 ? "6 / 7" : wideAspect;
      if (env.canvas.style.aspectRatio !== aspect) env.canvas.style.aspectRatio = aspect;
    }
    showKey(env, [{ line: "solid", color: CURVE, label: equation ? texHTML(env, `y = ${g.tex("x")}`) : `graph of ${texHTML(env, "f")}` }]);
    showInstruction(env, dragged ? "" : "Drag the point");

    const s = begin2D(env), rect = canvasRect(s, 4, env.calc, env.key);
    const [xs, ys] = equalRanges(view.x, view.y, rect.w, rect.h);
    plot = new Plot2D(s, rect, xs, ys);
    // The point stays in view when the function changes.
    x = nearestStop(g.f, x, xs, view.y);
    const y = g.f(x), undefinedHere = Number.isNaN(y);
    showCalc(env, graphLines(g, x, equation, xs), "bottom-left");

    if (!undefinedHere) {
      // The guides to the axes, under the axes' tick labels, and which the other labels keep clear of.
      plot.path([[x, 0], [x, y]], HANDLE, 1.25, [4, 3], true);
      plot.path([[0, y], [x, y]], HANDLE, 1.25, [4, 3], true);
    }
    // No tick labels where the label of x goes.
    const step = rect.w / (xs[1] - xs[0]) < 40 ? 2 : 1;
    plot.axes({ xStep: step, yStep: step, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: [x], avoidTickLabels: true });
    const [ax, top] = plot.px(0, ys[1]), [, bottom] = plot.px(0, ys[0]);
    s.avoidSegment(ax, top, ax, bottom);
    // The points of the graph where f(x) is defined. (0 is among them, where the graphs of |x| and √x turn or start.)
    const n = 200;
    const graph = [...Array.from({ length: n }, (_, i) => xs[0] + (-xs[0] * i) / n), ...Array.from({ length: n + 1 }, (_, i) => (xs[1] * i) / n)]
      .map((t): [number, number] => [t, g.f(t)]).filter(q => !Number.isNaN(q[1]));
    plot.clipped(() => plot.path(graph, CURVE, 2.5, [], true));

    // Where there is no point on the graph, x stands out in the red of the warning, as large as the point would be.
    const [xColor, xRadius] = undefinedHere ? [DARK_RED, 6.5] : [HANDLE, 4.5];
    plot.dot(x, 0, xRadius, xColor);
    plot.pointLabel({ text: `x = ${fixed(x, 1)}`, tex: `x = ${texNumber(fixed(x, 1))}` }, x, 0, xColor, xRadius, y < 0 ? "n" : "s");
    if (!undefinedHere) {
      plot.dot(x, y, 6.5, CURVE);
      plot.pointLabel(equation ? { text: "(x, y)", tex: "(x, y)" } : { text: "(x, f(x))", tex: "(x, f(x))" }, x, y, CURVE, 6.5);
    }
    s.finish();
  };
};
