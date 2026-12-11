// ╭───────────────────────────────────────────────────────────────╮
// │      A local extremum: f(c) against f(x) for x within δ of c    │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of f(x) = x⁴ − 4x² + x, a point c that the reader drags along the graph (it snaps to the critical points of f),
// the value f(c) as a dashed line across the plot, and the neighborhood (c − δ, c + δ) as a shaded band, also drawn as an
// open interval along the bottom with δ marked. The reader sets δ with a slider or by dragging either end of the interval
// (anywhere along the band's edge), and chooses with buttons whether to check for a local minimum or a local maximum.
// Over the band, the graph is in color: blue where f(x) ≥ f(c) (for a minimum; f(x) ≤ f(c) for a maximum) and orange
// where it isn't, with a dot at an x that fails. A box gives c, f(c), and δ, and a sentence says whether this δ works,
// which δ do, and so whether f(c) is a local (or global) minimum or maximum.
//
// Params (all optional):
//   c:      where c starts: a number, or local_min (default), local_max, or global_min (the extrema of f).
//   check:  min or max: which kind of extremum to check for (default: the preset's kind, or min).
//   delta:  δ at the start (default 0.8; the slider goes from 0.05 to 3).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { Plot2D, canvasRect } from "./plot2d";
import { Widget, addChoices, addSlider, fixed, mathLabel, showCalc, showReadout, steadyTex, texColor, texHTML } from "./widget";

export const f = (x: number) => x ** 4 - 4 * x ** 2 + x;
const fPrime = (x: number) => 4 * x ** 3 - 8 * x + 1;
const fPrime2 = (x: number) => 12 * x ** 2 - 8;

/** The zero of f′ that Newton's method reaches from `guess`: a critical point of f. */
export function criticalPoint(guess: number): number {
  let x = guess;
  for (let i = 0; i < 50; i++) x -= fPrime(x) / fPrime2(x);
  return x;
}

export type Kind = "min" | "max";
/** The critical points of f, where it has its extrema: a global minimum, a local maximum, and a local minimum. */
export const CRITICAL = [criticalPoint(-1.5), criticalPoint(0.1), criticalPoint(1.3)];
export const PRESETS: Record<string, [number, Kind]> = {
  global_min: [CRITICAL[0], "min"], local_max: [CRITICAL[1], "max"], local_min: [CRITICAL[2], "min"],
};

/** Whether f(x) is on the wrong side of f(c): below it, when checking for a minimum, or above it, for a maximum. */
export const fails = (c: number, kind: Kind, x: number) => (kind === "min" ? f(x) < f(c) - 1e-9 : f(x) > f(c) + 1e-9);

/**
 * The largest δ (to within 10⁻⁴, at most `cap`) such that no x with |x − c| < δ fails, and the side of c (−1 or 1) where
 * the nearest x that fails is, found by scanning outward from c on both sides. Every δ up to it works, and no larger δ
 * does; it is 0 when f(c) isn't a local extremum of the kind checked.
 */
export function largestDelta(c: number, kind: Kind, cap = 10): { delta: number; side: number } {
  const step = 1e-4;
  for (let d = step; d <= cap; d += step) {
    if (fails(c, kind, c - d)) return { delta: d - step, side: -1 };
    if (fails(c, kind, c + d)) return { delta: d - step, side: 1 };
  }
  return { delta: cap, side: 0 };
}

/**
 * The x to mark as failing, for a δ larger than `best.delta`: going out from c on the side where failing starts, the x
 * farthest past f(c) among those that fail, up to the first that doesn't (or that leaves `inView`), and short of c ± δ.
 * As δ grows, it moves along the graph without jumping. Null if there is none.
 */
export function worstFailure(c: number, kind: Kind, delta: number, best: { delta: number; side: number },
  inView: (x: number) => boolean = () => true): number | null {
  if (!(delta > best.delta) || best.side === 0) return null;
  let worst: number | null = null;
  const n = 400, from = best.delta;
  for (let i = 1; i < n; i++) {
    const x = c + best.side * (from + ((delta - from) * i) / n);
    if (!fails(c, kind, x) || !inView(x)) { if (worst !== null) break; continue; }
    if (worst === null || (kind === "min" ? f(x) < f(worst) : f(x) > f(worst))) worst = x;
  }
  return worst;
}

const CURVE = "#9aa0a6", HOLDS = OKABE_ITO.blue, FAILS = OKABE_ITO.vermillion, INK = "#2f3542";
const BAND = "rgba(0, 158, 115, 0.13)", BAND_EDGE = OKABE_ITO.bluishGreen;
const XR: [number, number] = [-2.4, 2.4], YR: [number, number] = [-10.5, 3.5];
const DELTA_MAX = 3;
// The radius of the open circles at the ends of the interval, which are also handles for dragging.
const END = 5.5;

