// ╭───────────────────────────────────────────────────────────────╮
// │   A nondecreasing, nonincreasing, strictly increasing, or       │
// │   strictly decreasing function, tested at two draggable points  │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f, chosen with the same buttons as on the page of monotonic functions, with two points of the
// graph, at x_1 and x_2, that the reader drags. Below the drawing, one box compares f(x_1) and f(x_2) as the definition
// does, and another concludes whether f has the property. For a function without the property, the points start where the
// comparison is false. If the reader drags x_1 to x_2 or past it, a warning replaces the comparison.
//
// Params:
//   property:  the property that the page defines (a key of PROPERTIES); its own function is shown first.

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO } from "../common/scene3d";
import { avoidDot, avoidPath, begin2D, clamp, roundTo } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, fixed, pointGap, showInstruction, texColor, texHTML, withMathLabels } from "./widget";

export type Property = "nondecreasing" | "strictly increasing" | "nonincreasing" | "strictly decreasing";

/** Each property's comparison of f(x_1) with f(x_2), for x_1 < x_2: its sign in TeX, and whether it is true. */
export const PROPERTIES: Record<Property, { sign: string; holds: (y1: number, y2: number) => boolean }> = {
  "nondecreasing": { sign: "\\leq", holds: (y1, y2) => y1 <= y2 },
  "strictly increasing": { sign: "<", holds: (y1, y2) => y1 < y2 },
  "nonincreasing": { sign: "\\geq", holds: (y1, y2) => y1 >= y2 },
  "strictly decreasing": { sign: ">", holds: (y1, y2) => y1 > y2 },
};

export type Kind = Property | "not monotonic";

/**
 * A function of each kind. Their level parts are off the horizontal axis, so that the points there don't cover x_1 and
 * x_2, and values one step of x apart differ in their second decimal, so that a strict comparison never looks like 0.74 < 0.74.
 */
export const FUNCTIONS: Record<Kind, (x: number) => number> = {
  "nondecreasing": x => (x < -1 ? x + 1.5 : x <= 1 ? 0.5 : (x - 1) ** 2 + 0.5),
  "strictly increasing": x => x / 2 + Math.sin(2 * x) / 6 + 0.25,
  "nonincreasing": x => (x < -1 ? (x + 1) ** 2 + 0.5 : x <= 1 ? 0.5 : 1.5 - x),
  "strictly decreasing": x => -x / 2 - Math.sin(2 * x) / 6 + 0.25,
  "not monotonic": x => 1.8 - 0.6 * x * x,
};

const X: [number, number] = [-3, 3], Y: [number, number] = [-2, 2.5];
/** The step of x_1 and x_2. */
export const STEP = 0.1;

/** Whether f has the property at the values of x that the points can take (neighbors suffice, as the comparisons are transitive). */
export function hasProperty(f: (x: number) => number, property: Property): boolean {
  const n = Math.round((X[1] - X[0]) / STEP);
  const values = Array.from({ length: n + 1 }, (_, k) => f(roundTo(X[0] + k * STEP, STEP)));
  return values.slice(1).every((y, k) => PROPERTIES[property].holds(values[k], y));
}

/** Where x_1 and x_2 start: where the comparison is false if f doesn't have the property, and true if it does. */
export function startingPoints(f: (x: number) => number, property: Property): [number, number] {
  const wanted = hasProperty(f, property);
  const pairs: [number, number][] = [[-2, 0.8], [0.4, 1.5], [-0.7, 0.7], [-1.8, -0.3]];
  return [...(pairs.find(([a, b]) => PROPERTIES[property].holds(f(a), f(b)) === wanted) ?? pairs[0])];
}

const BLUE = OKABE_ITO.blue, TRUE_COLOR = "#00674A", HANDLE = 6.5;

const LABELS: [Kind, string][] = [
  ["nondecreasing", "Nondecreasing"], ["strictly increasing", "Strictly increasing"], ["nonincreasing", "Nonincreasing"],
  ["strictly decreasing", "Strictly decreasing"], ["not monotonic", "Not monotonic"],
];

