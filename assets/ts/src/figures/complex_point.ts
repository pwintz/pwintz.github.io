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
//   drag:  false to keep z fixed, for an example of one given number (default true: the reader drags z).
//   argument: pi to give θ on the arc as a multiple of π (such as θ = 3π/4, written with \frac, or θ ≈ 0.14π with the
//          decimal cut off after 2 places) instead of in degrees.
//   parts: false to leave out the real and imaginary parts a and b (default true). With the parts, the label of z gives
//          the numbers a and b in their colors.
//   polar: false to leave out the modulus and the argument: the arrow from 0 to z, its |z| label, the arc for θ, and the
//          box that calculates |z| (default true), so that only z and its parts are drawn.
//   calc:  false to leave out the box that calculates |z| (default true).
//   negative: true to draw two arcs for the argument: the positive angle (counterclockwise, from 0 to 2π) and the negative
//          angle (clockwise, from −2π to 0, so a full turn for a number on the positive real axis) that differs from it by a full turn, each labeled with its value (default
//          false: one arc, for the angle from −π to π).
//   arrows: true, with polar: false, to draw arrows from 0 to z (and to the conjugate) in their colors (default false).
//   conjugate: true to draw the complex conjugate a − b i too (the reflection of z across the real axis), and to work it
//          out in the box (default false). With the parts, −b is drawn as a dashed segment from the real axis to the
//          conjugate, in the color of b, and the conjugate's label colors a and b; without them, a dotted segment joins z
//          to the conjugate.

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, showCalc, snapDecimals, steadyNumTex, texColor, showReadout } from "./widget";

// a and b each in their own color (in the drawing and in the calculation), like |z| and θ, in the order of the color
// guide (/style-guide/color/): a is blue, |z| is vermillion, and θ is bluish green, with its labels in the same color.
// b is dark red, which readers with red–green color blindness can't tell from green, but θ is an arc and b a dashed
// segment, each with its own label, so they aren't confused. The conjugate is bluish green, like θ, which is never drawn with it on a page.
const MODULUS = PLOT_COLORS[1], ARGUMENT = PLOT_COLORS[2], A_COLOR = PLOT_COLORS[0], B_COLOR = "#a51d2d", POINT = "#2f3542";
const ARGUMENT_TEXT = ARGUMENT;
const CONJUGATE = PLOT_COLORS[2];

/**
 * The line of TeX for the conjugate of a + b i: "\conj{z} = a - b i = 3 - 4 i". With `colors`, \conj{z} is in the
 * color `conj`, and a and b (letters and numbers) in theirs.
 */
export function conjugateTex(a: number, b: number, colors: { a?: string; b?: string; conj?: string } = {}): string {
  const paint = (color: string | undefined, t: string) => (color ? texColor(color, t) : t);
  return `${paint(colors.conj, "\\conj{z}")} = ${paint(colors.a, "a")} - ${paint(colors.b, "b")} i = ${complexTex(a, -b, colors)}`;
}

/** A number as TeX, with a minus sign, and with at most 2 decimals (none for a whole number). */
export const numTex = (v: number): string => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

/**
 * TeX for a + b i, such as "3 + 4 i", "3 - 4 i", "-2 i", or "0". With `colors`, the number a is in the color `a`, and
 * the number b in the color `b`: its size after a "+" or "-" (or all of b when it comes first), or the i when it is ±1.
 */
export function complexTex(a: number, b: number, colors: { a?: string; b?: string } = {}): string {
  const A = (t: string) => (colors.a ? texColor(colors.a, t) : t), B = (t: string) => (colors.b ? texColor(colors.b, t) : t);
  const im = (v: number) => (v === 1 ? B("i") : v === -1 ? `-${B("i")}` : `${B(numTex(v))} i`);
  if (b === 0) return A(numTex(a));
  if (a === 0) return b === -1 ? B("-i") : im(b);
  return `${A(numTex(a))} ${b < 0 ? "-" : "+"} ${im(Math.abs(b))}`;
}

/**
 * The calculation of |z| for z = a + b i: |z| = √(a² + b²) = √(9 + 16) = 5, with "≈" and 2 decimals when the root
 * isn't whole. Negative parts are squared in parentheses, such as (-2)². With `room`, the numbers in the middle keep
 * steady widths while the reader drags.
 */
