// ╭───────────────────────────────────────────────────────────────╮
// │   The limit of a sequence: a band of width ε, and an N          │
// ╰───────────────────────────────────────────────────────────────╯
// The terms a₁, a₂, … of a sequence as dots, the limit L as a dashed line, and the band of the numbers within ε of L.
// The reader sets ε with a slider beside the canvas (and the sequence with a menu), and the figure finds the smallest
// N such that every term from a_N on is in the band, |a_n − L| < ε. The terms from a_N on are in color, and the
// earlier ones outside the band in gray; a box gives N and checks the term a_N.
//
// Params:
//   sequence:  one_over_n (default, 1/n → 0), alternating ((−1)ⁿ/n → 0), ratio (n/(n + 1) → 1), or
//              geometric ((2/3)ⁿ → 0). A menu beside the canvas changes it.
//   epsilon:   ε at the start (default 0.2; the slider goes from 0.02 to 0.5).
//   terms:     how many terms to draw (default 30).

import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addSelect, addSlider, fixed, mathLabel, showCalc, texColor, texHTML, showReadout } from "./widget";

export interface Sequence { tex: string; text: string; limit: number; term: (n: number) => number }
export const SEQUENCES: Record<string, Sequence> = {
  one_over_n: { tex: "\\frac{1}{n}", text: "1/n", limit: 0, term: n => 1 / n },
  alternating: { tex: "\\frac{(-1)^n}{n}", text: "(−1)ⁿ/n", limit: 0, term: n => (-1) ** n / n },
  ratio: { tex: "\\frac{n}{n + 1}", text: "n/(n + 1)", limit: 1, term: n => n / (n + 1) },
  geometric: { tex: "\\left(\\frac{2}{3}\\right)^n", text: "(2/3)ⁿ", limit: 0, term: n => (2 / 3) ** n },
};

const IN = OKABE_ITO.blue, OUT = "#9aa0a6", BAND = "rgba(0, 158, 115, 0.13)", BAND_EDGE = OKABE_ITO.bluishGreen, LIMIT = OKABE_ITO.vermillion;

/**
 * The smallest N such that |a_n − L| < ε for every n ≥ N. (For these sequences, |a_n − L| shrinks as n grows, so
 * N is one more than the last term outside the band.)
 */
export function findN(seq: Sequence, epsilon: number): number {
  // Round-off counts against a term: 1 − 9/10 is 0.09999999999999998 in floating point, but |a₉ − 1| = 0.1 exactly.
  let n = 1;
  while (n < 1e6 && Math.abs(seq.term(n) - seq.limit) >= epsilon - 1e-12) n++;
  return n;
}

/** The smallest ε on the slider. */
const EPSILON_MIN = 0.02;

export const sequenceLimit: Widget = env => {
  const p = env.params;
  let key = String(p.sequence ?? "one_over_n") in SEQUENCES ? String(p.sequence ?? "one_over_n") : "one_over_n";
  let epsilon = Number(p.epsilon ?? 0.2);
  const count = Number(p.terms ?? 30);
  // Square, unless the page sets the shape: the box of calculations takes the top of the canvas, beside the controls.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  addSelect(env, mathLabel("a_n ="), Object.entries(SEQUENCES).map(([k, s]) => [k, s.text] as [string, string]), key, v => { key = v; });
  const input = addSlider(env, "", { min: EPSILON_MIN, max: 0.5, step: 0.01, value: epsilon }, v => { epsilon = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `\\varepsilon = ${fixed(epsilon, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();

  return () => {
    const s = env.scene;
    const seq = SEQUENCES[key];
    const N = findN(seq, epsilon);
    const aN = seq.term(N);
    showCalc(env, [
      `a_n = ${seq.tex} \\to L = ${seq.limit}`,
      texColor(IN, `\\abs{a_n - L} < ${fixed(epsilon, 2)} \\text{ for all } n \\geq N = ${N}`),
      // The subscript N keeps the room of the largest N (at the smallest ε), left-aligned beside the a, so that the rest
      // of the line holds still as ε changes.
      `\\abs{a_{\\rlap{${N}}\\phantom{${Math.max(N, findN(seq, EPSILON_MIN))}}} - L} = ${fixed(Math.abs(aN - seq.limit), 3)} < ${fixed(epsilon, 2)}`,
    ], "top-right");
    const tex = (t: string) => texHTML(env, t);
    showReadout(env, N > count ? `The terms from ${tex(`a_{${N}}`)} on are in the band, beyond the terms drawn.` : "");

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc);
    const values = Array.from({ length: count }, (_, i) => seq.term(i + 1));
    const lo = Math.min(seq.limit - 0.55, ...values), hi = Math.max(seq.limit + 0.55, ...values);
    const plot = new Plot2D(s, rect, [-0.5, count + 1], [lo - 0.05, hi + 0.08]);
    plot.axes({ xStep: count > 20 ? 5 : 2, names: [{ text: "n", tex: "n" }, { text: "a_n", tex: "a_n" }] });
    const L = seq.limit;
    plot.polygon([[0, L - epsilon], [count + 1, L - epsilon], [count + 1, L + epsilon], [0, L + epsilon]], BAND);
    plot.segment([0, L + epsilon], [count + 1, L + epsilon], BAND_EDGE, 1.25);
    plot.segment([0, L - epsilon], [count + 1, L - epsilon], BAND_EDGE, 1.25);
    plot.segment([0, L], [count + 1, L], LIMIT, 1.5, [6, 4]);
    // N, as a line from the axis up to a_N.
    if (N <= count) plot.segment([N, Math.min(0, lo)], [N, hi], "rgba(0, 114, 178, 0.5)", 1.25, [3, 3]);
    values.forEach((v, i) => plot.dot(i + 1, v, 4, i + 1 >= N ? IN : OUT));
    const [ex, ey] = plot.px(count + 1, L + epsilon);
    s.labelAway({ text: "L + ε", tex: "L + \\varepsilon" }, [[ex, ey, -1, -0.6]], BAND_EDGE, `${s.px(14)}px serif`, 3);
    const [fx, fy] = plot.px(count + 1, L - epsilon);
    s.labelAway({ text: "L − ε", tex: "L - \\varepsilon" }, [[fx, fy, -1, 0.6]], BAND_EDGE, `${s.px(14)}px serif`, 3);
    if (N <= count) {
      const [nx, ny] = plot.px(N, hi);
      s.labelAway({ text: "N", tex: "N" }, [[nx, ny, 1, 0.3]], IN, `${s.px(15)}px serif`, 3);
    }
    s.finish();
  };
};