export const localExtremum: Widget = env => {
  const p = env.params;
  const preset = PRESETS[String(p.c ?? "local_min")];
  let c = preset ? preset[0] : Math.min(XR[1] - 0.05, Math.max(XR[0] + 0.05, Number(p.c)));
  let kind: Kind = p.check === "max" || p.check === "min" ? p.check : preset ? preset[1] : "min";
  let delta = Math.min(DELTA_MAX, Math.max(0.05, Number(p.delta ?? 0.8)));
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  addChoices(env, `Check whether ${mathLabel("f(c)")} is a`, [["min", "Local minimum"], ["max", "Local maximum"]] as [Kind, string][],
    kind, k => { kind = k; });
  const input = addSlider(env, "", { min: 0.05, max: DELTA_MAX, step: 0.05, value: delta }, v => { delta = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  let shown = "";
  const label = () => {
    const text = `\\delta = ${fixed(delta, 2)}`;
    if (text !== shown) { shown = text; span.innerHTML = mathLabel(text); env.redraw(); }
  };
  label();
  // Drag c (its dot on the graph, or its tick on the interval), which snaps to the critical points of f, or either end
  // of the interval (anywhere along the band's edge), which sets δ to its distance from c.
  let plot: Plot2D | null = null, yLine = 0;
  enableDrag(env.canvas, {
    pick: (px, py) => {
      const pl = plot;
      if (!pl) return null;
      const r = pl.rect;
      if (py < r.y || py > r.y + r.h) return null;
      const [cx, cy] = pl.px(c, f(c));
      if (Math.hypot(px - cx, py - cy) < 14 || (Math.abs(px - cx) < 10 && Math.abs(py - yLine) < 14)) return "c";
      const near = (["lo", "hi"] as const).map(k => [k, Math.abs(px - pl.px(k === "lo" ? c - delta : c + delta, 0)[0])] as const)
        .filter(([, d]) => d < 12).sort((a, b) => a[1] - b[1]);
      return near.length ? near[0][0] : null;
    },
    move: (target, px) => {
      const pl = plot!;
      const x = pl.fromPx(px, 0)[0];
      if (target === "c") {
        c = Math.min(XR[1] - 0.05, Math.max(XR[0] + 0.05, x));
        for (const k of CRITICAL) if (Math.abs(px - pl.px(k, 0)[0]) < 8) c = k;
      } else {
        delta = Math.min(DELTA_MAX, Math.max(0.05, Math.abs(x - c)));
        input.value = String(delta);
        label();
      }
      env.redraw();
    },
  });
  const T = (t: string) => texHTML(env, t);
  const signed = (v: number, digits = 2) => fixed(v, digits).replace("−", "-");

  return () => {
    const s = env.scene;
    const fc = f(c), min = kind === "min";
    const best = largestDelta(c, kind);
    const inView = (x: number) => x >= XR[0] && x <= XR[1] && f(x) >= YR[0] && f(x) <= YR[1];
    const worst = worstFailure(c, kind, delta, best, inView) ?? worstFailure(c, kind, delta, best);
    const bad = delta > best.delta;
    const extremum = best.delta > 0;
    const name = `${best.delta >= 10 ? "global" : "local"} ${min ? "minimum" : "maximum"}`;

    const relation = min ? "\\geq" : "\\leq", opposite = min ? "<" : ">";
    showCalc(env, [
      `c = ${steadyTex(signed(c), "-0.00")}, \\quad f(c) = ${steadyTex(signed(fc, 3), "-0.000")}`,
      texColor(BAND_EDGE, `\\delta = ${steadyTex(fixed(delta, 2), "0.00")}`),
      bad && worst !== null
        ? texColor(FAILS, `f(${signed(worst)}) = ${signed(f(worst), 3)} ${opposite} f(c)`)
        : texColor(HOLDS, `f(x) ${relation} f(c) \\text{ for } \\abs{x - c} < \\delta`),
    ], "top-left");
    const every = T(`\\abs{x - c} < \\delta`), d = T(`\\delta = ${fixed(delta, 2)}`);
    let text: string;
    if (!bad) {
      text = `Every ${T("x")} such that ${every} has ${T(`f(x) ${relation} f(c)`)}, so ${d} works`
        + (best.delta >= 10 ? `, and so does every larger ${T("\\delta")}: ${T("f(c)")} is a global ${min ? "minimum" : "maximum"}.` : `: ${T("f(c)")} is a local ${min ? "minimum" : "maximum"}.`);
    } else if (extremum) {
      text = `Some ${T("x")} such that ${every} has ${T(`f(x) ${opposite} f(c)`)}, so ${d} is too large. `
        + `Every ${T(`\\delta \\leq ${fixed(Math.floor(best.delta * 100) / 100, 2)}`)} works, so ${T("f(c)")} is a ${name}.`;
    } else {
      text = `Some ${T("x")} such that ${every} has ${T(`f(x) ${opposite} f(c)`)}, and the same holds for every ${T("\\delta > 0")}, `
        + `so ${T("f(c)")} is not a local ${min ? "minimum" : "maximum"}.`;
    }
    showReadout(env, text, "bottom-left", { accent: !bad ? BAND_EDGE : FAILS });
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const pl = new Plot2D(s, canvasRect(s, 4, env.calc), XR, YR);
    plot = pl;
    const [x0, x1] = XR, [, y1] = YR, lo = c - delta, hi = c + delta;
    // The band reaches down to the open interval near the bottom, leaving room below it for the interval's labels.
    const r = pl.rect;
    yLine = r.y + r.h - s.px(15) * 2.2;
    const yBand = pl.fromPx(0, yLine)[1];
    pl.clipped(() => pl.polygon([[lo, yBand], [hi, yBand], [hi, y1], [lo, y1]], BAND));
    pl.axes({ xStep: 1, yStep: 2, names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }] });
    pl.clipped(() => {
      for (const x of [lo, hi]) pl.path([[x, yBand], [x, y1]], BAND_EDGE, 1.25, [], true);
      pl.path([[x0, fc], [x1, fc]], INK, 1.25, [6, 4], true);
      const samples = (from: number, to: number) => Array.from({ length: 401 }, (_, i) => from + ((to - from) * i) / 400);
      pl.path(samples(x0, x1).map(x => [x, f(x)] as [number, number]), CURVE, 2, [], true);
      // Over the band: blue, with orange over each run of x that fails (each run reaching to the next sample on each side).
      const band = samples(Math.max(lo, x0 - 0.1), Math.min(hi, x1 + 0.1));
      pl.path(band.map(x => [x, f(x)] as [number, number]), HOLDS, 3.5);
      let run: [number, number][] = [];
      band.forEach((x, i) => {
        if (fails(c, kind, x)) {
          if (run.length === 0 && i > 0) run.push([band[i - 1], f(band[i - 1])]);
          run.push([x, f(x)]);
        } else if (run.length) {
          run.push([x, f(x)]);
          pl.path(run, FAILS, 3.5);
          run = [];
        }
      });
      if (run.length) pl.path(run, FAILS, 3.5);
    });
    // The neighborhood as an open interval near the bottom, with c marked and δ over the half from c to c + δ.
    const [cx] = pl.px(c, 0), [lx] = pl.px(lo, 0), [hx] = pl.px(hi, 0);
    const ctx = s.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();
    ctx.strokeStyle = BAND_EDGE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, yLine);
    ctx.lineTo(hx, yLine);
    ctx.stroke();
    ctx.lineWidth = 2;
    for (const x of [lx, hx]) {
      ctx.beginPath();
      ctx.arc(x, yLine, END, 0, 2 * Math.PI);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(cx, yLine - 6);
    ctx.lineTo(cx, yLine + 6);
    ctx.stroke();
    ctx.restore();
    s.avoidSegment(Math.max(lx, r.x), yLine, Math.min(hx, r.x + r.w), yLine);
    const font = `${s.px(15)}px serif`;
    const gap = 6;
    const visible = (x: number) => x >= r.x && x <= r.x + r.w;
    s.labelAway({ text: "c", tex: "c" }, [[cx, yLine + 6, 0, 1]], INK, font, gap);
    // Below the ends, unless the interval is too short for three labels under it; then beside them, outside it.
    const narrow = hx - lx < s.px(15) * 7;
    const end = (x: number, side: number): [number, number, number, number][] =>
      narrow ? [[x + side * END, yLine, side, 0]] : [[x, yLine + END, 0, 1], [x + side * END, yLine, side, 0]];
    if (visible(lx)) s.labelAway({ text: "c − δ", tex: "c - \\delta" }, end(lx, -1), BAND_EDGE, font, gap);
    if (visible(hx)) s.labelAway({ text: "c + δ", tex: "c + \\delta" }, end(hx, 1), BAND_EDGE, font, gap);
    const right = Math.min(hx, r.x + r.w);
    if (right - cx > s.px(15) * 1.5) s.labelAway({ text: "δ", tex: "\\delta" }, [[(cx + right) / 2, yLine - 1.5, 0, -1]], BAND_EDGE, font, 3);
    pl.dot(c, fc, 6, INK);
    // f(c) names the dashed line, at one of its ends, above or below it, wherever it is clear of the graph.
    const [ex, ey] = pl.px(x0, fc), [fx] = pl.px(x1, fc);
    s.labelAway({ text: "f(c)", tex: "f(c)" },
      [[ex + 2, ey, 0.5, -1], [ex + 2, ey, 0.5, 1], [fx - 2, ey, -0.5, -1], [fx - 2, ey, -0.5, 1]], INK, font, 4);
    if (bad && worst !== null && inView(worst)) {
      pl.dot(worst, f(worst), 5.5, FAILS);
      pl.pointLabel({ text: "f(x)", tex: "f(x)" }, worst, f(worst), FAILS, 5.5);
    }
    s.finish();
  };
};