export function modulusTex(a: number, b: number, colors: { a?: string; b?: string; modulus?: string } = {}, room?: { decimals: number; max: number }): string {
  const paint = (color: string | undefined, t: string) => (color ? texColor(color, t) : t);
  const A = (t: string) => paint(colors.a, t), B = (t: string) => paint(colors.b, t), M = (t: string) => paint(colors.modulus, t);
  // With `room`, a and b (up to `max` in size) and the sum of squares keep steady widths (see `steadyNumTex`).
  const part = (v: number) => (room ? steadyNumTex(v, room.decimals, room.max) : numTex(v));
  const sq = (v: number) => (v < 0 ? `(${part(v)})^2` : `${part(v)}^2`);
  const sum = a * a + b * b, root = Math.sqrt(sum);
  const sumTex = room ? steadyNumTex(sum, 2 * room.decimals, 2 * room.max * room.max) : numTex(sum);
  const whole = Math.abs(root - Math.round(root)) < 1e-9;
  return `${M("\\lvert z \\rvert")} = \\sqrt{${A("a^2")} + ${B("b^2")}} = \\sqrt{${A(sq(a))} + ${B(sq(b))}} = \\sqrt{${sumTex}} ${whole ? "=" : "\\approx"} ${M(whole ? numTex(Math.round(root)) : root.toFixed(2))}`;
}

/** The argument θ of a + b i in degrees, from −180° to 180°: "\theta = 90^{\circ}", or "≈" with 1 decimal. Null for 0. */
export function argumentTex(a: number, b: number): string | null {
  return a === 0 && b === 0 ? null : thetaTex(Math.atan2(b, a), false);
}

/**
 * The positive and the negative arguments of a + b i (in radians): θ in (0, 2π) and θ − 2π in (−2π, 0), so that one
 * turns counterclockwise and the other clockwise from the positive real axis to the number. On the positive real axis, the two are 0 (no turn) and −2π
 * (a full turn clockwise). Null for 0, which has no argument.
 */
export function argumentPair(a: number, b: number): [number, number] | null {
  if (a === 0 && b === 0) return null;
  const theta = Math.atan2(b, a), pos = theta >= 0 ? theta : theta + 2 * Math.PI;
  return [pos, pos - 2 * Math.PI];
}

/** The TeX for θ = (an angle in radians), as a multiple of π with `pi`, or else in degrees with 1 decimal when not whole. */
export function thetaTex(theta: number, pi: boolean): string {
  if (pi) {
    const m = piMultipleTex(theta);
    return `\\theta ${m.exact ? "=" : "\\approx"} ${m.tex}`;
  }
  const deg = (theta * 180) / Math.PI, whole = Math.abs(deg - Math.round(deg)) < 1e-9;
  return `\\theta ${whole ? "=" : "\\approx"} ${whole ? numTex(Math.round(deg)) : deg.toFixed(1)}^{\\circ}`;
}

/**
 * θ (radians) as a multiple of π in TeX: a fraction with the denominator 1, 2, 3, 4, or 6 before π when θ is one, such as
 * "\frac{3}{4} \pi", "-\pi", or "0", and otherwise the multiple with its decimal cut off after 2 places, such as
 * "0.14 \pi". `exact` says which.
 */
