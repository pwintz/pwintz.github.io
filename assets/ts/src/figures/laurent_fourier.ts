// ╭───────────────────────────────────────────────────────────────╮
// │   A Laurent series on a circle is a Fourier series              │
// ╰───────────────────────────────────────────────────────────────╯
// Two views side by side (stacked when narrow). On the left, the complex plane with the poles 1/2 and 2 of
// f(z) = 1/((z − 1/2)(2 − z)) (crosses), the annulus 1/2 < |z| < 2 where its Laurent series about 0 converges (shaded),
// and a circle |z| = ρ in the annulus, which the reader drags to change ρ. On the right, the Fourier coefficients
// c_n = a_n ρ^n of the periodic function θ ↦ f(ρ e^{iθ}) as vertical lines for n = −8, …, 8, where a_n are the Laurent
// coefficients. As the circle nears the pole 2, the coefficients with n > 0 decay more slowly; as it nears the pole
// 1/2, those with n < 0 do. A box gives a_n and c_n.
//
// Params (all optional):
//   rho:  the radius at the start (default 1).

import { OKABE_ITO } from "../common/scene3d";
import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { AXIS_COLOR, Plot2D, Rect, canvasRect, equalRanges } from "./plot2d";
import { Widget, fixed, showCalc, showInstruction, texColor } from "./widget";

/** The poles of f, inside and outside the annulus. */
export const INNER = 0.5, OUTER = 2;

