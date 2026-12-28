// ╭───────────────────────────────────────────────────────────────╮
// │   The Nyquist stability criterion: N, P, and Z = N + P          │
// ╰───────────────────────────────────────────────────────────────╯
// The reader chooses the number P of poles of the open loop L(s) in the right half-plane and the number N of clockwise
// encirclements of −1 by its Nyquist plot, with buttons above the plot, and the figure draws the Nyquist plot of a loop
// L(s) with that P and that N (one loop for each pair, from LOOPS): solid for ω > 0 and dashed for ω < 0, with arrowheads
// in the direction of increasing ω, and the critical point −1 (a violet asterisk). A key names the two halves of the
// curve and −1. A box below the plot gives L(s) and the conclusion of the criterion: the closed loop has Z = N + P poles
// in the right half-plane, so it is stable if and only if Z = 0.
//
// A "Trace the curve" button runs a point along the curve from ω = −∞ to ∞, with the segment from −1 to it (orange), and
// the panel counts the clockwise turns that the segment has made so far; when the point is back at the start, the count
// is N. The button pauses and resumes the tracing.
//
// N can be from −2 to 2 and P from 0 to 2, such that Z = N + P is 0, 1, or 2: a button for an N that doesn't fit the
// chosen P is grayed out (Z = N + P can't be negative, and the figure has no loop with Z > 2).
//
// Params (all optional):
//   p, n:  P and N at the start (default 1 and −1: the loop 2/(s − 1), whose closed loop is stable).

import { OKABE_ITO, SUM_VIOLET } from "../common/scene3d";
import { NO, YES, arrowsAlong, begin2D } from "./kit";
import { numericRoots } from "./polynomial_roots";
import { Plot2D, Rect, canvasRect, equalRanges } from "./plot2d";
import { TransferFunction, evalG } from "./transfer_properness";
import { Widget, addButton, addChoices, addControlGroup, controlsAbove, fixed, mathLabel, pointGap, showCalc, showKey, steadyTex, texColor, texHTML } from "./widget";

/** The loops of the figure, by P and then by N (coefficients from the highest power of s down). */
export const LOOPS: Record<number, Record<number, TransferFunction>> = {
  0: {
    0: { num: [2], den: [1, 3, 3, 1], tex: "\\frac{2}{(s + 1)^3}" },
    1: { num: [1, -2], den: [1, 2, 1], tex: "\\frac{s - 2}{(s + 1)^2}" },
    2: { num: [6], den: [1, 4, 6, 4, 1], tex: "\\frac{6}{(s + 1)^4}" },
  },
  1: {
    [-1]: { num: [2], den: [1, -1], tex: "\\frac{2}{s - 1}" },
    0: { num: [1], den: [1, -2], tex: "\\frac{1}{s - 2}" },
    1: { num: [3], den: [1, 1, -1, -1], tex: "\\frac{3}{(s - 1)(s + 1)^2}" },
  },
  2: {
    [-2]: { num: [4, 4], den: [1, -2, 1], tex: "\\frac{4 (s + 1)}{(s - 1)^2}" },
    [-1]: { num: [1, -2], den: [1, -2, 1], tex: "\\frac{s - 2}{(s - 1)^2}" },
    0: { num: [1], den: [1, -2, 1], tex: "\\frac{1}{(s - 1)^2}" },
  },
};
export const P_VALUES = [0, 1, 2], N_VALUES = [-2, -1, 0, 1, 2];

/** Whether the figure has a loop with these P and N. */
export const hasLoop = (p: number, n: number) => LOOPS[p]?.[n] !== undefined;

/** The N with a loop for this P that is nearest n (the larger, between two equally near). */
export function nearestN(p: number, n: number): number {
  const ok = N_VALUES.filter(v => hasLoop(p, v));
  return ok.reduce((best, v) => (Math.abs(v - n) < Math.abs(best - n) || (Math.abs(v - n) === Math.abs(best - n) && v > best) ? v : best), ok[0]);
}

