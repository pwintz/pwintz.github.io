// ╭───────────────────────────────────────────────────────────────╮
// │   Proper, biproper, strictly proper, and positive real          │
// ╰───────────────────────────────────────────────────────────────╯
// A rational transfer function G(s) = b(s)/a(s), chosen with buttons from a list, drawn one of two ways:
//
//   bode:     the magnitude |G(iω)| in decibels against ω on a log scale (0.01 to 100 rad/s), with a dashed line for
//             the limit of |G(iω)| as ω → ∞ when that limit is a nonzero number. A strictly proper G fades to 0 (−∞ dB),
//             a biproper G levels off at a nonzero value, and an improper G grows without bound.
//   nyquist:  the Nyquist plot G(iω) for every real ω, with the closed right half-plane Re ≥ 0 shaded; the parts of the
//             curve in the left half-plane, where Re G(iω) < 0, are orange.
//
// From the top down: the transfer functions as buttons, under the heading "System" (in display style); the plot; and a box
// below the plot with the calculations (the degrees of b and a, and the limit of G(s) as s → ∞) followed by the
// conclusion: a verdict for each property in `checks`, with its reason. The box keeps the height of its tallest content
// (over all the systems), so that the plot doesn't change size when the reader chooses another system.
//
// With `slope` (Bode plot only), the figure is about the relative degree r instead: a dashed line is the high-frequency
// asymptote of |G(iω)|, whose slope is −20r dB per decade, and it is labeled with that slope; the box gives r and the slope.
//
// Params (all optional):
//   systems:  a list of keys of SYSTEMS (default ["1/(s+1)", "(s+2)/(s+1)", "s+1"]).
//   plot:     "bode" (default) or "nyquist".
//   checks:   a list of "strictly-proper", "biproper", "proper", "positive-real" (default the first three; [] for none).
//   slope:    true to draw and label the high-frequency asymptote (default false).

import { mathHTMLReady } from "../common/mathjax";
import { OKABE_ITO } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { evalPoly, numericRoots } from "./polynomial_roots";
import { readoutBand } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D, Rect, canvasRect, equalRanges } from "./plot2d";
import { Widget, addChoices, addControlGroup, controlsAbove, fixed, mathLabel, showReadout, texHTML } from "./widget";

type C = [number, number];
export interface TransferFunction { num: number[]; den: number[]; tex: string }

/** The transfer functions the figure knows, by key. Coefficients go from the highest power of s down. */
export const SYSTEMS: Record<string, TransferFunction> = {
  "1/(s+1)": { num: [1], den: [1, 1], tex: "\\frac{1}{s + 1}" },
  "1/(s+1)^2": { num: [1], den: [1, 2, 1], tex: "\\frac{1}{(s + 1)^2}" },
  "1/(s+1)^3": { num: [1], den: [1, 3, 3, 1], tex: "\\frac{1}{(s + 1)^3}" },
  "(s+2)/(s+1)": { num: [1, 2], den: [1, 1], tex: "\\frac{s + 2}{s + 1}" },
  "(s-1)/(s+1)": { num: [1, -1], den: [1, 1], tex: "\\frac{s - 1}{s + 1}" },
  "s/(s+1)": { num: [1, 0], den: [1, 1], tex: "\\frac{s}{s + 1}" },
  "s+1": { num: [1, 1], den: [1], tex: "s + 1" },
  "(s^2+1)/(s+1)": { num: [1, 0, 1], den: [1, 1], tex: "\\frac{s^2 + 1}{s + 1}" },
  "1/(s-1)": { num: [1], den: [1, -1], tex: "\\frac{1}{s - 1}" },
  "1/s": { num: [1], den: [1, 0], tex: "\\frac{1}{s}" },
};

const cdiv = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

/** G(s) at a complex s. */
export const evalG = (g: TransferFunction, s: C): C => cdiv(evalPoly(g.num, s), evalPoly(g.den, s));

/** The relative degree deg a − deg b. */
export const relativeDegree = (g: TransferFunction) => (g.den.length - 1) - (g.num.length - 1);