export function piMultipleTex(theta: number): { tex: string; exact: boolean } {
  const m = theta / Math.PI;
  for (const d of [1, 2, 3, 4, 6]) {
    const n = Math.round(m * d);
    if (Math.abs(m * d - n) > 1e-9) continue;
    if (n === 0) return { tex: "0", exact: true };
    const sign = n < 0 ? "-" : "", k = Math.abs(n);
    if (d === 1) return { tex: `${sign}${k === 1 ? "" : k} \\pi`.replace(/^(-?) \\pi/, "$1\\pi"), exact: true };
    return { tex: `${sign}\\frac{${k}}{${d}} \\pi`, exact: true };
  }
  const cut = Math.trunc(m * 100) / 100;
  return { tex: `${cut.toFixed(2)} \\pi`, exact: false };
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
  if (p.drag !== false) enableDrag(env.canvas, {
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
    const conjugate = p.conjugate === true;
    const parts = p.parts !== false;
    const polar = p.polar !== false;
    const room = { decimals: snapDecimals(snap), max: Math.floor(Math.max(...xr.map(Math.abs), ...yr.map(Math.abs))) };
    const lines = [...(polar ? [modulusTex(a, b, { a: A_COLOR, b: B_COLOR, modulus: MODULUS }, room)] : []), ...(conjugate ? [conjugateTex(a, b, { a: A_COLOR, b: B_COLOR, conj: CONJUGATE })] : [])];
    showCalc(env, p.calc === false ? [] : lines, "top-left");
    showReadout(env, "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const [ex, ey] = equalRanges(xr, yr, rect.w, rect.h);
    plot = new Plot2D(s, rect, ex, ey);
    plot.axes({ xStep: 1, yStep: 1, clearOf: z[0] !== 0 ? [z[0] / 2] : [], names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    const ctx = s.ctx;
    const unit = plot.px(1, 0)[0] - plot.px(0, 0)[0];
    const r = Math.hypot(a, b), theta = Math.atan2(b, a);

    // The real part along the real axis, and the imaginary part up (or down) to z.
    if (parts && a !== 0) plot.segment([0, 0], [a, 0], A_COLOR, 1.75, [5, 4]);
    if (parts && b !== 0) plot.segment([a, 0], [a, b], B_COLOR, 1.75, [5, 4]);
    // The argument: an arc from the positive real axis to the arrow, with an arrowhead at its end, and a label with its
    // value outside its middle.
    const arc = (angle: number, ar: number, tex: string) => {
      const [cx, cy] = plot.px(0, 0);
      if (angle === 0) {
        // No turn, so no arc: only the label, above (or below) the arrow.
        const [lx, ly] = plot.px(ar, 0);
        s.labelAway({ text: "θ", tex }, [[lx, ly, 0, -1], [lx, ly, 0, 1]], ARGUMENT_TEXT, `${s.px(16)}px serif`, 6);
        return;
      }
      ctx.beginPath();
      ctx.arc(cx, cy, ar * unit, 0, -angle, angle > 0);
      ctx.strokeStyle = ARGUMENT;
      ctx.lineWidth = 2;
      ctx.stroke();
      // The arrowhead, along the arc's direction at its end.
      const hx = cx + ar * unit * Math.cos(angle), hy = cy - ar * unit * Math.sin(angle);
      const dir = Math.sign(angle), tx = -Math.sin(angle) * dir, ty = -Math.cos(angle) * dir;
      const h = s.px(9);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx - tx * h - ty * h * 0.45, hy - ty * h + tx * h * 0.45);
      ctx.lineTo(hx - tx * h + ty * h * 0.45, hy - ty * h - tx * h * 0.45);
      ctx.closePath();
      ctx.fillStyle = ARGUMENT;
      ctx.fill();
      // (The middle of a full turn is on the real axis, among the tick labels: that label goes between the axes, at the
      // bottom left, instead.)
      const mid = Math.abs(Math.abs(angle) - 2 * Math.PI) < 1e-9 ? (-3 * Math.PI) / 4 : angle / 2, lr = ar + 0.3;
      const [lx, ly] = plot.px(lr * Math.cos(mid), lr * Math.sin(mid));
      s.labelAway({ text: "θ", tex }, [[lx, ly, Math.cos(mid), -Math.sin(mid)], [lx, ly, 0, 0]], ARGUMENT_TEXT, `${s.px(16)}px serif`, 2);
    };
    const usePi = p.argument === "pi";
    if (!polar) {
      // No argument.
    } else if (p.negative === true) {
      // Both turns: counterclockwise on the outside, and clockwise on the inside. (They cover the two sides of the
      // arrow, so their labels don't meet.)
      const pair = argumentPair(a, b);
      if (pair) {
        const ar = Math.min(0.9, 0.6 * r);
        arc(pair[0], ar, thetaTex(pair[0], usePi));
        arc(pair[1], 0.6 * ar, thetaTex(pair[1], usePi));
      }
    } else if (r > 0) {
      arc(theta, Math.min(0.9, 0.6 * r), thetaTex(theta, usePi));
    }
    // An arrow from 0 to (x, y), stopping just short of the dot there.
    const arrow = (x: number, y: number, color: string, width: number) => {
      const [x0, y0] = plot.px(0, 0), [x1, y1] = plot.px(x, y);
      const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
      const h = Math.min(s.px(12), len * 0.4), ex1 = x1 - ux * 4, ey1 = y1 - uy * 4;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(ex1 - ux * h * 0.8, ey1 - uy * h * 0.8);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ex1, ey1);
      ctx.lineTo(ex1 - ux * h - uy * h * 0.45, ey1 - uy * h + ux * h * 0.45);
      ctx.lineTo(ex1 - ux * h + uy * h * 0.45, ey1 - uy * h - ux * h * 0.45);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      s.avoidSegment(x0, y0, x1, y1);
    };
    // The modulus: the arrow from 0 to z. (Without it, `arrows` draws plain arrows to z and to the conjugate.)
    if (polar && r > 0) arrow(a, b, MODULUS, 2.75);
    else if (p.arrows === true && r > 0) {
      arrow(a, b, POINT, 2);
      if (conjugate && b !== 0) arrow(a, -b, CONJUGATE, 2);
    }
    // Labels: the parts, on the side away from the arrow, then the modulus, beside the middle of the arrow, on the
    // side away from the parts.
    const mod = Math.sqrt(a * a + b * b);
    const modText = Math.abs(mod - Math.round(mod)) < 1e-9 ? numTex(mod) : `${mod.toFixed(2)}`;
    if (parts && a !== 0) {
      const [mx, my] = plot.px(a / 2, 0), down = b >= 0 ? 1 : -1;
      plot.label({ text: `a = ${numTex(a)}`, tex: `a = ${numTex(a)}` }, a / 2, 0, A_COLOR, [[mx, my, 0, down], [mx, my, 0, -down]], 6);
    }
    if (parts && b !== 0) {
      const [mx, my] = plot.px(a, b / 2), out = a >= 0 ? 1 : -1;
      plot.label({ text: `b = ${numTex(b)}`, tex: `b = ${numTex(b)}` }, a, b / 2, B_COLOR, [[mx, my, out, 0], [mx, my, -out, 0]], 6);
    }
    if (polar && r > 0) {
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
    // The conjugate: z reflected across the real axis.
    const zColors = parts ? { a: A_COLOR, b: B_COLOR } : {};
    if (conjugate && b !== 0) {
      if (parts) {
        // −b, from the real axis down (or up) to the conjugate, in the color of b, in place of the dotted segment from z.
        plot.segment([a, 0], [a, -b], B_COLOR, 1.75, [5, 4]);
        const [mx, my] = plot.px(a, -b / 2), out = a >= 0 ? 1 : -1;
        plot.label({ text: `−b = ${numTex(-b)}`, tex: `-b = ${numTex(-b)}` }, a, -b / 2, B_COLOR, [[mx, my, out, 0], [mx, my, -out, 0]], 6);
      } else {
        plot.segment([a, b], [a, -b], CONJUGATE, 1.5, [2, 4]);
      }
      plot.dot(a, -b, 6, CONJUGATE);
      const [cx, cy] = plot.px(a, -b);
      const ux = r > 0 ? a / r : 0, uy = r > 0 ? -b / r : -1;
      plot.label({ text: `z̄ = ${complexTex(a, -b)}`, tex: `${texColor(CONJUGATE, "\\conj{z}")} = ${complexTex(a, -b, zColors)}` }, a, -b, POINT,
        [[cx, cy, ux, -uy], [cx, cy, 0, 1], [cx, cy, 1, 0], [cx, cy, -1, 0]], 8);
    }
    // z, on top, as a handle to drag.
    plot.dot(a, b, 6, POINT);
    const [zx, zy] = plot.px(a, b);
    const ux = r > 0 ? a / r : 0, uy = r > 0 ? b / r : 1;
    // On the real axis, the label goes above it, not along it.
    const [lx, ly] = b === 0 && r > 0 ? [ux * Math.SQRT1_2, -Math.SQRT1_2] : [ux, -uy];
    // With the conjugate on the real axis, z is its own conjugate, so the one label names both.
    const same = conjugate && b === 0;
    plot.label({ text: `z = ${same ? "z̄ = " : ""}${complexTex(a, b)}`, tex: `z = ${same ? `${texColor(CONJUGATE, "\\conj{z}")} = ` : ""}${complexTex(a, b, zColors)}` }, a, b, POINT,
      [[zx, zy, lx, ly], [zx, zy, 0, -1], [zx, zy, 0, 1], [zx, zy, 1, 0], [zx, zy, -1, 0]], 8);
    s.finish();
  };
};
