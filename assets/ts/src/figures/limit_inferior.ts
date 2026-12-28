// ╭───────────────────────────────────────────────────────────────╮
// │   The limit inferior (or superior) of a sequence: the infimum   │
// │   (or supremum) of each tail                                    │
// ╰───────────────────────────────────────────────────────────────╯
// The terms a₁, a₂, … of a sequence as dots. The reader chooses the sequence with buttons and n with a slider. The terms
// a_k with k ≥ n are in color, and the earlier ones in gray; a solid line from n on marks their infimum, inf_{k ≥ n} a_k,
// which rises (or stays) as n grows, and a dotted line marks its limit, the limit inferior. If the infimum is one of the
// terms, that term has the line's color. A box gives both values.
//
// Two widgets: limit-inferior, and limit-superior, which does the same with sup_{k ≥ n} a_k, which falls (or stays) as
// n grows, and the limit superior. An infinite value has no line.
//
// Params (all optional):
//   sequence:  the sequence at the start, a key of SEQUENCES (default oscillating). The buttons change it.
//   n:         n at the start (default 4).
//   terms:     how many terms to draw (default 40). The slider stops at three quarters of them, so that terms after a_n show.

import { OKABE_ITO } from "../common/scene3d";
import { addMathSlider, begin2D } from "./kit";
import { termValueTex } from "./function_plot";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, controlsAbove, mathLabel, showCalc, texColor } from "./widget";

/** The limit inferior is the limit of infima, and the limit superior the limit of suprema. */
export type Side = "inf" | "sup";

/** The infimum (or supremum) of the terms from a_n on, for each n, and its limit. */
export interface Tail {
  /** inf_{k ≥ n} a_k (or the supremum), over all k ≥ n, not only the terms drawn. */
  value: (n: number) => number;
  /** The first k ≥ n such that a_k is that infimum, or null if no term is. */
  attainedAt: (n: number) => number | null;
  limit: number;
}

export interface TailSequence {
  /** The formula of a_n (TeX), on its button. */
  tex: string;
  term: (n: number) => number;
  /** The range of the a_n axis. */
  y: [number, number];
  /** Without one of these, the sequence is not in that figure. */
  inf?: Tail;
  sup?: Tail;
}

const nextOdd = (n: number) => (n % 2 === 1 ? n : n + 1), nextEven = (n: number) => (n % 2 === 0 ? n : n + 1), itself = (n: number) => n;
const sign = (n: number) => (n % 2 === 0 ? 1 : -1);

/** The infimum (or supremum) over k ≥ n is the term with index at(n). */
const attained = (term: (n: number) => number, at: (n: number) => number, limit: number): Tail => ({ value: n => term(at(n)), attainedAt: at, limit });
/** The infimum (or supremum) over k ≥ n is the same value for every n, and no term equals it. */
const notAttained = (value: number): Tail => ({ value: () => value, attainedAt: () => null, limit: value });

const oscillating = (n: number) => sign(n) * (1 + 1 / n), alternating = (n: number) => -sign(n), shrinking = (n: number) => sign(n) / n;
const reciprocal = (n: number) => 1 / n, negativeReciprocal = (n: number) => -1 / n;

export const SEQUENCES: Record<string, TailSequence> = {
  oscillating: { tex: "(-1)^n \\left(1 + \\frac{1}{n}\\right)", term: oscillating, y: [-2.4, 2], inf: attained(oscillating, nextOdd, -1), sup: attained(oscillating, nextEven, 1) },
  alternating: { tex: "(-1)^{n + 1}", term: alternating, y: [-1.7, 1.7], inf: attained(alternating, nextEven, -1), sup: attained(alternating, nextOdd, 1) },
  shrinking: { tex: "\\frac{(-1)^n}{n}", term: shrinking, y: [-1.2, 0.95], inf: attained(shrinking, nextOdd, 0), sup: attained(shrinking, nextEven, 0) },
  reciprocals: { tex: "\\frac{1}{n}", term: reciprocal, y: [-0.45, 1.2], inf: notAttained(0), sup: attained(reciprocal, itself, 0) },
  negative_reciprocals: { tex: "-\\frac{1}{n}", term: negativeReciprocal, y: [-1.2, 0.45], sup: notAttained(0) },
  integers: { tex: "n", term: itself, y: [-5, 44], inf: attained(itself, itself, Infinity), sup: notAttained(Infinity) },
};

const TERM = OKABE_ITO.blue, EARLIER = "#9aa0a6", TAIL = OKABE_ITO.vermillion, LIMIT = OKABE_ITO.bluishGreen;