/** The number of poles of L in the open right half-plane. */
export const rightHalfPlanePoles = (g: TransferFunction) => (g.den.length > 1 ? numericRoots(g.den).filter(r => r[0] > 1e-9).length : 0);

/** The frequencies ω > 0 at which the figure samples L(iω): from 10⁻³ to 10³ on a log scale. */
export const SAMPLE_OMEGAS = Array.from({ length: 3001 }, (_, i) => 10 ** (-3 + (6 * i) / 3000));

/**
 * The Nyquist plot of L as one path, in the order of increasing ω from −∞ to ∞ (through the sampled frequencies), with,
 * at each point, the path's length from the start and the clockwise turns that the segment from −1 to L(iω) has made
 * since the start (the change in the angle of 1 + L(iω), in turns, counted clockwise).
 */
export interface SweepPath { omegas: number[]; pts: [number, number][]; length: number[]; turns: number[] }

export function sweepPath(g: TransferFunction): SweepPath {
  const omegas = [...SAMPLE_OMEGAS.map(w => -w).reverse(), 0, ...SAMPLE_OMEGAS];
  const pts = omegas.map(w => evalG(g, [0, w]));
  const length = [0], turns = [0];
  let prev = Math.atan2(pts[0][1], pts[0][0] + 1);
  for (let i = 1; i < pts.length; i++) {
    length.push(length[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const angle = Math.atan2(pts[i][1], pts[i][0] + 1);
    let step = angle - prev;
    if (step > Math.PI) step -= 2 * Math.PI;
    if (step < -Math.PI) step += 2 * Math.PI;
    turns.push(turns[i - 1] - step / (2 * Math.PI));
    prev = angle;
  }
  return { omegas, pts, length, turns };
}

/**
 * The place on a sweep path at the fraction `f` (0 to 1) of its length: the point L(iω), its index on the path (the last
 * sampled point at or before it), and the clockwise turns of the segment from −1 to it so far.
 */
export function sweepAt(path: SweepPath, f: number): { pt: [number, number]; index: number; turns: number } {
  const total = path.length[path.length.length - 1], at = Math.min(1, Math.max(0, f)) * total;
  let lo = 0, hi = path.length.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (path.length[mid] <= at) lo = mid; else hi = mid;
  }
  const span = path.length[hi] - path.length[lo], t = span > 0 ? Math.min(1, (at - path.length[lo]) / span) : 0;
  const [a, b] = [path.pts[lo], path.pts[hi]];
  return { pt: [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], index: lo, turns: path.turns[lo] + t * (path.turns[hi] - path.turns[lo]) };
}

/**
 * The clockwise encirclements of −1 by the Nyquist plot of L: the net clockwise turns of the segment from −1 to L(iω) as
 * ω goes from −∞ to ∞. (L(iω) → 0 or a constant as |ω| → ∞, so the big half-circle of the Nyquist contour adds nothing.)
 */
export function clockwiseEncirclements(g: TransferFunction): number {
  const { turns } = sweepPath(g);
  return Math.round(turns[turns.length - 1]) || 0;
}

/** The lines of TeX for the box: L(s), and Z = N + P with the conclusion. */
export function criterionLines(p: number, n: number, colors: { yes: string; no: string } = { yes: "#000000", no: "#000000" }): string[] {
  const z = n + p;
  const sign = (v: number) => (v < 0 ? `(${v})` : String(v));
  return [
    `\\displaystyle L(s) = ${LOOPS[p][n].tex}`,
    `Z = N + P = ${sign(n)} + ${p} = ${z}`,
    z === 0
      ? texColor(colors.yes, "\\text{closed loop: stable}")
      : texColor(colors.no, `\\text{closed loop: unstable, with ${z} ${z === 1 ? "pole" : "poles"} in the right half-plane}`),
  ];
}

const CURVE = OKABE_ITO.blue, MIRROR = "rgba(0, 114, 178, 0.6)", CRITICAL = SUM_VIOLET, TRACE = OKABE_ITO.vermillion;
/** How long tracing the whole curve takes, in seconds. */
const TRACE_SECONDS = 8;

const inside = (r: Rect, x: number, y: number) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

export const nyquistCriterion: Widget = env => {
  const params = env.params;
  let p = P_VALUES.includes(Number(params.p)) ? Number(params.p) : 1;
  let n = nearestN(p, Number(params.n ?? -1));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  // The choices go above the plot, since they decide everything below it: first the open loop's poles, then the
  // encirclements, each under a heading that says what it counts.
  controlsAbove(env);
  const group = (heading: string, values: number[], symbol: string, value: number, change: (v: number) => void) => {
    const g = addControlGroup(env, heading);
    const row = addChoices(env, "", values.map(v => [String(v), mathLabel(`${symbol} = ${v}`)] as [string, string]), String(value), v => change(Number(v)));
    row.classList.add("dict-figure__choices--full-size");
    row.querySelector(".dict-figure__choices-label")?.remove();
    g.append(row);
    return [...row.querySelectorAll<HTMLButtonElement>(".dict-figure__choice")];
  };
  let nButtons: HTMLButtonElement[] = [];
  // The buttons for the values of N that the chosen P allows (the others grayed out), with the chosen N pressed.
  const fitN = () => {
    nButtons.forEach((b, i) => {
      const v = N_VALUES[i], ok = hasLoop(p, v);
      b.disabled = !ok;
      b.title = ok ? "" : v + p < 0 ? `N + P can't be negative: with P = ${p}, N is at least ${-p}.` : `This figure has no loop with P = ${p} and N = ${v}.`;
      b.setAttribute("aria-pressed", String(v === n));
    });
  };
  group("Poles of the open loop in the right half-plane", P_VALUES, "P", p, v => { p = v; n = nearestN(p, n); fitN(); reset(); });
  nButtons = group("Clockwise encirclements of −1", N_VALUES, "N", n, v => { n = v; reset(); });
  fitN();
  const T = (tex: string) => texHTML(env, tex);

  // Tracing the curve: a point runs along the Nyquist plot from ω = −∞ to ∞ (at a steady speed along the curve), with
  // the segment from −1 to it, and the panel counts the segment's clockwise turns so far, which end at N.
  let path = sweepPath(LOOPS[p][n]);
  let trace: { f: number; playing: boolean } | null = null;
  let frame = 0, last = 0;
  const traceGroup = addControlGroup(env, `Turns of the segment from ${mathLabel("-1")} to ${mathLabel("L(i\\omega)")}`);
  const row = document.createElement("div");
  row.className = "dict-figure__trace";
  const button = addButton(env, "Trace the curve", () => {
    if (!trace || trace.f >= 1) trace = { f: 0, playing: true };
    else trace.playing = !trace.playing;
    if (trace.playing) play(); else stop();
    showTrace();
    env.redraw();
  });
  const count = document.createElement("span");
  count.className = "dict-figure__trace-count";
  count.setAttribute("aria-live", "polite");
  row.append(button, count);
  traceGroup.append(row);
  let countTex = "";
  const showTrace = () => {
    button.textContent = !trace ? "Trace the curve" : trace.playing ? "Pause" : trace.f >= 1 ? "Trace again" : "Resume";
    const turns = trace ? sweepAt(path, trace.f).turns : 0;
    const tex = !trace ? "" : trace.f >= 1
      ? `\\text{clockwise turns} = ${n} = N`
      : `\\text{clockwise turns so far} = ${steadyTex(fixed(turns, 2), "-0.00")}`;
    if (tex !== countTex) { countTex = tex; count.innerHTML = tex ? T(tex) : ""; }
  };
  const tick = (now: number) => {
    frame = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!trace?.playing) return;
    trace.f = Math.min(1, trace.f + dt / TRACE_SECONDS);
    if (trace.f >= 1) trace.playing = false;
    showTrace();
    env.redraw();
    if (trace.playing) frame = requestAnimationFrame(tick);
  };
  const play = () => { last = 0; if (!frame) frame = requestAnimationFrame(tick); };
  const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
  function reset(): void {
    stop();
    trace = null;
    path = sweepPath(LOOPS[p][n]);
    showTrace();
  }

  return () => {
    const s = begin2D(env), g = LOOPS[p][n];
    showCalc(env, criterionLines(p, n, { yes: YES, no: NO }), "bottom-left");
    showKey(env, [
      { line: "solid", color: CURVE, label: `${T("L(i\\omega)")}, ${T("\\omega > 0")}` },
      { line: "dashed", color: CURVE, label: `${T("L(i\\omega)")}, ${T("\\omega < 0")}` },
      { symbol: `<b style="font-size: 1.5em; line-height: 1">∗</b>`, color: CRITICAL, label: `critical point ${T("-1")}` },
    ], "top-right");
    const rect = canvasRect(s, 4, env.calc, env.key);
    // The view: the whole curve, 0, and −1, with room around them.
    const pts = [evalG(g, [0, 0]), ...SAMPLE_OMEGAS.map(w => evalG(g, [0, w]))];
    let x0 = -1, x1 = 0, y = 0;
    for (const [re, im] of pts) { x0 = Math.min(x0, re); x1 = Math.max(x1, re); y = Math.max(y, Math.abs(im)); }
    const pad = 0.15 * Math.max(x1 - x0, 2 * y);
    const [xr, yr] = equalRanges([x0 - pad, x1 + pad], [-y - pad, y + pad], rect.w, rect.h);
    const pl = new Plot2D(s, rect, xr, yr);
    pl.axes({ clearOf: [-1], names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
    const mirror = pts.map(([re, im]) => [re, -im] as [number, number]);
    pl.clipped(() => {
      pl.path(mirror, MIRROR, 2, [6, 4]);
      pl.path(pts, CURVE, 2.5);
    });
    // Arrowheads in the direction of increasing ω: along the curve for ω > 0, and from 0 toward L(0) on the mirror image
    // (ω from −∞ to 0).
    const ctx = s.ctx, size = s.px(13);
    const onCanvas = (q: [number, number][]) => q.map(([a, b]) => pl.px(a, b)).filter(([a, b]) => inside(rect, a, b));
    arrowsAlong(ctx, onCanvas(pts), [0.3, 0.7], CURVE, size);
    arrowsAlong(ctx, onCanvas([...mirror].reverse()), [0.3, 0.7], CURVE, size);
    // While tracing: the segment from −1 to the point L(iω) that runs along the curve, and the point.
    if (trace) {
      const at = pl.px(...sweepAt(path, trace.f).pt), from = pl.px(-1, 0);
      ctx.save();
      ctx.strokeStyle = TRACE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(...from);
      ctx.lineTo(...at);
      ctx.stroke();
      ctx.fillStyle = TRACE;
      ctx.beginPath();
      ctx.arc(at[0], at[1], s.px(5.5), 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
    // The critical point −1: a violet asterisk with its label.
    const [ox, oy] = pl.px(-1, 0), arm = s.px(7);
    ctx.save();
    ctx.strokeStyle = CRITICAL;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (const t of [Math.PI / 2, Math.PI / 6, -Math.PI / 6]) {
      ctx.moveTo(ox - arm * Math.cos(t), oy + arm * Math.sin(t));
      ctx.lineTo(ox + arm * Math.cos(t), oy - arm * Math.sin(t));
    }
    ctx.stroke();
    ctx.restore();
    // The label keeps clear of the curve (in pieces about 12 pixels long).
    for (const branch of [pts, mirror]) {
      let last: [number, number] | null = null;
      for (const [a, b] of branch) {
        const q = pl.px(a, b);
        if (!last) { last = q; continue; }
        if (Math.hypot(q[0] - last[0], q[1] - last[1]) >= 12) { s.avoidSegment(last[0], last[1], q[0], q[1]); last = q; }
      }
    }
    pl.label({ text: "−1", tex: "-1" }, -1, 0, CRITICAL,
      [[ox, oy, 0, 1], [ox, oy, 0, -1], [ox, oy, -0.71, 0.71], [ox, oy, 0.71, 0.71], [ox, oy, -0.71, -0.71], [ox, oy, 0.71, -0.71]], pointGap(s, 7));
    s.finish();
  };
};
