// ╭───────────────────────────────────────────────────────────────╮
// │   Weak forward invariance: from each ξ in S, some solution       │
// │   of ẋ = √|x| stays in S                                         │
// ╰───────────────────────────────────────────────────────────────╯
// Solutions of ẋ = √|x| over time, from a point ξ of a set S (a band of heights) that the reader drags along the
// vertical axis. From ξ < 0, every solution rises to 0 at the time 2√|ξ|; there one solution stays at 0 for ever, and
// others wait for a while and then rise without bound. From ξ > 0, the only solution rises without bound. Solutions that
// stay in S are blue, and solutions that leave it (or would, later) orange. Buttons choose a set S that is weakly forward
// invariant or one that isn't, and a menu chooses among examples of each; the verdict says whether some solution from ξ
// stays in S.
//
// Params (all optional):
//   example:  the id of the example shown first (see EXAMPLES; default: the first weakly forward invariant set).

import { enableDrag } from "../common/drag_points";
import { PLOT_COLORS } from "./function_plot";
import { Example, avoidDot, avoidPath, begin2D, clamp, exampleChoice, nearestKey, roundTo, showVerdict } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, fixed, pointGap, showKey, texHTML } from "./widget";

export interface InvarianceExample extends Example {
  /** S = [a, b] (b may be Infinity). */
  S: [number, number];
  /** Where ξ starts. */
  at: number;
}

export const EXAMPLES: InvarianceExample[] = [
  { id: "nonpositive", name: "[−1, 0]", S: [-1, 0], yes: true, at: -0.6 },
  { id: "zero", name: "{0}", S: [0, 0], yes: true, at: 0 },
  { id: "above-minus-one", name: "[−1, ∞)", S: [-1, Infinity], yes: true, at: -0.6 },
  { id: "negative-part", name: "[−1, −0.5]", S: [-1, -0.5], yes: false, at: -0.8 },
  { id: "unit", name: "[0, 1]", S: [0, 1], yes: false, at: 0.5 },
  { id: "both-sides", name: "[−1, 1]", S: [-1, 1], yes: false, at: 0.5 },
];

/**
 * A solution of ẋ = √|x| from ξ: for ξ ≤ 0, it rises to 0 at the time 2√|ξ| and then stays at 0 for the time `wait`
 * (Infinity: for ever) before it rises; for ξ > 0, it rises from the start (`wait` doesn't matter).
 */
export function solution(xi: number, wait: number): (t: number) => number {
  if (xi > 0) return t => (Math.sqrt(xi) + t / 2) ** 2;
  const r = Math.sqrt(-xi), t0 = 2 * r;
  return t => (t <= t0 ? -((r - t / 2) ** 2) + 0 : t <= t0 + wait ? 0 : (t - t0 - wait) ** 2 / 4);
}

/**
 * Whether the solution from ξ in S = [a, b] that waits at 0 for `wait` stays in S for all time: on the way to 0 it
 * passes every height from ξ to 0, it stays at 0 for ever only when `wait` is Infinity, and otherwise it rises without
 * bound.
 */
export function staysIn(S: [number, number], xi: number, wait: number): boolean {
  const [a, b] = S;
  if (xi < a || xi > b) return false;
  if (b === Infinity) return true;
  return xi <= 0 && b >= 0 && wait === Infinity;
}

const T_MAX = 5, YR: [number, number] = [-1.25, 1.55];
const WAITS = [Infinity, 0, 1, 2];
const BLUE = PLOT_COLORS[0], ORANGE = PLOT_COLORS[1], GREEN = PLOT_COLORS[2], BAND = "rgba(0, 158, 115, 0.16)";
const HANDLE = 6.5;

export const weakInvariance: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  let xi = 0;
  const choice = exampleChoice(env, "The set <i>S</i> is", ["Weakly forward invariant", "Not weakly forward invariant"], "S =", EXAMPLES,
    () => { xi = choice.current().at; });
  xi = choice.current().at;
  let plot: Plot2D | null = null, dragged = false;
  // ξ, along the vertical axis, within S.
  enableDrag<true>(env.canvas, {
    pick: (px, py) => (plot ? nearestKey([{ key: true as const, at: plot.px(0, xi) }], px, py, 18) : null),
    move: (_, px, py) => {
      if (!plot) return;
      const [a, b] = choice.current().S;
      xi = clamp(roundTo(plot.fromPx(px, py)[1], 0.05), a, Math.min(b, YR[1] - 0.15));
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    choice.fit();
    const ex = choice.current(), [a, b] = ex.S;
    const waits = xi > 0 ? [0] : WAITS;
    const stays = waits.map(w => staysIn(ex.S, xi, w)), some = stays.some(Boolean);
    showKey(env, [
      { line: "solid", color: BLUE, label: `A solution of ${texHTML(env, "\\dot{x} = \\sqrt{\\abs{x}}")} that stays in <i>S</i>` },
      { line: "solid", color: ORANGE, label: "A solution that leaves <i>S</i>" },
    ], "top-right");
    const from = `From ξ = ${fixed(xi)}`;
    showVerdict(env, some, some
      ? `${from}, ${xi <= 0 && b !== Infinity ? "the solution that stays at 0" : "every solution"} stays in <i>S</i>.`
      : `${from}, ${waits.length > 1 ? "every solution" : "the only solution"} leaves <i>S</i>.`,
    dragged ? "" : "Drag ξ within <i>S</i>.");

    const s = begin2D(env), p = (plot = new Plot2D(s, canvasRect(s, 4, env.key), [-0.35, T_MAX], YR));
    p.axes({ names: [{ text: "t", tex: "t" }, { text: "x", tex: "x" }] });
    // S, as a band of heights (a line, for a single point).
    const top = Math.min(b, YR[1] + 1);
    if (b > a) p.polygon([[0, a], [T_MAX, a], [T_MAX, top], [0, top]], BAND);
    p.clipped(() => {
      for (const y of [a, b]) if (Number.isFinite(y)) p.segment([0, y], [T_MAX, y], GREEN, b > a ? 1.5 : 3, b > a ? [5, 4] : []);
    });
    // The solutions from ξ: those that leave S under those that stay.
    const order = waits.map((w, i) => i).sort((i, j) => Number(stays[i]) - Number(stays[j]));
    const n = 300;
    for (const i of order) {
      const x = solution(xi, waits[i]);
      const pts = Array.from({ length: n + 1 }, (_, k): [number, number] => [(T_MAX * k) / n, x((T_MAX * k) / n)]);
      p.clipped(() => p.path(pts, stays[i] ? BLUE : ORANGE, stays[i] ? 3 : 2));
      avoidPath(s, pts.filter((_, k) => k % 15 === 0).map(q => p.px(...q)));
    }
    // S's name, at the right, in the band (or above its line).
    const ys = b > a ? (a + Math.min(top, YR[1])) / 2 : a, [sx, sy] = p.px(T_MAX, ys);
    p.label({ text: "S", tex: "S" }, T_MAX, ys, GREEN, [[sx, sy, -1, 0], [sx, sy, -1, -1], [sx, sy, -1, 1]], 8);
    p.dot(0, xi, HANDLE, BLUE);
    avoidDot(s, ...p.px(0, xi), HANDLE);
    const [hx, hy] = p.px(0, xi);
    p.label({ text: "ξ", tex: "\\xi" }, 0, xi, BLUE, [[hx, hy, 0.7, -0.7], [hx, hy, 0.7, 0.7], [hx, hy, -1, 0]], pointGap(s, HANDLE));
    s.finish();
  };
};