/** f(z) = 1/((z − 1/2)(2 − z)) at the complex number z = [re, im]. */
export function f(z: [number, number]): [number, number] {
  const a: [number, number] = [z[0] - INNER, z[1]], b: [number, number] = [OUTER - z[0], -z[1]];
  const d: [number, number] = [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const m = d[0] * d[0] + d[1] * d[1];
  return [d[0] / m, -d[1] / m];
}

/** The Laurent coefficient a_n of f about 0 in the annulus 1/2 < |z| < 2: 2^{−n}/3 for n ≥ 0, and 2^n · 4/3 for n < 0. */
export const laurentCoefficient = (n: number) => (n >= 0 ? 2 ** -n / 3 : (4 / 3) * 2 ** n);

/** The Fourier coefficient c_n = a_n ρ^n of θ ↦ f(ρ e^{iθ}). */
export const fourierCoefficient = (n: number, rho: number) => laurentCoefficient(n) * rho ** n;

/** The sum of a_n z^n over |n| ≤ N, at z = [re, im]. */
export function laurentPartialSum(z: [number, number], N: number): [number, number] {
  const r = Math.hypot(z[0], z[1]), t = Math.atan2(z[1], z[0]);
  let re = 0, im = 0;
  for (let n = -N; n <= N; n++) {
    const c = laurentCoefficient(n) * r ** n;
    re += c * Math.cos(n * t);
    im += c * Math.sin(n * t);
  }
  return [re, im];
}

const RING = "rgba(0, 114, 178, 0.12)", RING_EDGE = "rgba(0, 114, 178, 0.6)", CIRCLE = OKABE_ITO.vermillion;
const POLE = "#2f3542", LINES = PLOT_COLORS[1];
const MIN = 0.56, MAX = 1.9, NMAX = 8;

export const laurentFourier: Widget = env => {
  const o = { rho: Math.min(MAX, Math.max(MIN, Number(env.params.rho ?? 1))), dragged: false };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "16 / 9";
  let plane: Plot2D | null = null;
  enableDrag(env.canvas, {
    pick: (px, py) => {
      if (!plane) return null;
      const [cx, cy] = plane.px(0, 0), unit = plane.px(1, 0)[0] - cx;
      return Math.abs(Math.hypot(px - cx, py - cy) - o.rho * unit) < 12 ? "rho" : null;
    },
    move: (_k, px, py) => {
      if (!plane) return;
      const [x, y] = plane.fromPx(px, py);
      o.rho = Math.round(Math.min(MAX, Math.max(MIN, Math.hypot(x, y))) * 100) / 100;
      o.dragged = true;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene, rho = o.rho;
    // Over the coefficients, which are short at the top right.
    showCalc(env, [
      `a_n = \\begin{cases} \\tfrac{1}{3} \\, 2^{-n}, & n \\geq 0 \\\\ \\tfrac{4}{3} \\, 2^{n}, & n < 0 \\end{cases}`,
      `${texColor(LINES, "c_n")} = a_n ${texColor(CIRCLE, "\\rho")}^n = a_n \\cdot ${texColor(CIRCLE, fixed(rho, 2))}^n`,
    ], "top-right");
    showInstruction(env, o.dragged ? "" : "Drag the circle.", "bottom-left");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const whole = canvasRect(s, 4);
    const narrow = whole.w < 1.4 * whole.h;
    const head = s.px(15) * 1.6, gap = s.px(20), axisRoom = s.px(4);
    // The coefficients start below the box of calculations (over the right side), and the plane gets the whole height.
    const calcBottom = env.calc.hidden ? 0 : env.calc.offsetTop + env.calc.offsetHeight + s.px(4);
    const left: Rect = narrow
      ? { x: whole.x, y: whole.y + head, w: whole.w, h: (whole.h - 2 * head - gap) / 2 }
      : { x: whole.x, y: whole.y + head, w: (whole.w - gap) * 0.45, h: whole.h - head };
    const rightTop = narrow ? left.y + left.h + gap + head : Math.max(whole.y + head, calcBottom + head);
    const right: Rect = narrow
      ? { x: whole.x, y: rightTop, w: whole.w, h: whole.y + whole.h - rightTop - axisRoom }
      : { x: left.x + left.w + gap, y: rightTop, w: whole.w - left.w - gap, h: whole.y + whole.h - rightTop - axisRoom };
    const headFont = `bold ${s.px(15)}px system-ui, sans-serif`;
    s.ctx.textBaseline = "middle";
    s.haloText("Complex plane", left.x + left.w / 2, left.y - head / 2, AXIS_COLOR, headFont);
    s.haloText("Fourier coefficients on the circle", right.x + right.w / 2, right.y - head / 2, AXIS_COLOR, headFont);
    s.ctx.textBaseline = "alphabetic";

    // ── The plane ──
    const [xr, yr] = equalRanges([-2.5, 2.5], [-2.5, 2.5], left.w, left.h);
    const pl = new Plot2D(s, left, xr, yr);
    plane = pl;
    // No tick label at 2, where the label of the pole goes.
    pl.axes({ xStep: 1, yStep: 1, names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }], clearOf: [OUTER] });
    const circle = (r: number) => Array.from({ length: 181 }, (_, i) => [r * Math.cos((i * Math.PI) / 90), r * Math.sin((i * Math.PI) / 90)] as [number, number]);
    pl.clipped(() => {
      // The annulus: the outer disk with the inner disk cut out.
      const ctx = s.ctx, [cx, cy] = pl.px(0, 0), unit = pl.px(1, 0)[0] - cx;
      ctx.beginPath();
      ctx.arc(cx, cy, OUTER * unit, 0, 2 * Math.PI);
      ctx.arc(cx, cy, INNER * unit, 0, 2 * Math.PI, true);
      ctx.fillStyle = RING;
      ctx.fill();
      pl.path(circle(OUTER), RING_EDGE, 1.25, [5, 4]);
      pl.path(circle(INNER), RING_EDGE, 1.25, [5, 4]);
      pl.path(circle(rho), CIRCLE, 2.75);
    });
    for (const z of [INNER, OUTER]) {
      const [px, py] = pl.px(z, 0), r = 5;
      s.ctx.beginPath();
      s.ctx.moveTo(px - r, py - r); s.ctx.lineTo(px + r, py + r);
      s.ctx.moveTo(px - r, py + r); s.ctx.lineTo(px + r, py - r);
      s.ctx.strokeStyle = POLE;
      s.ctx.lineWidth = 2.5;
      s.ctx.stroke();
      pl.pointLabel({ text: z === INNER ? "1/2" : "2", tex: z === INNER ? "\\tfrac{1}{2}" : "2" }, z, 0, POLE, 6, "se");
    }
    // Outside the circle, at its upper left.
    const t = (3 * Math.PI) / 4;
    pl.pointLabel({ text: `ρ = ${fixed(rho, 2)}`, tex: `\\rho = ${fixed(rho, 2)}` }, rho * Math.cos(t), rho * Math.sin(t), CIRCLE, 1.5, "nw");

    // ── The coefficients ──
    // A little room under the axis for its tick labels; the lines at n = ±1 would cross labels on the vertical axis.
    const g = new Plot2D(s, right, [-NMAX - 0.7, NMAX + 0.7], [-0.2, 1.45]);
    g.axes({ xStep: 2, yStep: 0.5, names: ["n", { text: "c_n", tex: "c_n" }], yTickLabels: false });
    for (let n = -NMAX; n <= NMAX; n++) {
      const c = fourierCoefficient(n, rho);
      g.segment([n, 0], [n, Math.min(c, 1.45)], LINES, 3);
      g.dot(n, Math.min(c, 1.45), 4, LINES);
    }
    s.finish();
  };
};
