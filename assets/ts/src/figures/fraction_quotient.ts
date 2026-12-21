// ╭───────────────────────────────────────────────────────────────╮
// │   Fraction vs. quotient: two fractions, one quotient            │
// ╰───────────────────────────────────────────────────────────────╯
// Two number lines, one above the other, from 0 to the first whole number at or past the quotient. On the top line,
// each unit is cut into b equal parts, and the first a parts are shaded: the fraction a/b, which the reader sets with
// sliders (above the drawing) for the numerator a and the denominator b. The bottom line, labeled "reduced", shows the
// reduced fraction: a/b in lowest terms (the same fraction when a/b is already in lowest terms). The two shaded bars end
// at the same point, joined by a dashed line: the quotient a ÷ b, which is one number. The box at the top works out the
// reduction and the quotient of each fraction (as a decimal, with a bar over repeating digits), and the division of a by
// b with a remainder; the conclusion goes in a box below the drawing.
//
// Params (all optional):
//   a, b:    the fraction at the start (default 6 and 4).
//   max_a:   the largest numerator on the slider (default 12).
//   max_b:   the largest denominator on the slider (default 10).

import { OKABE_ITO } from "../common/scene3d";
import { decimalTex, longDivision } from "./decimal_expansion";
import { PLOT_COLORS } from "./function_plot";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, addSlider, controlsAbove, mathLabel, showCalc, showReadout, texColor, texHTML } from "./widget";

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** The reduced fraction: a/b in lowest terms (0/1 for a = 0). */
export function reducedFraction(a: number, b: number): [number, number] {
  if (a === 0) return [0, 1];
  const g = gcd(a, b);
  return [a / g, b / g];
}

/** The quotient and the remainder of the division of a ≥ 0 by b > 0: a = q b + r with 0 ≤ r < b. */
export const divideWithRemainder = (a: number, b: number): { q: number; r: number } => ({ q: Math.floor(a / b), r: a % b });

/** The quotient a ÷ b as a decimal in TeX, with a bar over the digits that repeat, such as "1.5" or "0.\overline{3}". */
export const quotientTex = (a: number, b: number) => decimalTex(longDivision(BigInt(a), BigInt(b)), 12);

const TOP = PLOT_COLORS[0], BOTTOM = PLOT_COLORS[1], QUOTIENT = "#2f3542", MATCH = OKABE_ITO.bluishGreen;

