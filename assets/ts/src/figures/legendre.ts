// ╭───────────────────────────────────────────────────────────────╮
// │   The Legendre transform: tangent lines and their intercepts    │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots side by side. On the left, the graph of a convex function f and its tangent line with the slope p, which
// touches the graph at the point x where f′(x) = p and crosses the vertical axis at −f*(p). On the right, the graph of
// the Legendre transform f*, with the point (p, f*(p)). The reader sets p with a slider, or drags the point of
// tangency along the graph of f or the point along the graph of f*, and chooses f in a menu. A box gives x and f*(p).
//
// Params:
//   function:  the function shown first: "square" (x², the default), "exp" (eˣ), or "quartic" (x⁴/4).
//   p:         the slope shown first (default 1.5).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, Rect, canvasRect } from "./plot2d";
import { Widget, addSelect, addSlider, fixed, mathLabel, showCalc, showInstruction, showReadout, steadyFixedTex, texColor } from "./widget";

export interface Convex {
  /** The function's name in the menu. */
  text: string;
  /** The function in TeX. */
  tex: string;
  f: (x: number) => number;
  /** The slopes that the slider covers: values of f′. */
  p: [number, number];
  /** The ranges of the plot of f. */
  x: [number, number]; y: [number, number];
  /** The range of the vertical axis of the plot of f*. */
  fy: [number, number];
}

export const FUNCTIONS: Record<string, Convex> = {
  square: { text: "x²", tex: "x^2", f: x => x * x, p: [-4, 4], x: [-2.5, 2.5], y: [-4.5, 5], fy: [-0.6, 4.4] },
  exp: { text: "eˣ", tex: "e^x", f: x => Math.exp(x), p: [0.2, 4], x: [-3, 2], y: [-2, 5], fy: [-1.4, 1.9] },
  quartic: { text: "x⁴/4", tex: "x^4 / 4", f: x => x ** 4 / 4, p: [-3, 3], x: [-2, 2], y: [-3.6, 4], fy: [-0.4, 3.6] },
};

/** The derivative of f at x, by central differences. */
export const slopeAt = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

/**
 * The point x where f′(x) = p, for a function whose derivative increases (by bisection on [lo, hi]); the nearer end when
 * f′ doesn't reach p there.
 */
