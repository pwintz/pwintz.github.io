// ╭───────────────────────────────────────────────────────────────╮
// │   The value of a fraction: c = a/b is the number with cb = a   │
// ╰───────────────────────────────────────────────────────────────╯
// The reader sets the numerator a and the denominator b of the fraction a/b with sliders above the drawing. Two number
// lines, one above the other, from 0 to the first whole number at or past a: on the top line, a bar of length a, named
// a above it; on the bottom line, b bars of length c = a/b, end to end, each named c above it (the first with c's
// value, to two decimals), with a brace under all of them that counts them, ×b (in the denominator's color). The b bars
// end where the bar of length a ends (a dashed line joins the two ends), which shows that cb = a. A box above the
// drawing works out c = a ÷ b as a decimal (with a bar over repeating digits), and a box below it checks that c · b = a.
//
// Params (all optional):
//   a, b:    the fraction at the start (default 6 and 4).
//   max_a:   the largest numerator on the slider (default 12).
//   max_b:   the largest denominator on the slider (default 10).

import { quotientTex } from "./fraction_quotient";
import { PLOT_COLORS } from "./function_plot";
import { begin2D } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, addSlider, controlsAbove, mathLabel, showCalc, showReadout, texColor, texHTML } from "./widget";

const A_COLOR = PLOT_COLORS[0], C_COLOR = PLOT_COLORS[1], B_COLOR = PLOT_COLORS[2], INK = "#2f3542";

/** The right ends of the b bars of length a/b laid end to end from 0: a/b, 2a/b, …, a (the last one is exactly a). */
export function partEnds(a: number, b: number): number[] {
  return Array.from({ length: b }, (_, k) => (k + 1 === b ? a : ((k + 1) * a) / b));
}

/** "c = 1.5" if a/b has at most two decimals, or else "c ≈ 0.57" (a/b rounded to two decimals), in TeX. */
export function cValueTex(a: number, b: number): string {
  const rounded = Math.round((100 * a) / b) / 100;
  return `c ${(100 * a) % b === 0 ? "=" : "\\approx"} ${rounded}`;
}

/** A curly brace opening upward, from x0 to x1 (canvas pixels), its arms at `top` and its tip `depth` below them. */
function drawBrace(ctx: CanvasRenderingContext2D, x0: number, x1: number, top: number, depth: number, color: string): void {
  const xm = (x0 + x1) / 2, mid = top + depth / 2, r = Math.min(depth / 2, (x1 - x0) / 4);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.moveTo(x0, top);
  ctx.quadraticCurveTo(x0, mid, x0 + r, mid);
  ctx.lineTo(xm - r, mid);
  ctx.quadraticCurveTo(xm, mid, xm, top + depth);
  ctx.quadraticCurveTo(xm, mid, xm + r, mid);
  ctx.lineTo(x1 - r, mid);
  ctx.quadraticCurveTo(x1, mid, x1, top);
  ctx.stroke();
  ctx.restore();
}

