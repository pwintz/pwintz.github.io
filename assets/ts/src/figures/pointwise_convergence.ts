// ╭───────────────────────────────────────────────────────────────╮
// │   Pointwise convergence: at each x, f_n(x) → f(x)               │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots. The upper one has the graphs of a few functions f_n of a sequence, their candidate limit f, and a point x of
// the set X that the reader drags, with the values f_n(x) on the vertical line through x and the band of heights within
// ε of f(x). The lower one plots the numbers f_n(x) against n, with the band from f(x) − ε to f(x) + ε, and the N
// after which every f_n(x) stays in the band: the N of the definition, for this x and this ε. Its dots outside the band
// are orange. A slider sets ε. Buttons choose a sequence that converges pointwise to f or one that doesn't, and a menu
// chooses among examples of each. The verdict gives N, or says that there is none (f_n(x) leaves the band for ever larger
// n), so that dragging x shows how N depends on x, and that the sequences that don't converge fail at some x.
//
// Params (all optional):
//   example:  the id of the example shown first (see EXAMPLES; default: the first sequence that converges).
//   epsilon:  ε at the start (default 0.1).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Example, GUIDE, addMathSlider, avoidDot, avoidPath, begin2D, clamp, exampleChoice, roundTo, showVerdict } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, fixed, pointGap, showKey, texHTML } from "./widget";

export interface PointwiseExample extends Example {
  fn: (n: number, x: number) => number;
  /** The candidate limit. */
  f: (x: number) => number;
  /** f_n(x) and f in TeX, for the key. */
  fnTex: string;
  fTex: string;
  /** The set X (an interval), the upper plot's vertical range, and the n of the graphs drawn. */
  x: [number, number];
  y: [number, number];
  graphs: number[];
  /** Where x starts. */
  at: number;
}

const xn = (n: number, x: number) => x ** n;
const stepAt1 = (x: number) => (x < 1 ? 0 : 1);

export const EXAMPLES: PointwiseExample[] = [
  {
    id: "power", name: "xⁿ", fn: xn, f: stepAt1, yes: true, x: [0, 1], y: [-0.15, 1.15], graphs: [1, 2, 4, 8, 16, 32], at: 0.8,
    fnTex: "f_n(x) = x^n", fTex: "f(x) = 0 \\text{ for } x < 1, \\ f(1) = 1",
  },
  {
    id: "over-n", name: "x/n", fn: (n, x) => x / n, f: () => 0, yes: true, x: [0, 2], y: [-0.2, 2.1], graphs: [1, 2, 3, 4, 6, 10], at: 1.5,
    fnTex: "f_n(x) = x/n", fTex: "f(x) = 0",
  },
  {
    id: "bump", name: "nx e^(−nx)", fn: (n, x) => n * x * Math.exp(-n * x), f: () => 0, yes: true, x: [0, 2], y: [-0.1, 0.5],
    graphs: [1, 2, 4, 8, 16], at: 0.3, fnTex: "f_n(x) = n x e^{-n x}", fTex: "f(x) = 0",
  },
  {
    id: "power-zero", name: "xⁿ, with f = 0", fn: xn, f: () => 0, yes: false, x: [0, 1], y: [-0.15, 1.15], graphs: [1, 2, 4, 8, 16, 32],
    at: 1, fnTex: "f_n(x) = x^n", fTex: "f(x) = 0",
  },
  {
    id: "sin", name: "sin(nx)", fn: (n, x) => Math.sin(n * x), f: () => 0, yes: false, x: [0, 3], y: [-1.25, 1.25], graphs: [1, 2, 3, 5],
    at: 1, fnTex: "f_n(x) = \\sin(n x)", fTex: "f(x) = 0",
  },
];

/**
 * The N of the definition for this x and ε: one more than the last n (up to `cap`) such that |f_n(x) − f(x)| ≥ ε. Null
 * when there are such n past cap/2, which, for these examples, means that there are ever larger ones (no N works).
 */
export function firstN(ex: PointwiseExample, x: number, eps: number, cap = 20000): number | null {
  const fx = ex.f(x);
  let last = 0;
  for (let n = 1; n <= cap; n++) if (!(Math.abs(ex.fn(n, x) - fx) < eps)) last = n;
  return last > cap / 2 ? null : last + 1;
}

const BLUE = PLOT_COLORS[0], ORANGE = PLOT_COLORS[1], GREEN = PLOT_COLORS[2];
const BAND = "rgba(0, 158, 115, 0.15)", FAINT = "rgba(0, 114, 178, 0.45)";
const HANDLE = 6.5;