export function tangentPoint(f: (x: number) => number, p: number, lo = -20, hi = 20): number {
  if (slopeAt(f, lo) >= p) return lo;
  if (slopeAt(f, hi) <= p) return hi;
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (slopeAt(f, mid) < p) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** The Legendre transform f*(p) = p x − f(x), at the point x where f′(x) = p. */
export function legendre(f: (x: number) => number, p: number): { x: number; value: number } {
  const x = tangentPoint(f, p);
  return { x, value: p * x - f(x) };
}

const F_COLOR = PLOT_COLORS[0], LINE_COLOR = PLOT_COLORS[1], STAR_COLOR = PLOT_COLORS[2];

export const legendreTransform: Widget = env => {
  const params = env.params;
  let key = String(params.function ?? "square") in FUNCTIONS ? String(params.function ?? "square") : "square";
  let p = Number(params.p ?? 1.5);
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const clampP = (v: number) => Math.min(FUNCTIONS[key].p[1], Math.max(FUNCTIONS[key].p[0], v));
  p = clampP(p);
  let dragged = false;

  addSelect(env, mathLabel("f(x) ="), Object.entries(FUNCTIONS).map(([k, c]): [string, string] => [k, c.text]), key, v => {
    key = v;
    const [lo, hi] = FUNCTIONS[key].p;
    Object.assign(input, { min: String(lo), max: String(hi) });
    p = clampP(p);
    input.value = String(p);
    label();
  });
  const input = addSlider(env, "", { min: FUNCTIONS[key].p[0], max: FUNCTIONS[key].p[1], step: 0.01, value: p }, v => { p = v; dragged = true; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `p = ${fixed(p, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  let left = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-1, 1], [-1, 1]);
  let right = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-1, 1], [-1, 1]);
  enableDrag<"left" | "right">(env.canvas, {
    pick: (x, y) => {
      const c = FUNCTIONS[key], t = legendre(c.f, p);
      const [ax, ay] = left.px(t.x, c.f(t.x)), [bx, by] = right.px(p, t.value);
      const da = Math.hypot(x - ax, y - ay), db = Math.hypot(x - bx, y - by);
      if (Math.min(da, db) > 18) return null;
      return da <= db ? "left" : "right";
    },
    move: (which, x, y) => {
      const c = FUNCTIONS[key];
      const next = which === "left"
        ? slopeAt(c.f, Math.min(c.x[1], Math.max(c.x[0], left.fromPx(x, y)[0])))
        : right.fromPx(x, y)[0];
      p = Math.round(clampP(next) * 100) / 100;
      input.value = String(p);
      dragged = true;
      label();
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const c = FUNCTIONS[key];
    const { x, value } = legendre(c.f, p);
    const P = texColor(LINE_COLOR, "p"), FS = texColor(STAR_COLOR, "f^{\\ast}(p)");
    showCalc(env, [
      `f^{\\prime}(x) = ${P} \\text{ at } x = ${steadyFixedTex(x, -9, 9)}`,
      `${FS} = ${P} x - f(x) = ${steadyFixedTex(value, -9, 9)}`,
    ]);
    if (!dragged) showInstruction(env, "Drag a point along a graph, or set <i>p</i>", "bottom-left");
    else showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const r = canvasRect(s, 4, env.calc), gap = s.px(18);
    const half = (r.w - gap) / 2;
    const leftRect: Rect = { x: r.x, y: r.y, w: half, h: r.h }, rightRect: Rect = { x: r.x + half + gap, y: r.y, w: half, h: r.h };
    left = new Plot2D(s, leftRect, c.x, c.y);
    right = new Plot2D(s, rightRect, c.p[0] <= 0 ? [c.p[0], c.p[1]] : [0, c.p[1]], c.fy);

    // Left: f, and its tangent line with the slope p, which crosses the vertical axis at −f*(p). The label of that point
    // goes beside the vertical axis, on the side away from the point of tangency; near the horizontal axis, the numbers
    // on that axis make room for it.
    const side = x >= 0 ? -1 : 1;
    const nearAxis = Math.abs(value) * (leftRect.h / (c.y[1] - c.y[0])) < s.px(24);
    left.axes({
      names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }],
      clearOf: nearAxis ? [(side * s.px(30) * (c.x[1] - c.x[0])) / leftRect.w] : [],
    });
    const xs = Array.from({ length: 301 }, (_, k) => c.x[0] + ((c.x[1] - c.x[0]) * k) / 300);
    left.clipped(() => {
      left.path(xs.map((u): [number, number] => [u, c.f(u)]), F_COLOR, 2.5, [], true);
      left.path([[c.x[0], p * c.x[0] - value], [c.x[1], p * c.x[1] - value]], LINE_COLOR, 2.25, [], true);
    });
    left.dot(x, c.f(x), 6, LINE_COLOR);
    const intercept = -value;
    if (intercept >= c.y[0] && intercept <= c.y[1]) {
      left.dot(0, intercept, 5, STAR_COLOR);
      const [ix, iy] = left.px(0, intercept);
      left.label({ text: "−f*(p)", tex: "-f^{\\ast}(p)" }, 0, intercept, STAR_COLOR, [[ix, iy, side, 0], [ix, iy, -side, 0]], 9);
    }
    const fx = c.x[1] - 0.12 * (c.x[1] - c.x[0]);
    if (c.f(fx) < c.y[1]) left.label({ text: "f", tex: "f" }, fx, c.f(fx), F_COLOR);
    else {
      // Where the graph leaves the top of the plot.
      const top = xs.filter(u => u > 0 && c.f(u) <= c.y[1]).pop() ?? fx;
      left.label({ text: "f", tex: "f" }, top, c.f(top), F_COLOR);
    }

    // Right: f*, with the point (p, f*(p)).
    right.axes({ names: [{ text: "p", tex: "p" }, { text: "y", tex: "y" }] });
    const ps = Array.from({ length: 301 }, (_, k) => right.xRange[0] + ((right.xRange[1] - right.xRange[0]) * k) / 300)
      .filter(u => u >= c.p[0] && u <= c.p[1]);
    right.clipped(() => {
      right.path(ps.map((u): [number, number] => [u, legendre(c.f, u).value]), STAR_COLOR, 2.5, [], true);
      right.segment([p, 0], [p, value], "rgba(60, 64, 67, 0.6)", 1.25, [4, 4]);
    });
    right.dot(p, value, 6, STAR_COLOR);
    const last = ps[Math.floor(ps.length * 0.85)];
    right.label({ text: "f*", tex: "f^{\\ast}" }, last, legendre(c.f, last).value, STAR_COLOR);
    s.finish();
  };
};
