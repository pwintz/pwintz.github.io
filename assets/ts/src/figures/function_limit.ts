// ╭───────────────────────────────────────────────────────────────╮
// │   The limit of a function: ε around L, and a δ around a        │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f near a point a (an open circle where f is undefined at a), the limit L as a dashed line,
// the horizontal band of the numbers within ε of L, and the vertical band of the x within δ of a, where δ is the
// largest that works: for 0 < |x − a| < δ, the graph stays in the horizontal band. The part of the graph over the
// vertical band is in color. The reader sets ε with a slider beside the canvas (and the function with a menu); a box
// gives δ.
//
// Params:
//   function:  quotient ((x² − 1)/(x − 1) at 1, default), sine_ratio (sin x / x at 0), or cube (x³ at 1).
//   epsilon:   ε at the start (default 0.5; the slider goes from 0.05 to 1).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addSelect, addSlider, fixed, mathLabel, showCalc, texColor, showReadout } from "./widget";

export interface LimitCase { text: string; tex: string; a: number; L: number; f: (x: number) => number; x: [number, number]; y: [number, number] }
export const CASES: Record<string, LimitCase> = {
  quotient: { text: "(x² − 1)/(x − 1)", tex: "\\frac{x^2 - 1}{x - 1}", a: 1, L: 2, f: x => (x * x - 1) / (x - 1), x: [-0.6, 2.6], y: [-0.2, 4.2] },
  sine_ratio: { text: "sin x / x", tex: "\\frac{\\sin x}{x}", a: 0, L: 1, f: x => Math.sin(x) / x, x: [-7, 7], y: [-0.5, 1.6] },
  cube: { text: "x³", tex: "x^3", a: 1, L: 1, f: x => x ** 3, x: [-0.4, 2], y: [-0.4, 3] },
};

const BAND = "rgba(0, 158, 115, 0.13)", BAND_EDGE = OKABE_ITO.bluishGreen;
const DELTA = "rgba(230, 159, 0, 0.16)", DELTA_EDGE = OKABE_ITO.orange, CURVE = "#9aa0a6", NEAR = OKABE_ITO.blue, LIMIT = OKABE_ITO.vermillion;

/**
 * The largest δ (to 3 decimals, rounded down unless within 0.0002 of the next one, at most `cap`) such that |f(x) − L| < ε whenever 0 < |x − a| < δ, found by scanning
 * outward from a on both sides for the nearest x where the graph leaves the band.
 */
export function largestDelta(c: LimitCase, epsilon: number, cap = 5): number {
  const step = 1e-4;
  for (let d = step; d <= cap; d += step) {
    for (const x of [c.a - d, c.a + d]) if (!(Math.abs(c.f(x) - c.L) < epsilon)) return Math.floor((d - step) * 1000 + 0.2) / 1000;
  }
  return cap;
}

export const functionLimit: Widget = env => {
  const p = env.params;
  let key = String(p.function ?? "quotient") in CASES ? String(p.function ?? "quotient") : "quotient";
  let epsilon = Number(p.epsilon ?? 0.5);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  addSelect(env, mathLabel("f(x) ="), Object.entries(CASES).map(([k, c]) => [k, c.text] as [string, string]), key, v => { key = v; });
  const input = addSlider(env, "", { min: 0.05, max: 1, step: 0.05, value: epsilon }, v => { epsilon = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `\\varepsilon = ${fixed(epsilon, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  return () => {
    const s = env.scene;
    const c = CASES[key];
    const delta = largestDelta(c, epsilon, c.x[1] - c.x[0]);
    showCalc(env, [
      `\\lim_{x \\to ${c.a}} ${c.tex} = ${c.L}`,
      texColor(BAND_EDGE, `\\abs{f(x) - ${c.L}} < ${fixed(epsilon, 2)}`),
      `\\text{whenever } ${texColor(DELTA_EDGE, `0 < \\abs{x - ${c.a}} < ${fixed(delta, 3)}`)}`,
    ].map(l => `\\displaystyle ${l}`), "top-left");
    showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const plot = new Plot2D(s, canvasRect(s, 4, env.calc), c.x, c.y);
    plot.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    const [x0, x1] = c.x, [y0, y1] = c.y, { a, L } = c;
    plot.polygon([[x0, L - epsilon], [x1, L - epsilon], [x1, L + epsilon], [x0, L + epsilon]], BAND);
    plot.polygon([[a - delta, y0], [a + delta, y0], [a + delta, y1], [a - delta, y1]], DELTA);
    for (const y of [L - epsilon, L + epsilon]) plot.segment([x0, y], [x1, y], BAND_EDGE, 1.25);
    for (const x of [a - delta, a + delta]) plot.segment([x, y0], [x, y1], DELTA_EDGE, 1.25);
    plot.segment([x0, L], [x1, L], LIMIT, 1.25, [6, 4]);
    const graph = (from: number, to: number, color: string, width: number) => {
      const pts = Array.from({ length: 301 }, (_, i) => from + ((to - from) * i) / 300).filter(x => Math.abs(x - a) > 1e-9);
      plot.clipped(() => plot.path(pts.map(x => [x, c.f(x)] as [number, number]), color, width, [], true));
    };
    graph(x0, a, CURVE, 2);
    graph(a, x1, CURVE, 2);
    graph(a - delta, a, NEAR, 3);
    graph(a, a + delta, NEAR, 3);
    // f is undefined at a for the quotients; an open circle there.
    if (!Number.isFinite(c.f(a))) plot.dot(a, L, 5, NEAR, true);
    const font = `${s.px(14)}px serif`;
    const [ex, ey] = plot.px(x1, L + epsilon), [fx, fy] = plot.px(x1, L - epsilon);
    s.labelAway({ text: "L + ε", tex: "L + \\varepsilon" }, [[ex, ey, -1, -0.6]], BAND_EDGE, font, 3);
    s.labelAway({ text: "L − ε", tex: "L - \\varepsilon" }, [[fx, fy, -1, 0.6]], BAND_EDGE, font, 3);
    const [dx, dy] = plot.px(a + delta, y0), [gx, gy] = plot.px(a - delta, y0);
    s.labelAway({ text: "a + δ", tex: "a + \\delta" }, [[dx, dy, 0.6, -1]], DELTA_EDGE, font, 3);
    s.labelAway({ text: "a − δ", tex: "a - \\delta" }, [[gx, gy, -0.6, -1]], DELTA_EDGE, font, 3);
    s.finish();
  };
};