/**
 * The high-frequency asymptote of |G(iω)| in decibels, as a function of e = log₁₀ ω: G(iω) ≈ (b_m / a_n) (iω)^(−r) for
 * large ω, so the asymptote is the line db0 − 20 r e, where db0 = 20 log₁₀ |b_m / a_n| is its value at ω = 1.
 */
export function highFrequencyAsymptote(g: TransferFunction): { r: number; db0: number; slope: number } {
  const r = relativeDegree(g);
  return { r, db0: 20 * Math.log10(Math.abs(g.num[0] / g.den[0])), slope: -20 * r };
}

export type Properness = "strictly proper" | "biproper" | "improper";
/** Whether G is strictly proper (relative degree > 0), biproper (= 0), or improper (< 0). */
export function properness(g: TransferFunction): Properness {
  const r = relativeDegree(g);
  return r > 0 ? "strictly proper" : r === 0 ? "biproper" : "improper";
}

/** The derivative of a polynomial (coefficients from the highest power down). */
const derivative = (c: number[]) => c.slice(0, -1).map((v, i) => v * (c.length - 1 - i));

export type PositiveReal = { ok: true } | { ok: false; reason: "improper" | "pole" | "real-part" | "residue"; at: number };

/**
 * Whether G is positive real: proper, with no poles in the open right half-plane, Re G(iω) ≥ 0 wherever iω isn't a pole
 * (checked at many frequencies), and every pole on the imaginary axis simple with a positive real residue. When G isn't,
 * the reason, and where: the pole's real part, or the frequency ω where Re G(iω) < 0.
 */
export function positiveReal(g: TransferFunction): PositiveReal {
  if (relativeDegree(g) < 0) return { ok: false, reason: "improper", at: 0 };
  const poles = g.den.length > 1 ? numericRoots(g.den) : [];
  for (const p of poles) if (p[0] > 1e-9) return { ok: false, reason: "pole", at: p[0] };
  for (const p of poles) {
    if (Math.abs(p[0]) > 1e-9) continue;
    const res = cdiv(evalPoly(g.num, p), evalPoly(derivative(g.den), p));
    const repeated = poles.filter(o => Math.hypot(o[0] - p[0], o[1] - p[1]) < 1e-6).length > 1;
    if (repeated || !(res[0] > 0) || Math.abs(res[1]) > 1e-9) return { ok: false, reason: "residue", at: p[1] };
  }
  let worst = { w: 0, re: Infinity };
  for (let i = -4000; i <= 4000; i++) {
    const w = Math.sign(i) * 10 ** (-3 + (6 * Math.abs(i)) / 4000);
    if (poles.some(p => Math.abs(p[0]) < 1e-9 && Math.abs(p[1] - w) < 1e-6)) continue;
    const re = evalG(g, [0, w])[0];
    if (re < worst.re) worst = { w, re };
  }
  return worst.re < -1e-9 ? { ok: false, reason: "real-part", at: worst.w } : { ok: true };
}

const CURVE = PLOT_COLORS[0], LEFT = OKABE_ITO.vermillion, LIMIT = "#7a8088";
const YES = OKABE_ITO.bluishGreen, NO = OKABE_ITO.vermillion;
const RHP = "rgba(0, 158, 115, 0.1)";
export type Check = "strictly-proper" | "biproper" | "proper" | "positive-real";
const CHECKS: Check[] = ["strictly-proper", "biproper", "proper", "positive-real"];

/**
 * The calculations in the box, as lines of TeX: the degrees of b and a and the limit of G(s) as s → ∞ (or, with `slope`,
 * the relative degree r and the slope −20r of the high-frequency asymptote).
 */
export function properCalcLines(g: TransferFunction, slope: boolean): string[] {
  const m = g.num.length - 1, n = g.den.length - 1, r = n - m;
  if (slope) {
    const asym = highFrequencyAsymptote(g);
    return [
      `r = \\deg(a) - \\deg(b) = ${n} - ${m} = ${r}`,
      `\\text{slope} = -20 r = ${asym.slope} \\text{ dB per decade}`,
    ];
  }
  const lead = g.num[0] / g.den[0];
  const limit = r > 0 ? "0" : r < 0 ? "\\infty" : Number.isInteger(lead) ? String(lead) : fixed(lead, 2);
  return [
    `\\deg(b) = ${m}, \\quad \\deg(a) = ${n}`,
    `\\displaystyle \\lim_{s \\to \\infty} ${r < 0 ? "\\abs{G(s)}" : "G(s)"} = ${limit}`,
  ];
}

