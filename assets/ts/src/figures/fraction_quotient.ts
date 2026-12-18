// ╭───────────────────────────────────────────────────────────────╮
// │   Fraction vs. quotient: two fractions, one quotient            │
// ╰───────────────────────────────────────────────────────────────╯
// Two number lines, one above the other, from 0 to the first whole number at or past the quotient. On the top line,
// each unit is cut into b equal parts, and the first a parts are shaded: the fraction a/b, which the reader sets with
// sliders for the numerator a and the denominator b. The bottom line shows another fraction with the same value: a/b in
// lowest terms, if that is a different fraction, and otherwise 2a/2b. The two shaded bars end at the same point, joined
// by a dashed line: the quotient a ÷ b, which is one number. The box works out the quotient of each fraction (as a
// decimal, with a bar over repeating digits), and the division of a by b with a remainder.
//
// Params (all optional):
//   a, b:    the fraction at the start (default 6 and 4).
//   max_a:   the largest numerator on the slider (default 12).
//   max_b:   the largest denominator on the slider (default 10).

import { OKABE_ITO } from "../common/scene3d";
import { decimalTex, longDivision } from "./decimal_expansion";
import { PLOT_COLORS } from "./function_plot";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, addSlider, mathLabel, showCalc, showReadout, texColor, texHTML } from "./widget";

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** A different fraction with the same value as a/b: a/b in lowest terms if that differs from a/b, or else 2a/2b. */
export function otherFraction(a: number, b: number): [number, number] {
  const g = gcd(a, b);
  if (a === 0) return b === 1 ? [0, 2] : [0, 1];
  return g > 1 ? [a / g, b / g] : [2 * a, 2 * b];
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
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "16 / 9";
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
    const [a2, b2] = otherFraction(a, b);
    const value = a / b, q = quotientTex(a, b);
    const { q: whole, r } = divideWithRemainder(a, b);
    const frac = (x: number, y: number, color: string) => texColor(color, `\\frac{${x}}{${y}}`);
    showCalc(env, [
      `${frac(a, b, TOP)} = ${a} \\div ${b} = ${texColor(QUOTIENT, q)}`,
      `${frac(a2, b2, BOTTOM)} = ${a2} \\div ${b2} = ${texColor(QUOTIENT, q)}`,
      `\\text{with a remainder: } ${a} = ${whole} \\cdot ${b} + ${r}`,
    ], "top-left");
    showReadout(env, `${T(`\\frac{${a}}{${b}}`)} and ${T(`\\frac{${a2}}{${b2}}`)} are different fractions with the same quotient, ${T(q)}.`, "bottom-left", { accent: MATCH });

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const end = Math.max(1, Math.ceil(value - 1e-9));
    const rect = canvasRect(s, 4, env.calc);
    // Room on the left for the fractions' names.
    const pl = new Plot2D(s, rect, [-0.16 * end - 0.5, end + 0.15 * end + 0.2], [0, 3]);
    const fontPx = s.px(12);
    const row = (y: number, num: number, den: number, color: string) => {
      const h = 0.22;
      // The parts, each of length 1/den, with the first `num` of them shaded.
      for (let k = 0; k < num; k++) {
        const x0 = k / den, x1 = (k + 1) / den, inset = Math.min(0.02, 0.15 / den);
        pl.polygon([[x0 + inset, y], [x1 - inset, y], [x1 - inset, y + h], [x0 + inset, y + h]], color + "55", color, 1.5);
      }
      pl.segment([0, y], [end, y], AXIS_COLOR, 1.5);
      for (let k = 0; k <= end * den; k++) {
        const x = k / den, major = k % den === 0;
        pl.segment([x, y - (major ? 0.12 : 0.06)], [x, y + (major ? 0.12 : 0.06)], AXIS_COLOR, major ? 1.5 : 1);
      }
      s.ctx.textBaseline = "top";
      for (let n = 0; n <= end; n++) {
        const [px, py] = pl.px(n, y - 0.12);
        s.haloText(String(n), px, py + 3, AXIS_COLOR, `${fontPx}px system-ui, sans-serif`);
      }
      s.ctx.textBaseline = "alphabetic";
      const [lx, ly] = pl.px(0, y + h / 2);
      s.labelAway({ text: `${num}/${den}`, tex: `\\frac{${num}}{${den}}` }, [[lx - s.px(12), ly, -1, 0]], color, `${s.px(18)}px serif`, 4);
    };
    row(2, a, b, TOP);
    row(0.85, a2, b2, BOTTOM);
    // The quotient: one point, where both bars end.
    pl.segment([value, 0.55], [value, 2.55], QUOTIENT, 1.5, [5, 4]);
    pl.dot(value, 2, 5, QUOTIENT);
    pl.dot(value, 0.85, 5, QUOTIENT);
    pl.label({ text: `quotient ${value}`, tex: `\\text{quotient } ${q}` }, value, 2.55, QUOTIENT, [[...pl.px(value, 2.55), 0, -1]], 4);
    s.finish();
  };
};