/** The two lines of the box: the infimum (or supremum) of the terms from a_n on (as the term that it is, if any), and its limit. */
export function calcLines(side: Side, tail: Tail, n: number, color: (t: string) => string = t => t, lim: (t: string) => string = t => t): string[] {
  const at = tail.attainedAt(n), v = tail.value(n);
  // Only the value is in color, not the = or ≈ before it.
  const [, relation, value] = v === Infinity ? ["", "=", "\\infty"] : /^(=|\\approx) (.*)$/.exec(termValueTex(v, 3))!;
  return [
    `\\displaystyle ${color(`\\${side}_{k \\geq ${n}} a_k`)} ${at === null ? "" : `= a_{${at}} `}${relation} ${color(value)}`,
    `\\displaystyle ${lim(`\\lim${side}_{n \\to \\infty} a_n`)} = ${lim(tail.limit === Infinity ? "\\infty" : String(tail.limit))}`,
  ];
}

const tailFigure = (side: Side): Widget => env => {
  const p = env.params;
  const sequences = Object.entries(SEQUENCES).filter(([, q]) => q[side]);
  let key = sequences.some(([k]) => k === p.sequence) ? String(p.sequence) : "oscillating";
  const count = Number(p.terms ?? 40), last = Math.floor(0.75 * count);
  let n = Math.min(last, Math.max(1, Math.round(Number(p.n ?? 4))));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = matchMedia("(max-width: 500px)").matches ? "6 / 5" : "3 / 2";
  controlsAbove(env);
  const buttons = addChoices(env, mathLabel(`${texColor(TERM, "a_n")} =`), sequences.map(([k, s]) => [k, mathLabel(`\\displaystyle ${s.tex}`)] as [string, string]), key, v => { key = v; });
  buttons.style.fontSize = "1em";
  // Narrower buttons, so that all of them fit in one row.
  buttons.querySelectorAll("button").forEach(b => { b.style.padding = "0.2em 0.5em"; });
  env.controls.append(buttons);
  const slider = addMathSlider(env, v => `n = ${v}`, { min: 1, max: last, step: 1, value: n }, v => { n = v; });
  slider.parentElement!.classList.add("dict-figure__slider--wide");
  slider.setAttribute("aria-label", "n");

  return () => {
    const seq = SEQUENCES[key], tail = seq[side]!;
    // Both on one line, so that the plot gets the height. The first keeps the room of its longest version, so that the
    // second holds still as n changes.
    const [first, second] = calcLines(side, tail, n, t => texColor(TAIL, t), t => texColor(LIMIT, t));
    const longest = Array.from({ length: last }, (_, i) => calcLines(side, tail, i + 1)[0]).reduce((a, b) => (b.length >= a.length ? b : a));
    showCalc(env, [`\\rlap{${first}}\\phantom{${longest}} \\qquad ${second}`], "bottom-left");
    const s = env.scene;
    begin2D(env);
    // Room before the axis for its numbers, which a₁ would cover on the right.
    const end = count + 1;
    const plot = new Plot2D(s, canvasRect(s, 4, env.calc), [-0.09 * count, end], seq.y);
    plot.axes({ xStep: 5, names: [{ text: "n", tex: "n" }, { text: "a_n", tex: "a_n" }] });
    const value = tail.value(n);
    if (Number.isFinite(value)) plot.segment([n, value], [end, value], TAIL, 4);
    if (Number.isFinite(tail.limit)) {
      s.ctx.lineCap = "round";
      plot.segment([0, tail.limit], [end, tail.limit], LIMIT, 4, [0.1, 9]);
      s.ctx.lineCap = "butt";
    }
    const at = tail.attainedAt(n);
    for (let k = 1; k <= count; k++) plot.dot(k, seq.term(k), k === at ? 6 : 4.5, k === at ? TAIL : k >= n ? TERM : EARLIER);
    // The limit inferior is at or above the infimum, so its label goes above its line, and the infimum's below;
    // the limit superior is at or below the supremum.
    const font = `${s.px(16)}px serif`, below = side === "inf" ? 1 : -1;
    // A label goes far enough from its line, on its side (1 for below), to clear the terms at the end of the line that
    // are close to it, and the numbers of the axis if the line is on the axis.
    const gap = (y: number, dir: number) => {
      const room = s.px(26), py = plot.px(0, y)[1];
      const near = Array.from({ length: Math.ceil(count / 3) }, (_, i) => dir * (plot.px(0, seq.term(count - i))[1] - py)).filter(d => d >= 0 && d < room);
      return Math.max(5, ...near.map(d => d + 7), y === 0 && dir > 0 ? s.px(18) : 0);
    };
    if (Number.isFinite(value)) {
      const [ex, ey] = plot.px(end, value);
      s.labelAway({ text: `${side}_{k ≥ ${n}} a_k`, tex: `\\${side}_{k \\geq ${n}} a_k` }, [[ex - s.px(64), ey, 0, below]], TAIL, font, gap(value, below));
    }
    if (Number.isFinite(tail.limit)) {
      const [lx, ly] = plot.px(end, tail.limit);
      s.labelAway({ text: `lim${side} a_n`, tex: `\\lim${side}_{n \\to \\infty} a_n` }, [[lx - s.px(64), ly, 0, -below]], LIMIT, font, gap(tail.limit, -below));
    }
    s.finish();
  };
};

export const limitInferior = tailFigure("inf");
export const limitSuperior = tailFigure("sup");