/**
 * The verdict on one property: whether G has it, and the reason, in words with math between dollar signs (such as
 * "Proper: $\deg(b) \leq \deg(a)$").
 */
export function checkVerdict(g: TransferFunction, check: Check): { ok: boolean; text: string } {
  const r = relativeDegree(g);
  if (check === "strictly-proper") return { ok: r > 0, text: `${r > 0 ? "Strictly proper" : "Not strictly proper"}: $\\deg(b) ${r > 0 ? "<" : "\\geq"} \\deg(a)$` };
  if (check === "biproper") return { ok: r === 0, text: `${r === 0 ? "Biproper" : "Not biproper"}: $\\deg(b) ${r === 0 ? "=" : "\\neq"} \\deg(a)$` };
  if (check === "proper") return { ok: r >= 0, text: `${r >= 0 ? "Proper" : "Not proper"}: $\\deg(b) ${r >= 0 ? "\\leq" : ">"} \\deg(a)$` };
  const pr = positiveReal(g);
  if (pr.ok) return { ok: true, text: "Positive real: no poles with $\\operatorname{Re}(s) > 0$, and $\\operatorname{Re} G(i\\omega) \\geq 0$" };
  const why = pr.reason === "improper" ? "it is not proper"
    : pr.reason === "pole" ? `it has a pole at $s = ${fixed(pr.at, 0).replace("−", "-")}$, in the right half-plane`
    : pr.reason === "residue" ? "a pole on the imaginary axis is repeated or has a residue that isn't positive"
    : `$\\operatorname{Re} G(i \\omega) < 0$ for some $\\omega$, such as $\\omega = ${fixed(pr.at, 2).replace("−", "-")}$`;
  return { ok: false, text: `Not positive real: ${why}` };
}

