// ╭───────────────────────────────────────────────────────────────╮
// │      A complex number in the plane: its parts and its modulus   │
// ╰───────────────────────────────────────────────────────────────╯
// The complex number z = a + b i as a point of the complex plane, with an arrow from 0 to z whose length is the modulus
// |z|, dashed segments for the real part a (along the real axis) and the imaginary part b (up to z), and an arc with an
// arrowhead for the argument θ (from the positive real axis to the arrow, counterclockwise for θ > 0), each in its own
// color. The reader drags
// z, which snaps to the grid; the box over the canvas calculates |z| = √(a² + b²), in the colors of the drawing; the
// arc's label gives θ in degrees.
//
// Params (all optional):
//   z:     [a, b], the number at the start (default [3, 4]).
//   x, y:  the ranges to show (default [-4.5, 4.5] each); z stays inside them.
//   snap:  the grid step that z snaps to (default 1), so that a and b are whole numbers.

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, showCalc, texColor } from "./widget";

// a and b each in their own color (in the drawing and in the calculation), like |z| and θ.
const MODULUS = PLOT_COLORS[1], ARGUMENT = PLOT_COLORS[2], A_COLOR = PLOT_COLORS[0], B_COLOR = "#a51d2d", POINT = "#2f3542";

/** A number as TeX, with a minus sign, and with at most 2 decimals (none for a whole number). */
export const numTex = (v: number): string => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

/** TeX for a + b i, such as "3 + 4 i", "3 - 4 i", "-2 i", or "0". */
export function complexTex(a: number, b: number): string {
  const im = (v: number) => (v === 1 ? "i" : v === -1 ? "-i" : `${numTex(v)} i`);
  if (b === 0) return numTex(a);
  if (a === 0) return im(b);
  return `${numTex(a)} ${b < 0 ? "-" : "+"} ${im(Math.abs(b))}`;
}

/**
 * The calculation of |z| for z = a + b i: |z| = √(a² + b²) = √(9 + 16) = 5, with "≈" and 2 decimals when the root
 * isn't whole. Negative parts are squared in parentheses, such as (-2)².
 */
export function modulusTex(a: number, b: number, colors: { a?: string; b?: string; modulus?: string } = {}): string {
  const paint = (color: string | undefined, t: string) => (color ? texColor(color, t) : t);
  const A = (t: string) => paint(colors.a, t), B = (t: string) => paint(colors.b, t), M = (t: string) => paint(colors.modulus, t);
  const sq = (v: number) => (v < 0 ? `(${numTex(v)})^2` : `${numTex(v)}^2`);
  const sum = a * a + b * b, root = Math.sqrt(sum);
  const whole = Math.abs(root - Math.round(root)) < 1e-9;
  return `${M("\\lvert z \\rvert")} = \\sqrt{${A("a^2")} + ${B("b^2")}} = \\sqrt{${A(sq(a))} + ${B(sq(b))}} = \\sqrt{${numTex(sum)}} ${whole ? "=" : "\\approx"} ${M(whole ? numTex(Math.round(root)) : root.toFixed(2))}`;
}

/** The argument θ of a + b i in degrees, from −180° to 180°: "\theta = 90^{\circ}", or "≈" with 1 decimal. Null for 0. */
export function argumentTex(a: number, b: number): string | null {
  if (a === 0 && b === 0) return null;
  const deg = (Math.atan2(b, a) * 180) / Math.PI;
  const whole = Math.abs(deg - Math.round(deg)) < 1e-9;
  return `\\theta ${whole ? "=" : "\\approx"} ${whole ? numTex(Math.round(deg)) : deg.toFixed(1)}^{\\circ}`;
}