export const monotonicity: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const asked = String(env.params.property);
  const property: Property = asked in PROPERTIES ? asked as Property : "nondecreasing";
  const { sign, holds } = PROPERTIES[property];
  let kind: Kind = property, dragged = false;
  let xs = startingPoints(FUNCTIONS[kind], property);
  const row = addChoices<Kind>(env, withMathLabels("$f$ is"), LABELS.map(([k, label]): [Kind, string] => [k, label]), kind, k => {
    kind = k;
    xs = startingPoints(FUNCTIONS[kind], property);
  });
  row.classList.add("dict-figure__choices--full-size", "dict-figure__choices--inline");

  // The boxes below the drawing: the comparison, and then the conclusion.
  const panel = document.createElement("div"), calc = document.createElement("div"), conclusion = document.createElement("div");
  panel.className = "dict-figure__panel is-below";
  calc.className = "dict-figure__box dict-figure__calc";
  conclusion.className = "dict-figure__box dict-figure__readout dict-figure__readout--verdict";
  for (const box of [calc, conclusion]) box.setAttribute("aria-live", "polite");
  panel.append(calc, conclusion);
  env.canvas.parentElement!.after(panel);
  const write = (box: HTMLElement, html: string) => { if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; } };

  let plot: Plot2D | null = null;
  // Each point is dragged by its dot on the graph, its mark on the axis, or the guide between them.
  enableDrag<0 | 1>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const p = plot;
      const near = ([0, 1] as const).map(i => {
        const [x, y] = p.px(xs[i], FUNCTIONS[kind](xs[i])), axis = p.px(0, 0)[1];
        const dy = Math.max(0, Math.min(y, axis) - py, py - Math.max(y, axis));
        return { i, d: Math.hypot(px - x, dy) };
      }).sort((a, b) => a.d - b.d)[0];
      return near.d < 18 ? near.i : null;
    },
    move: (i, px, py) => {
      if (!plot) return;
      const x = clamp(roundTo(plot.fromPx(px, py)[0], STEP), X[0] + STEP, X[1] - STEP), y = FUNCTIONS[kind](x);
      // The point stays in view.
      if (y < Y[0] + 0.05 || y > Y[1] - 0.05) return;
      xs[i] = x;
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const f = FUNCTIONS[kind], [x1, x2] = xs, y1 = f(x1), y2 = f(x2);
    const tex = (t: string) => texHTML(env, t), num = (v: number, digits: number) => fixed(v, digits).replace("−", "-");
    const s = begin2D(env), p = (plot = new Plot2D(s, canvasRect(s), X, Y));
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: xs });
    const graph = Array.from({ length: 601 }, (_, k): [number, number] => {
      const x = X[0] + ((X[1] - X[0]) * k) / 600;
      return [x, f(x)];
    });
    p.clipped(() => {
      for (const x of xs) p.segment([x, 0], [x, f(x)], "rgba(60, 64, 67, 0.55)", 1.25, [4, 4]);
      p.path(graph, BLUE, 2.25);
    });
    avoidPath(s, graph.filter((_, k) => k % 6 === 0).map(q => p.px(...q)));
    for (const x of xs) {
      p.dot(x, 0, 4.5, "#000");
      p.dot(x, f(x), HANDLE, BLUE);
      avoidDot(s, ...p.px(x, f(x)), HANDLE);
      s.avoidSegment(...p.px(x, 0), ...p.px(x, f(x)));
    }
    xs.forEach((x, i) => {
      const [hx, hy] = p.px(x, 0), away = f(x) >= 0 ? 1 : -1;
      const label = `x_${i + 1} = ${num(x, 1)}`;
      p.label({ text: label, tex: label }, x, 0, "#000", [[hx, hy, 0, away], [hx, hy, 0, -away]], pointGap(s, 4.5));
      const name = `f(x_${i + 1})`;
      p.pointLabel({ text: name, tex: name }, x, f(x), BLUE, HANDLE);
    });
    s.finish();

    if (x1 < x2) {
      const yes = holds(y1, y2);
      write(calc, `${tex(`f(x_1) ${sign} f(x_2)`)}: ${tex(`${num(y1, 2)} ${sign} ${num(y2, 2)}`)} is <strong style="color: ${yes ? TRUE_COLOR : DARK_RED}">${yes ? "true" : "false"}</strong>`);
    } else {
      write(calc, `<span style="color: ${DARK_RED}">⚠ The definition compares only ${tex(texColor(DARK_RED, "x_1 < x_2"))}</span>`);
    }
    const has = hasProperty(f, property);
    conclusion.style.setProperty("--readout-accent", has ? OKABE_ITO.bluishGreen : DARK_RED);
    write(conclusion, `${tex("f")} is ${has ? "" : "<strong>not</strong> "}${property}: ${tex(`f(x_1) ${sign} f(x_2)`)} is ${has ? "true for all" : "false for some"} ${tex("x_1 < x_2")}`);
    // In a corner that the graph stays out of.
    showInstruction(env, dragged ? "" : `Drag ${tex("x_1")} and ${tex("x_2")}`, f(-2) > 1 ? "bottom-left" : "top-left");
  };
};