export const pointwiseConvergence: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  let x = 0, eps = Number(env.params.epsilon ?? 0.1);
  const choice = exampleChoice(env, "The sequence <i>f<sub>n</sub></i>", ["Converges to <i>f</i>", "Doesn't converge to <i>f</i>"], "f_n(x) =", EXAMPLES,
    () => { x = choice.current().at; });
  x = choice.current().at;
  addMathSlider(env, v => `\\varepsilon = ${fixed(v)}`, { min: 0.02, max: 0.5, step: 0.01, value: eps }, v => { eps = v; });
  let top: Plot2D | null = null, dragged = false;
  // x: its handle on the axis, or the vertical line through it.
  enableDrag<true>(env.canvas, {
    pick: (px, py) => {
      if (!top) return null;
      const [gx] = top.px(x, 0), r = top.rect;
      return Math.abs(px - gx) < 12 && py >= r.y && py <= r.y + r.h + 14 ? true : null;
    },
    move: (_, px, py) => {
      if (!top) return;
      x = clamp(roundTo(top.fromPx(px, py)[0], 0.01), ...choice.current().x);
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    choice.fit();
    const ex = choice.current(), fx = ex.f(x), N = firstN(ex, x, eps);
    showKey(env, [
      { line: "solid", color: BLUE, label: texHTML(env, `${ex.fnTex}, \\ n = ${ex.graphs.join(", ")}`) },
      { line: "solid", color: ORANGE, label: texHTML(env, ex.fTex) },
    ], "top-right");
    showVerdict(env, N !== null, N !== null
      ? `<i>N</i> = ${N}: |<i>f<sub>n</sub></i>(<i>x</i>) − <i>f</i>(<i>x</i>)| &lt; ε for all <i>n</i> ≥ ${N}.`
      : `No <i>N</i>: |<i>f<sub>n</sub></i>(<i>x</i>) − <i>f</i>(<i>x</i>)| ≥ ε for ever larger <i>n</i>.`,
    dragged ? "" : "Drag <i>x</i>.");

    const s = begin2D(env), all = canvasRect(s, 4, env.key);
    const gap = s.px(14), upperH = (all.h - gap) * 0.6;
    const xr: [number, number] = [ex.x[0] - 0.08 * (ex.x[1] - ex.x[0]), ex.x[1] + 0.08 * (ex.x[1] - ex.x[0])];
    const p = (top = new Plot2D(s, { x: all.x, y: all.y, w: all.w, h: upperH }, xr, ex.y));
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: [x] });
    const along = (g: (u: number) => number, n = 400) => Array.from({ length: n + 1 }, (_, k): [number, number] => {
      const u = ex.x[0] + ((ex.x[1] - ex.x[0]) * k) / n;
      return [u, g(u)];
    });
    p.clipped(() => {
      for (const n of ex.graphs) p.path(along(u => ex.fn(n, u), 600), FAINT, 1.5);
      // f, with a jump drawn as a jump: a dot at its value at 1 for xⁿ.
      p.path(along(ex.f).filter(([u]) => ex.f(u) === ex.f(ex.x[0])), ORANGE, 3);
      // The heights within ε of f(x), and the line through x.
      p.polygon([[x - 0.012 * (xr[1] - xr[0]), fx - eps], [x + 0.012 * (xr[1] - xr[0]), fx - eps],
        [x + 0.012 * (xr[1] - xr[0]), fx + eps], [x - 0.012 * (xr[1] - xr[0]), fx + eps]], BAND, GREEN, 1.5);
      p.segment([x, ex.y[0]], [x, ex.y[1]], GUIDE, 1.25, [4, 4]);
    });
    if (ex.f(ex.x[1]) !== ex.f(ex.x[0])) {
      p.dot(ex.x[1], ex.f(ex.x[0]), 4.5, ORANGE, true);
      p.dot(ex.x[1], ex.f(ex.x[1]), 4.5, ORANGE);
    }
    for (const n of ex.graphs) p.dot(x, ex.fn(n, x), 3, BLUE);
    p.dot(x, fx, 4, ORANGE);
    p.dot(x, 0, HANDLE, BLUE);
    for (const n of ex.graphs) avoidPath(s, along(u => ex.fn(n, u), 40).map(q => p.px(...q)));
    avoidDot(s, ...p.px(x, 0), HANDLE);
    const [hx, hy] = p.px(x, 0);
    p.label({ text: "x", tex: "x" }, x, 0, BLUE, [[hx, hy, 0, 1], [hx, hy, 0, -1]], pointGap(s, HANDLE));

    // The numbers f_n(x) against n, the band within ε of f(x), and N.
    const nMax = N === null ? 40 : Math.max(20, Math.min(600, N + Math.max(5, Math.round(N * 0.25))));
    const values = Array.from({ length: nMax }, (_, k) => ex.fn(k + 1, x));
    // Room above the dots for the axis's name.
    const lo = Math.min(fx - eps, ...values), hi = Math.max(fx + eps, ...values), pad = 0.12 * (hi - lo || 1);
    const q = new Plot2D(s, { x: all.x, y: all.y + upperH + gap, w: all.w, h: all.h - upperH - gap }, [-0.04 * nMax, nMax * 1.04],
      [Math.min(0, lo - pad), Math.max(0, hi + 2.5 * pad)]);
    q.axes({ names: [{ text: "n", tex: "n" }, { text: "f_n(x)", tex: "f_n(x)" }], clearOf: N !== null ? [N] : [] });
    q.polygon([[0, fx - eps], [nMax * 1.04, fx - eps], [nMax * 1.04, fx + eps], [0, fx + eps]], BAND);
    q.clipped(() => {
      q.segment([0, fx], [nMax * 1.04, fx], ORANGE, 1.5, [6, 5]);
      if (N !== null) q.segment([N, q.yRange[0]], [N, q.yRange[1]], GREEN, 1.5, [4, 4]);
    });
    const r = nMax > 200 ? 1.5 : nMax > 60 ? 2.2 : 3.2;
    values.forEach((v, k) => q.dot(k + 1, v, r, Math.abs(v - fx) < eps ? BLUE : ORANGE));
    if (N !== null) {
      const [nx, ny] = q.px(N, q.yRange[1]);
      q.label({ text: "N", tex: "N" }, N, q.yRange[1], GREEN, [[nx, ny, 1, 1], [nx, ny, -1, 1]], 4);
    }
    s.finish();
  };
};