export const fractionValue: Widget = env => {
  const p = env.params;
  const maxA = Number(p.max_a ?? 12), maxB = Number(p.max_b ?? 10);
  const o = { a: Math.min(maxA, Math.max(0, Math.round(Number(p.a ?? 6)))), b: Math.min(maxB, Math.max(1, Math.round(Number(p.b ?? 4)))) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "16 / 9";
  controlsAbove(env);
  const aInput = addSlider(env, "", { min: 0, max: maxA, step: 1, value: o.a, color: A_COLOR }, v => { o.a = v; labels(); env.redraw(); });
  const bInput = addSlider(env, "", { min: 1, max: maxB, step: 1, value: o.b, color: B_COLOR }, v => { o.b = v; labels(); env.redraw(); });
  const labels = () => {
    (aInput.previousElementSibling as HTMLElement).innerHTML = `Numerator ${mathLabel(texColor(A_COLOR, `a = ${o.a}`))}`;
    (bInput.previousElementSibling as HTMLElement).innerHTML = `Denominator ${mathLabel(texColor(B_COLOR, `b = ${o.b}`))}`;
  };
  labels();

  return () => {
    const { a, b } = o;
    const c = quotientTex(a, b);
    const A = texColor(A_COLOR, String(a)), B = texColor(B_COLOR, String(b));
    // The calculation of c above the drawing, and the check that c b = a below it.
    showCalc(env, [`\\displaystyle ${texColor(C_COLOR, "c")} = \\frac{${A}}{${B}} = ${A} \\div ${B} = ${texColor(C_COLOR, c)}`], "top-left");
    showReadout(env, texHTML(env, `${texColor(C_COLOR, "c")} \\, ${texColor(B_COLOR, "b")} = ${texColor(C_COLOR, c)} \\cdot ${B} = ${A} = ${texColor(A_COLOR, "a")}`), "bottom-left", { onCanvas: true, calc: true });

    const s = begin2D(env);
    const rect = canvasRect(s, 4, env.calc, env.readout);
    const end = Math.max(1, Math.ceil(a - 1e-9));
    const Y_A = 2.1, Y_C = 0.9, h = 0.22;
    const pl = new Plot2D(s, rect, [-0.04 * end - 0.06, end * 1.04 + 0.06], [0.2, 2.95]);
    const fontPx = s.px(12), tickFont = `${fontPx}px system-ui, sans-serif`;
    // The numbers go below the top line only: the bottom line's ticks line up with them.
    const line = (y: number, numbers: boolean) => {
      pl.segment([0, y], [end, y], AXIS_COLOR, 1.5);
      s.ctx.textBaseline = "top";
      s.ctx.font = s.font(tickFont);
      for (let n = 0; n <= end; n++) {
        pl.segment([n, y - 0.1], [n, y + 0.1], AXIS_COLOR, 1.5);
        if (!numbers) continue;
        const [px, py] = pl.px(n, y - 0.1);
        s.haloText(String(n), px, py + 3, AXIS_COLOR, tickFont);
        // The length label of the bars below keeps clear of the number.
        const hw = s.ctx.measureText(String(n)).width / 2 + 2;
        s.avoidSegment(px - hw, py + 3 + fontPx / 2, px + hw, py + 3 + fontPx / 2);
      }
      s.ctx.textBaseline = "alphabetic";
    };
    const unit = pl.px(1, 0)[0] - pl.px(0, 0)[0];
    const bar = (x0: number, x1: number, y: number, color: string, alpha: string) => {
      const inset = Math.min(1.5 / unit, (x1 - x0) / 8);
      pl.polygon([[x0 + inset, y], [x1 - inset, y], [x1 - inset, y + h], [x0 + inset, y + h]], color + alpha, color, 1.5);
    };
    // The name of a bar, above its middle.
    const name = (tex: string, x: number, y: number, color: string) => {
      const [nx, ny] = pl.px(x, y + h);
      s.labelAway({ text: tex, tex }, [[nx, ny, 0, -1], [nx + s.px(20), ny, 0.7, -0.7]], color, `${s.px(18)}px serif`, 4);
    };

    // a: one bar of length a.
    line(Y_A, true);
    if (a > 0) bar(0, a, Y_A, A_COLOR, "55");
    name("a", a / 2, Y_A, A_COLOR);
    // c: b bars of length c, end to end, in alternating shades so that each one shows.
    line(Y_C, false);
    let x0 = 0;
    partEnds(a, b).forEach((x1, k) => { if (a > 0) bar(x0, x1, Y_C, C_COLOR, k % 2 ? "33" : "66"); x0 = x1; });
    // c above each bar, and a brace under all of them that counts them: ×b.
    if (a === 0) name("c = 0", 0, Y_C, C_COLOR);
    else {
      // The first one with its value, rounded to at most two decimals.
      for (let k = 0; k < b; k++) name(k === 0 ? cValueTex(a, b) : "c", ((k + 0.5) * a) / b, Y_C, C_COLOR);
      const [bx0, by] = pl.px(0, Y_C - 0.1), [bx1] = pl.px(a, Y_C);
      const top = by + 4, depth = s.px(12);
      drawBrace(s.ctx, bx0, bx1, top, depth, B_COLOR);
      const xm = (bx0 + bx1) / 2;
      s.avoidSegment(bx0, top, bx1, top);
      s.labelAway({ text: `×${b}`, tex: `\\times ${b}` }, [[xm, top + depth, 0, 1]], B_COLOR, `${s.px(16)}px serif`, 4);
    }
    // Both end at a: a dashed line, with a gap where it would cross the numbers below the top line.
    const gap = Number.isInteger(a) ? (fontPx + 8) / (pl.px(0, 0)[1] - pl.px(0, 1)[1]) : 0;
    pl.segment([a, Y_C - 0.1], [a, Y_A - 0.1 - gap], INK, 1.5, [5, 4]);
    pl.segment([a, Y_A - 0.1], [a, Y_A + h + 0.15], INK, 1.5, [5, 4]);
    s.finish();
  };
};
