// ╭───────────────────────────────────────────────────────────────╮
// │   The gamma function and the factorial                         │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of the gamma function Γ for x from −3.5 to 5.3, in pieces between its poles at 0, −1, −2, … (dashed
// vertical lines), and the factorials 0!, 1!, …, 4! as dots at (n + 1, n!), on the graph. The reader drags a point x
// along the horizontal axis; the figure marks (x, Γ(x)) and (x + 1, Γ(x + 1)), joined by an arrow labeled "× x", and a
// box works out Γ(x + 1) = x Γ(x). The point snaps to whole and half-whole numbers. At a positive whole number n, the
// box adds Γ(n) = (n − 1)!.
//
// Params (all optional):
//   x:  where the point starts (default 3.5).

import { OKABE_ITO } from "../common/scene3d";
import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect } from "./plot2d";
import { drawArrow } from "./plane_arrows";
import { Widget, fixed, pointGap, showCalc, showInstruction, sideDirection, texColor, texHTML } from "./widget";

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
  12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

/** The gamma function, by Lanczos's approximation (about 15 digits), with Euler's reflection formula for x < 1/2. */
export function gamma(x: number): number {
  if (Number.isInteger(x) && x <= 0) return NaN;
  if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x));
  const z = x - 1;
  let a = LANCZOS[0];
  const t = z + 7.5;
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (z + i);
  return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * a;
}

/** n! for a whole number n ≥ 0. */
export const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

/** x, snapped to the nearest multiple of 1/2 within `within`, and kept `gap` away from the poles 0, −1, −2, …. */
export function snapX(x: number, within = 0.06, gap = 0.12): number {
  const half = Math.round(2 * x) / 2;
  let v = Math.abs(x - half) <= within ? half : x;
  const pole = Math.round(v);
  if (pole <= 0 && Math.abs(v - pole) < gap) v = pole + (x >= pole ? gap : -gap);
  return v;
}

const CURVE = PLOT_COLORS[0], POINT = OKABE_ITO.vermillion, FACT = OKABE_ITO.orange, POLE = "#7a8088";
const XR: [number, number] = [-3.5, 5.3], YR: [number, number] = [-5, 25];

/** A number for the box: whole numbers as they are, and others to two decimals. */
const num = (v: number) => (Number.isInteger(v) ? String(v) : fixed(v, 2)).replace("−", "-");