export const complexPoint: Widget = env => {
  const p = env.params;
  const xr = ((p.x as number[] | undefined) ?? [-4.5, 4.5]) as [number, number];
  const yr = ((p.y as number[] | undefined) ?? [-4.5, 4.5]) as [number, number];
  const snap = Number(p.snap ?? 1);
  const z = ((p.z as number[] | undefined) ?? [3, 4]).map(Number) as [number, number];
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, xr, yr);

  // ── Dragging z, snapped to the grid and kept in the ranges ──
  const fit = (v: number, [lo, hi]: [number, number]) => {
    const step = snap > 0 ? snap : 1e-9;
    return Math.min(Math.floor(hi / step) * step, Math.max(Math.ceil(lo / step) * step, Math.round(v / step) * step));
  };
  enableDrag(env.canvas, {
    pick: (px, py) => {
      const [zx, zy] = plot.px(z[0], z[1]);
      return Math.hypot(px - zx, py - zy) <= 16 ? "z" : null;
    },
    move: (_t, px, py) => {
      const [a, b] = plot.fromPx(px, py);
      const next: [number, number] = [fit(a, xr), fit(b, yr)];
      if (next[0] === z[0] && next[1] === z[1]) return;
      [z[0], z[1]] = next;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    const [a, b] = z;
    const thetaTex = argumentTex(a, b);
    showCalc(env, [modulusTex(a, b, { a: A_COLOR, b: B_COLOR, modulus: MODULUS })], "top-left");
    env.readout.innerHTML = "";

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges(xr, yr, rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1, clearOf: z[0] !== 0 ? [z[0] / 2] : [], names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    const ctx = s.ctx;
    const unit = plot.px(1, 0)[0] - plot.px(0, 0)[0];
    const r = Math.hypot(a, b), theta = Math.atan2(b, a);

    // The real part along the real axis, and the imaginary part up (or down) to z.
    if (a !== 0) plot.segment([0, 0], [a, 0], A_COLOR, 1.75, [5, 4]);
    if (b !== 0) plot.segment([a, 0], [a, b], B_COLOR, 1.75, [5, 4]);
    // The argument: an arc from the positive real axis to the arrow, with an arrowhead at its end.
    if (r > 0 && theta !== 0) {
      const ar = Math.min(0.9, 0.6 * r);
      const [cx, cy] = plot.px(0, 0);
      ctx.beginPath();
      ctx.arc(cx, cy, ar * unit, 0, -theta, theta > 0);
      ctx.strokeStyle = ARGUMENT;
      ctx.lineWidth = 2;
      ctx.stroke();
      // The arrowhead, along the arc's direction at its end.
      const hx = cx + ar * unit * Math.cos(theta), hy = cy - ar * unit * Math.sin(theta);
      const dir = Math.sign(theta), tx = -Math.sin(theta) * dir, ty = -Math.cos(theta) * dir;
      const h = s.px(9);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx - tx * h - ty * h * 0.45, hy - ty * h + tx * h * 0.45);
      ctx.lineTo(hx - tx * h + ty * h * 0.45, hy - ty * h - tx * h * 0.45);
      ctx.closePath();
      ctx.fillStyle = ARGUMENT;
      ctx.fill();
      const mid = theta / 2, lr = ar + 0.3;
      const [lx, ly] = plot.px(lr * Math.cos(mid), lr * Math.sin(mid));
      // The arc's label gives θ's value, such as θ ≈ 53.1°.
      s.labelAway({ text: "θ", tex: thetaTex ?? "\\theta" }, [[lx, ly, Math.cos(mid), -Math.sin(mid)], [lx, ly, 0, 0]], ARGUMENT, `${s.px(16)}px serif`, 2);
    }
    // The modulus: the arrow from 0 to z.
    if (r > 0) {
      const [x0, y0] = plot.px(0, 0), [x1, y1] = plot.px(a, b);
      const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
      const h = Math.min(s.px(12), len * 0.4), ex1 = x1 - ux * 4, ey1 = y1 - uy * 4;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(ex1 - ux * h * 0.8, ey1 - uy * h * 0.8);
      ctx.strokeStyle = MODULUS;
      ctx.lineWidth = 2.75;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.lineTo(ex1 - ux * h - uy * h * 0.45, ey1 - uy * h + ux * h * 0.45);
      ctx.lineTo(ex1 - ux * h + uy * h * 0.45, ey1 - uy * h - ux * h * 0.45);
      ctx.closePath();
      ctx.fillStyle = MODULUS;
      ctx.fill();
      s.avoidSegment(x0, y0, x1, y1);
    }
    // Labels: the parts, on the side away from the arrow, then the modulus, beside the middle of the arrow, on the
    // side away from the parts.
    const mod = Math.sqrt(a * a + b * b);
    const modText = Math.abs(mod - Math.round(mod)) < 1e-9 ? numTex(mod) : `${mod.toFixed(2)}`;
    if (a !== 0) {
      const [mx, my] = plot.px(a / 2, 0), down = b >= 0 ? 1 : -1;
      plot.label({ text: `a = ${numTex(a)}`, tex: `a = ${numTex(a)}` }, a / 2, 0, A_COLOR, [[mx, my, 0, down], [mx, my, 0, -down]], 6);
    }
    if (b !== 0) {
      const [mx, my] = plot.px(a, b / 2), out = a >= 0 ? 1 : -1;
      plot.label({ text: `b = ${numTex(b)}`, tex: `b = ${numTex(b)}` }, a, b / 2, B_COLOR, [[mx, my, out, 0], [mx, my, -out, 0]], 6);
    }
    if (r > 0) {
      const [mx, my] = plot.px(a / 2, b / 2);
      // The normal on the side away from the parts: the parts are below-right of the arrow in the first quadrant.
      const [x1, y1] = plot.px(a, b), [x0, y0] = plot.px(0, 0);
      const len = Math.hypot(x1 - x0, y1 - y0);
      let nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
      // The corner (a, 0) is on the parts' side; point the normal away from it.
      const [kx, ky] = plot.px(a, 0);
      if ((kx - mx) * nx + (ky - my) * ny > 0) { nx = -nx; ny = -ny; }
      const tex = Math.abs(mod - Math.round(mod)) < 1e-9 ? `\\lvert z \\rvert = ${modText}` : `\\lvert z \\rvert \\approx ${modText}`;
      plot.label({ text: `|z| = ${modText}`, tex }, a / 2, b / 2, MODULUS, [[mx, my, nx, ny], [mx, my, -nx, -ny]], 6);
    }
    // z, on top, as a handle to drag.
    plot.dot(a, b, 6, POINT);
    const [zx, zy] = plot.px(a, b);
    const ux = r > 0 ? a / r : 0, uy = r > 0 ? b / r : 1;
    plot.label({ text: `z = ${complexTex(a, b)}`, tex: `z = ${complexTex(a, b)}` }, a, b, POINT,
      [[zx, zy, ux, -uy], [zx, zy, 0, -1], [zx, zy, 0, 1], [zx, zy, 1, 0], [zx, zy, -1, 0]], 8);
    s.finish();
  };
};