export const fractionQuotient: Widget = env => {
  const p = env.params;
  const maxA = Number(p.max_a ?? 12), maxB = Number(p.max_b ?? 10);
  const o = { a: Math.min(maxA, Math.max(0, Math.round(Number(p.a ?? 6)))), b: Math.min(maxB, Math.max(1, Math.round(Number(p.b ?? 4)))) };
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  controlsAbove(env);
  const aInput = addSlider(env, "", { min: 0, max: maxA, step: 1, value: o.a }, v => { o.a = v; labels(); });
  const bInput = addSlider(env, "", { min: 1, max: maxB, step: 1, value: o.b }, v => { o.b = v; labels(); });
  const shown = new Map<HTMLElement, string>();
  const set = (el: HTMLElement, html: string) => {
    if (shown.get(el) === html) return;
    shown.set(el, html);
    el.innerHTML = html;
  };
  const labels = () => {
    set(aInput.previousElementSibling as HTMLElement, `Numerator ${mathLabel(`a = ${o.a}`)}`);
    set(bInput.previousElementSibling as HTMLElement, `Denominator ${mathLabel(`b = ${o.b}`)}`);
  };
  labels();
  const T = (tex: string) => texHTML(env, tex);

  return () => {
    const s = env.scene;
    const { a, b } = o;
    const [a2, b2] = reducedFraction(a, b);
    const same = a2 === a && b2 === b, g = a === 0 ? b : gcd(a, b);
    const value = a / b, q = quotientTex(a, b);
    const { q: whole, r } = divideWithRemainder(a, b);
    const frac = (x: number, y: number, color: string) => texColor(color, `\\frac{${x}}{${y}}`);
    showCalc(env, [
      `${frac(a, b, TOP)} = ${a} \\div ${b} = ${texColor(QUOTIENT, q)}`,
      same
        ? `\\text{reduced: } ${frac(a2, b2, BOTTOM)} \\text{ (already in lowest terms)}`
        : `\\text{reduced: } ${frac(a, b, TOP)} = \\frac{${a} \\div ${g}}{${b} \\div ${g}} = ${frac(a2, b2, BOTTOM)}`,
      `${frac(a2, b2, BOTTOM)} = ${a2} \\div ${b2} = ${texColor(QUOTIENT, q)}`,
      `\\text{division with remainder: } ${a} = ${whole} \\cdot ${b} + ${r}`,
    ], "top-left");
    showReadout(env, same
      ? `${T(`\\frac{${a}}{${b}}`)} is already reduced. Its quotient is ${T(`${q}.`)}`
      : `${T(`\\frac{${a}}{${b}}`)} and its reduced fraction ${T(`\\frac{${a2}}{${b2}}`)} are different fractions with the same quotient, ${T(`${q}.`)}`,
      "bottom-left", { accent: MATCH, onCanvas: true });

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const end = Math.max(1, Math.ceil(value - 1e-9));
    const rect = canvasRect(s, 4, env.calc, env.readout);
    // Room on the left for the fractions (the reduced one with the word "reduced" above it).
    const right = end + 0.15 * end + 0.2, room = Math.min(0.4, s.px(90) / rect.w);
    const Y_TOP = 2.15, Y_BOTTOM = 0.85, Y_MAX = 3.2;
    const pl = new Plot2D(s, rect, [-right * room / (1 - room), right], [0.3, Y_MAX]);
    const fontPx = s.px(12);
    const row = (y: number, num: number, den: number, color: string, word?: string) => {
      const h = 0.22;
      // The parts, each of length 1/den, with the first `num` of them shaded.
      for (let k = 0; k < num; k++) {
        const x0 = k / den, x1 = (k + 1) / den, inset = Math.min(1.5 / (pl.px(1, 0)[0] - pl.px(0, 0)[0]), 0.15 / den);
        pl.polygon([[x0 + inset, y], [x1 - inset, y], [x1 - inset, y + h], [x0 + inset, y + h]], color + "55", color, 1.5);
      }
      pl.segment([0, y], [end, y], AXIS_COLOR, 1.5);
      for (let k = 0; k <= end * den; k++) {
        const x = k / den, major = k % den === 0;
        pl.segment([x, y - (major ? 0.12 : 0.06)], [x, y + (major ? 0.12 : 0.06)], AXIS_COLOR, major ? 1.5 : 1);
      }
      s.ctx.textBaseline = "top";
      const tickFont = `${fontPx}px system-ui, sans-serif`;
      s.ctx.font = s.font(tickFont);
      for (let n = 0; n <= end; n++) {
        const [px, py] = pl.px(n, y - 0.12);
        s.haloText(String(n), px, py + 3, AXIS_COLOR, tickFont);
        // Labels placed later (the width of a part) keep clear of the number.
        const hw = s.ctx.measureText(String(n)).width / 2 + 2;
        s.avoidSegment(px - hw, py + 3 + fontPx / 2, px + hw, py + 3 + fontPx / 2);
      }
      s.ctx.textBaseline = "alphabetic";
      const [lx, ly] = pl.px(0, y + h / 2);
      s.labelAway({ text: `${num}/${den}`, tex: `\\frac{${num}}{${den}}` }, [[lx - s.px(12), ly, -1, 0]], color, `${s.px(18)}px serif`, 4);
      // A word above the fraction, such as "reduced" (below it, it would run into the width of a part).
      if (word) s.labelAway(word, [[lx - s.px(12), ly - s.px(32), -1, 0]], color, `${s.px(16)}px system-ui, sans-serif`, 4);
      if (num === 0) return;
      // The width of each part, 1/den, below the first part, and the number of parts, ×num, above them: num × 1/den.
      const [wx, wy] = pl.px(1 / (2 * den), y);
      const below = s.px(12) * 0.9 + 6;
      s.labelAway({ text: `1/${den}`, tex: `\\frac{1}{${den}}` }, [[wx, wy + 3, 0, 1], [wx, wy + 3 + below, 0, 1]], color, `${s.px(15)}px serif`, 4);
      const [cx, cy] = pl.px(num / (2 * den), y + h);
      s.labelAway({ text: `×${num}`, tex: `\\times ${num}` }, [[cx, cy, 0, -1]], color, `${s.px(15)}px serif`, 4);
    };
    row(Y_TOP, a, b, TOP);
    row(Y_BOTTOM, a2, b2, BOTTOM, "reduced");
    // The quotient: one point, where both bars end.
    const yq = Y_MAX - 0.3;
    // A gap where the line would cross the numbers below the top line (at a whole-number quotient).
    const unit = pl.px(0, 0)[1] - pl.px(0, 1)[1], gap = Number.isInteger(value) ? (fontPx + 8) / unit : 0;
    pl.segment([value, Y_BOTTOM - 0.3], [value, Y_TOP - 0.12 - gap], QUOTIENT, 1.5, [5, 4]);
    pl.segment([value, Y_TOP - 0.12], [value, yq], QUOTIENT, 1.5, [5, 4]);
    pl.dot(value, Y_TOP, 5, QUOTIENT);
    pl.dot(value, Y_BOTTOM, 5, QUOTIENT);
    pl.label({ text: `quotient ${value}`, tex: `\\text{quotient } ${q}` }, value, yq, QUOTIENT, [[...pl.px(value, yq), 0, -1]], 4);
    s.finish();
  };
};