export const gammaFunction: Widget = env => {
  const o = { x: snapX(Math.min(4.2, Math.max(-3.3, Number(env.params.x ?? 3.5)))), dragged: false };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let plot: Plot2D | null = null;
  enableDrag(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const r = plot.rect;
      if (py < r.y || py > r.y + r.h + 8) return null;
      return Math.abs(px - plot.px(o.x, 0)[0]) < 14 ? "x" : null;
    },
    move: (_k, px) => {
      if (!plot) return;
      const x = snapX(Math.min(4.2, Math.max(-3.3, plot.fromPx(px, 0)[0])));
      if (x === o.x && o.dragged) return;
      o.x = x;
      o.dragged = true;
      env.redraw();
    },
  });
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = env.scene;
    const x = o.x, gx = gamma(x), gx1 = gamma(x + 1);
    const X = texColor(POINT, num(x));
    const n = Math.round(x);
    // At a positive whole number, the factorial that Γ gives; at a positive half-whole number, the factorial that isn't
    // defined.
    const extra = Number.isInteger(x) && n >= 1 ? [texColor(FACT, `\\Gamma(${n}) = ${n - 1}! = ${factorial(n - 1)}`)]
      : Number.isInteger(x - 0.5) && x > 1 ? [`(${num(x - 1)})! \\text{ is not defined}`]
      // An empty line of the same height, so that the plot under the box doesn't move while the reader drags.
      : ["\\vphantom{\\Gamma(4) = 3!}"];
    showCalc(env, [
      `\\Gamma(x + 1) = x \\, \\Gamma(x)`,
      `\\Gamma(${num(x + 1)}) = ${X} \\cdot \\Gamma(${num(x)}) = ${X} \\cdot ${num(gx)} = ${num(gx1)}`,
      ...extra,
    ], "top-left");
    showInstruction(env, o.dragged ? "" : `Drag ${T("x")}.`, "bottom-left");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const pl = new Plot2D(s, canvasRect(s, 4, env.calc), XR, YR);
    plot = pl;
    pl.axes({ xStep: 1, yStep: 5, names: ["x", { text: "Γ(x)", tex: "\\Gamma(x)" }], clearOf: [x] });
    // The poles, and the graph between them.
    pl.clipped(() => {
      for (let k = 0; k >= Math.ceil(XR[0]); k--) pl.segment([k, YR[0]], [k, YR[1]], POLE, 1, [4, 4]);
      const edges = [XR[0], -3, -2, -1, 0, XR[1]];
      for (let i = 0; i + 1 < edges.length; i++) {
        const a = edges[i], b = edges[i + 1], m = 300;
        const pts: [number, number][] = [];
        for (let j = 0; j <= m; j++) {
          const u = a + ((b - a) * j) / m;
          if (Math.abs(u - Math.round(u)) < 1e-4 && Math.round(u) <= 0) continue;
          const v = gamma(u);
          pts.push([u, Math.max(YR[0] - 50, Math.min(YR[1] + 50, v))]);
        }
        pl.path(pts, CURVE, 2.25, [], true);
      }
    });
    // The factorials, as dots at (n + 1, n!), labeled on a side clear of the graph and of the arrow over it.
    const factSides = ["n", "n", "n", "se", "w"];
    for (let k = 0; k <= 4; k++) {
      pl.dot(k + 1, factorial(k), 5, FACT);
      pl.pointLabel({ text: `${k}!`, tex: `${k}!` }, k + 1, factorial(k), FACT, 5, factSides[k]);
    }
    /** Anchors at the plot point (x, y) on the given sides, in order of preference. */
    const sides = (x: number, y: number, list: string[]) =>
      list.map((side): [number, number, number, number] => [...pl.px(x, y), ...sideDirection(side)!]);
    // x, Γ(x), and Γ(x + 1).
    const inView = (v: number) => v > YR[0] && v < YR[1];
    pl.segment([x, 0], [x, Math.max(YR[0], Math.min(YR[1], gx))], POINT, 1.25, [4, 3]);
    // An arrow from one point to the other, stopping short of the dots, if they are far enough apart.
    const [ax, ay] = pl.px(x, gx), [bx, by] = pl.px(x + 1, gx1);
    const len = Math.hypot(bx - ax, by - ay);
    const arrow = inView(gx) && inView(gx1) && len > 24;
    if (arrow) {
      const cut = 9 / len;
      drawArrow(pl, [x + cut, gx + (gx1 - gx) * cut], [x + 1 - cut, gx1 - (gx1 - gx) * cut], POINT, 2);
    }
    if (inView(gx)) {
      pl.dot(x, gx, 5.5, POINT);
      pl.label({ text: "Γ(x)", tex: "\\Gamma(x)" }, x, gx, POINT, sides(x, gx, gx > 0 ? ["nw", "w", "n", "sw"] : ["sw", "w", "s", "nw"]), pointGap(s, 5.5));
    }
    if (inView(gx1)) {
      pl.dot(x + 1, gx1, 5.5, POINT);
      pl.label({ text: "Γ(x + 1)", tex: "\\Gamma(x + 1)" }, x + 1, gx1, POINT, sides(x + 1, gx1, gx1 > 0 ? ["se", "e", "s", "ne"] : ["ne", "e", "n", "se"]), pointGap(s, 5.5));
    }
    if (arrow) {
      // Diagonally above the middle of the arrow, on the side away from its tip, so that the label's box stays clear of
      // the arrow (and of the graph, which is under the arrow for x > 0, where Γ is convex); or else diagonally below.
      const mx = (ax + bx) / 2, my = (ay + by) / 2, d = Math.SQRT1_2, rising = by < ay;
      pl.label({ text: `× ${num(x)}`, tex: `\\times ${num(x)}` }, x + 0.5, (gx + gx1) / 2, POINT,
        rising ? [[mx, my, -d, -d], [mx, my, d, d]] : [[mx, my, d, -d], [mx, my, -d, d]]);
    }
    // The handle for x, on the horizontal axis.
    pl.dot(x, 0, 7, POINT);
    pl.pointLabel({ text: "x", tex: "x" }, x, 0, POINT, 7, "s");
    s.finish();
  };
};