export const transferProperness: Widget = env => {
  const p = env.params;
  const keys = ((p.systems as string[] | undefined) ?? ["1/(s+1)", "(s+2)/(s+1)", "s+1"]).filter(k => k in SYSTEMS);
  const checks = ((p.checks as string[] | undefined) ?? ["strictly-proper", "biproper", "proper"]).filter((c): c is Check => CHECKS.includes(c as Check));
  const nyquist = p.plot === "nyquist";
  const slope = p.slope === true && !nyquist;
  let key = keys[0] ?? "1/(s+1)";
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = nyquist ? "1 / 1" : "4 / 3";
  // The choice of system goes above the plot, since it decides everything below it: buttons on a line of their own under
  // the heading "System", at full size, with each transfer function in display style.
  if (keys.length > 1) {
    controlsAbove(env);
    const group = addControlGroup(env, "System");
    const choices = addChoices(env, "", keys.map(k => [k, mathLabel(`\\displaystyle G(s) = ${SYSTEMS[k].tex}`)] as [string, string]), key, v => { key = v; });
    choices.classList.add("dict-figure__choices--full-size");
    choices.querySelector(".dict-figure__choices-label")?.remove();
    group.append(choices);
  }
  const T = (tex: string) => texHTML(env, tex);
  const mark = (ok: boolean) => `<span style="color: ${ok ? YES : NO}; font-weight: bold">${ok ? "✓" : "✗"}</span>`;
  // Words with math between dollar signs, as HTML: the math typeset by MathJax.
  const words = (text: string) => text.split("$").map((part, i) => (i % 2 === 1 ? T(part) : part)).join("");
  // The box below the plot: the calculations, and then the conclusion (a verdict for each property).
  const boxes = new Map<string, string>();
  const boxHTML = (k: string) => {
    const g = SYSTEMS[k];
    const calc = properCalcLines(g, slope).map(line => `<div>${T(line)}</div>`);
    const verdicts = checks.map(c => checkVerdict(g, c)).map(v => `<div>${mark(v.ok)} ${words(v.text)}</div>`);
    return calc.join("") + verdicts.join("");
  };

  return () => {
    const s = env.scene, g = SYSTEMS[key];
    const m = g.num.length - 1, n = g.den.length - 1, r = n - m;
    const lead = g.num[0] / g.den[0];
    const limit = r > 0 ? "0" : r < 0 ? "\\infty" : Number.isInteger(lead) ? String(lead) : fixed(lead, 2);
    const asym = highFrequencyAsymptote(g);
    // The HTML of each system's box, worked out once (positiveReal samples many frequencies), and again once MathJax is ready.
    const htmlOf = (k: string) => {
      const cacheKey = `${k} ${mathHTMLReady()}`;
      if (!boxes.has(cacheKey)) boxes.set(cacheKey, boxHTML(k));
      return boxes.get(cacheKey)!;
    };
    showReadout(env, htmlOf(key), "bottom-left", { onCanvas: true, calc: true });

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The plot keeps clear of the box at the bottom, at the height of the tallest box over all the systems.
    const whole = canvasRect(s, 4);
    whole.h -= readoutBand(env, keys.map(htmlOf));
    if (!nyquist) {
      // ── The magnitude, against log₁₀ ω ──
      const tickFont = `${s.px(11)}px system-ui, sans-serif`;
      s.ctx.font = s.font(tickFont);
      const labelRoom = s.ctx.measureText("−00").width + s.px(10), axisRoom = s.px(12) * 2.8, title = s.px(13) * 1.6;
      const rect: Rect = { x: whole.x + labelRoom, y: whole.y + title, w: whole.w - labelRoom, h: whole.h - title - axisRoom };
      const pl = new Plot2D(s, rect, [-2, 2], [-60, 60]);
      for (let e = -2; e < 2; e++) for (let d = 2; d <= 9; d++) pl.segment([e + Math.log10(d), -60], [e + Math.log10(d), 60], "rgba(90, 110, 140, 0.07)", 1);
      s.ctx.textBaseline = "middle";
      for (let v = -60; v <= 60; v += 20) {
        pl.segment([-2, v], [2, v], v === 0 ? AXIS_COLOR : GRID_COLOR, v === 0 ? 1.25 : 1);
        if (v > -60 && v < 60) s.haloText(String(v).replace("-", "−"), rect.x - 5, pl.px(-2, v)[1], AXIS_COLOR, tickFont, "right");
      }
      s.haloText("Magnitude (dB)", rect.x, rect.y - title / 2, AXIS_COLOR, `bold ${s.px(13)}px system-ui, sans-serif`, "left");
      s.ctx.textBaseline = "top";
      for (let e = -2; e <= 2; e++) {
        pl.segment([e, -60], [e, 60], GRID_COLOR, 1);
        const [px, py] = pl.px(e, -60);
        s.haloText(String(10 ** e), px, py + 4, AXIS_COLOR, tickFont, e === -2 ? "left" : e === 2 ? "right" : "center");
      }
      s.haloText("ω (rad/s)", rect.x + rect.w, rect.y + rect.h + 4 + s.px(12) * 1.3, AXIS_COLOR, `italic ${s.px(12)}px serif`, "right");
      s.ctx.textBaseline = "alphabetic";
      pl.polygon([[-2, -60], [2, -60], [2, 60], [-2, 60]], "rgba(0, 0, 0, 0)", GRID_COLOR, 1);
      if (r === 0) {
        const db = 20 * Math.log10(Math.abs(g.num[0] / g.den[0]));
        pl.segment([-2, db], [2, db], LIMIT, 1.5, [6, 5]);
      }
      const N = 600;
      const pts = Array.from({ length: N + 1 }, (_, i) => {
        const e = -2 + (4 * i) / N, v = evalG(g, [0, 10 ** e]);
        return [e, Math.max(-200, Math.min(200, 20 * Math.log10(Math.hypot(...v))))] as [number, number];
      });
      // The asymptote, from ω = 1 on (where r = 0, the dashed limit above is the asymptote).
      if (slope && r !== 0) pl.clipped(() => pl.segment([0, asym.db0], [2, asym.db0 + 2 * asym.slope], LIMIT, 1.5, [6, 5]));
      pl.clipped(() => pl.path(pts, CURVE, 2.5, [], true));
      if (slope) {
        // Where the asymptote reaches ∓30 dB, in the empty corner beside it: down and to the left of a falling line, up and
        // to the left of a rising one, and under a level one.
        const e = r === 0 ? 1 : ((r > 0 ? -30 : 30) - asym.db0) / asym.slope, db = asym.db0 + e * asym.slope;
        const [ax, ay] = pl.px(e, db);
        const side: [number, number] = r > 0 ? [-0.7, 0.7] : r < 0 ? [-0.7, -0.7] : [0, 1];
        const text = `${asym.slope > 0 ? "+" : asym.slope < 0 ? "−" : ""}${Math.abs(asym.slope)} dB/decade`;
        pl.label({ text, tex: `${asym.slope > 0 ? "+" : asym.slope < 0 ? "-" : ""}${Math.abs(asym.slope)} \\text{ dB/decade}` }, e, db, LIMIT,
          [[ax, ay, ...side], [ax, ay, -side[0], -side[1]]], 8);
        s.finish();
        return;
      }
      const tip = r > 0 ? "|G(iω)| → 0" : r < 0 ? "|G(iω)| → ∞" : `|G(iω)| → ${limit}`;
      const tipTex = r > 0 ? "\\abs{G(i\\omega)} \\to 0" : r < 0 ? "\\abs{G(i\\omega)} \\to \\infty" : `\\abs{G(i\\omega)} \\to ${limit}`;
      // Where the curve falls (or rises), at ω = 10, down and to the left of it (or up and to the left), which is clear of
      // the curve; where it levels off, over it near the right end.
      const at = pts[Math.round(N * (r === 0 ? 0.85 : 0.75))], atDb = Math.max(-55, Math.min(55, at[1]));
      const [lx, ly] = pl.px(at[0], atDb);
      const anchors: [number, number, number, number][] = r > 0 ? [[lx, ly, -0.7, 0.7], [lx, ly, 0.7, -0.7]]
        : r < 0 ? [[lx, ly, -0.7, -0.7], [lx, ly, 0.7, 0.7]] : [[lx, ly, 0, -1], [lx, ly, 0, 1]];
      pl.label({ text: tip, tex: tipTex }, at[0], atDb, CURVE, anchors, 8);
    } else {
      // ── The Nyquist plot ──
      const ws: number[] = [];
      for (let i = -3000; i <= 3000; i++) ws.push(Math.sign(i) * 10 ** (-3 + (6 * Math.abs(i)) / 3000));
      ws.sort((a, b) => a - b);
      const vals = ws.map(w => evalG(g, [0, w]));
      const [xr, yr] = equalRanges([-1.6, 2.6], [-2.1, 2.1], whole.w, whole.h);
      const pl = new Plot2D(s, whole, xr, yr);
      pl.polygon([[0, yr[0]], [xr[1], yr[0]], [xr[1], yr[1]], [0, yr[1]]], RHP);
      pl.axes({ xStep: 1, yStep: 1, names: [{ text: "Re", tex: "\\operatorname{Re}" }, { text: "Im", tex: "\\operatorname{Im}" }] });
      pl.clipped(() => {
        // In runs of the same side of the imaginary axis, broken where the curve leaves the view (at a pole).
        let run: [number, number][] = [], side = 0;
        const flush = () => { if (run.length > 1) pl.path(run, side < 0 ? LEFT : CURVE, 2.5); run = []; };
        vals.forEach(v => {
          const big = Math.hypot(...v) > 50;
          const sd = v[0] < -1e-9 ? -1 : 1;
          if (big) { flush(); return; }
          if (sd !== side && run.length) { const last = run[run.length - 1]; flush(); run.push(last); }
          side = sd;
          run.push([v[0], v[1]]);
        });
        flush();
      });
      const [lx, ly] = pl.px(xr[1], yr[1]);
      s.ctx.textBaseline = "top";
      s.haloText("Re ≥ 0", lx - 6, ly + 6, YES, `bold ${s.px(13)}px system-ui, sans-serif`, "right");
      s.ctx.textBaseline = "alphabetic";
    }
    s.finish();
  };
};
