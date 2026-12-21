// ╭───────────────────────────────────────────────────────────────╮
// │   Expected values that the reader shapes: bars of P(X = k),     │
// │   or a density f and the area under x f(x)                      │
// ╰───────────────────────────────────────────────────────────────╯
// Two widgets.
//
// expected-value-bars: the probabilities P(X = k) of a random variable X as bars, which the reader drags up and down
// (from anywhere in a bar's column). A click on a bar, or the left and right arrow keys, choose the bar in color, which
// the up and down arrow keys move a tenth at a time. The other bars shrink or grow in proportion, so that the
// probabilities still add up to 1: each drag scales the other bars from their heights when it began, so a bar dragged
// back returns everything to where it was, and the numbers never jitter. The probabilities are whole hundredths. A
// dashed line, on a fulcrum, marks the expected value E[X], where the bars would balance, and a box below the bars works
// out E[X] from the table of values and probabilities, with the term of the chosen bar in its color.
//
// expected-value-density: a probability density f on [0, 4], a smooth curve with a handle at each whole number, which
// the reader drags up and down (from anywhere near it); the rest of the curve moves so that the area under f stays 1.
// Below it, the graph of x f(x), with the area under it, E[X] = ∫ x f(x) dx, shaded and labeled; a dashed line on a
// fulcrum marks E[X] under the graph of f, where it would balance.
//
// Params of expected-value-bars (all optional):
//   values:         the values k (default [1, 2, 3, 4, 5, 6]).
//   probabilities:  their probabilities at the start, rounded to hundredths (default [0.05, 0.1, 0.2, 0.3, 0.25, 0.1]).
//   k:              the value whose bar is in color at the start (default: the most likely value).
// Params of expected-value-density (all optional):
//   weights:        the heights of the five bumps that make up the curve at the start (default [0.3, 1, 0.8, 0.45, 0.2]).

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO, tickLabel } from "../common/scene3d";
import { avoidDot, avoidPath, begin2D, clamp } from "./kit";
import { AXIS_COLOR, Plot2D, canvasRect } from "./plot2d";
import { Widget, fixed, showCalc, showInstruction, texColor } from "./widget";

/** How many hundredths an up or down arrow key moves the chosen bar. */
const KEY_STEP = 10;
const BAR = OKABE_ITO.blue, CHOSEN = OKABE_ITO.vermillion, MEAN = OKABE_ITO.bluishGreen;

// ⋘──────── Bars ────────⋙

/**
 * The probabilities (in hundredths, adding up to `total`) after bar j is set to about v hundredths: each other bar is
 * its height in `start` (when the drag began) scaled so that the others add up to what is left, rounded; bar j takes up
 * the rounding, so that the total is exact. (Rounding a scaled height is monotone in v, so while bar j moves one way,
 * no other bar moves back and forth.) When the other bars started at 0, they share what is left equally.
 */
export function renormalize(start: number[], j: number, v: number, total = 100): number[] {
  const target = clamp(Math.round(v), 0, total), rest = total - target, n = start.length - 1;
  const sum = start.reduce((acc, u, i) => acc + (i === j ? 0 : u), 0);
  const out = start.map((u, i) => (i === j ? 0 : Math.round(sum > 0 ? (u * rest) / sum : rest / n)));
  out[j] = total - out.reduce((a, b) => a + b, 0);
  // Rounding up can leave bar j a little below 0: take the difference from the tallest other bars.
  while (out[j] < 0) {
    const i = out.reduce((best, u, k) => (k !== j && u > out[best] ? k : best), j === 0 ? 1 : 0);
    out[i]--;
    out[j]++;
  }
  return out;
}

/**
 * The probabilities (in hundredths, adding up to `total`) after bar j moves one hundredth up (step 1) or down (step −1)
 * from `us`, for the arrow keys: the hundredth comes from (or goes to) the other bar furthest above (or below) its share
 * of the rest in proportion to `start`, where the bars were when the keys began moving bar j. Only that one other bar
 * changes, so each press moves bar j by exactly one hundredth and no other bar moves back and forth. `us` itself when
 * bar j can't move that way.
 */
export function nudge(start: number[], us: number[], j: number, step: 1 | -1, total = 100): number[] {
  const target = us[j] + step;
  if (target < 0 || target > total) return us;
  const rest = total - target, n = us.length - 1;
  const sum = start.reduce((acc, u, i) => acc + (i === j ? 0 : u), 0);
  const excess = (i: number) => us[i] - (sum > 0 ? (start[i] * rest) / sum : rest / n);
  let pick = -1;
  us.forEach((u, i) => {
    if (i === j || (step > 0 && u === 0)) return;
    if (pick < 0 || (step > 0 ? excess(i) > excess(pick) : excess(i) < excess(pick))) pick = i;
  });
  if (pick < 0) return us;
  const out = [...us];
  out[j] = target;
  out[pick] -= step;
  return out;
}

/** Probabilities rounded to whole hundredths that add up to 100 (the largest gets the difference). */
export function toHundredths(ps: number[]): number[] {
  const out = ps.map(p => Math.max(0, Math.round(p * 100)));
  const diff = 100 - out.reduce((a, b) => a + b, 0);
  out[out.indexOf(Math.max(...out))] += diff;
  return out;
}

/** E[X] = Σ k P(X = k), with the probabilities in hundredths. */
export const expectedFromHundredths = (ks: number[], us: number[]) => ks.reduce((acc, k, i) => acc + k * us[i], 0) / 100;

/** The table of values and probabilities, and the sum that works out E[X], in TeX, with the column and term of `chosen` in `color`, and E[X] and its value in `meanColor`. */
export function barsCalc(ks: number[], us: number[], chosen: number, color: (tex: string) => string, meanColor: (tex: string) => string = t => t): string[] {
  const p = (u: number) => fixed(u / 100);
  const mark = (i: number, tex: string) => (i === chosen ? color(tex) : tex);
  const table = `\\begin{array}{r|${"c".repeat(ks.length)}} k & ${ks.map((k, i) => mark(i, String(k))).join(" & ")} \\\\ \\hline `
    + `P(X = k) & ${us.map((u, i) => mark(i, p(u))).join(" & ")} \\end{array}`;
  const terms = ks.map((k, i) => mark(i, `${k}(${p(us[i])})`)).join(" + ");
  return [table, `${meanColor("\\mathbb{E}[X]")} = ${terms}`, `\\phantom{\\mathbb{E}[X]} = ${meanColor(fixed(expectedFromHundredths(ks, us)))}`];
}

/** A dashed line at x = m up to `top`, on a small triangle under the axis (a fulcrum), with its label. */
function fulcrum(p: Plot2D, m: number, top: number, label: { text: string; tex: string }): void {
  const s = p.scene, [bx, by] = p.px(m, 0), h = s.px(9);
  p.segment([m, 0], [m, top], MEAN, 2, [6, 4]);
  // Labels placed later keep clear of the line.
  avoidPath(s, [p.px(m, 0), p.px(m, top)]);
  const ctx = p.ctx;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx - h * 0.8, by + h);
  ctx.lineTo(bx + h * 0.8, by + h);
  ctx.closePath();
  ctx.fillStyle = MEAN;
  ctx.fill();
  avoidDot(s, bx, by + h / 2, h);
  const [tx, ty] = p.px(m, top);
  p.label(label, m, top, MEAN, [[tx, ty, 0, -1], [tx, ty, 1, 0], [tx, ty, -1, 0]], 4);
}

export const expectedValueBars: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "4 / 3";
  const params = env.params;
  const ks = Array.isArray(params.values) ? params.values.map(Number) : [1, 2, 3, 4, 5, 6];
  const given = Array.isArray(params.probabilities) ? params.probabilities.map(Number) : [0.05, 0.1, 0.2, 0.3, 0.25, 0.1];
  let us = toHundredths(ks.map((_, i) => given[i] ?? 0));
  const askedK = ks.indexOf(Number(params.k));
  let chosen = askedK >= 0 ? askedK : us.indexOf(Math.max(...us));
  let plot: Plot2D | null = null, dragged = false;
  /** The index of the bar whose column holds the canvas point (px, py), or −1. */
  const barAt = (px: number, py: number): number => {
    const p = plot;
    if (!p || py < p.rect.y - 4 || py > p.rect.y + p.rect.h + 6) return -1;
    const x = p.fromPx(px, py)[0];
    return ks.findIndex(k => Math.abs(k - x) <= 0.45);
  };
  // Up and down arrows move the chosen bar a tenth at a time (KEY_STEP hundredths, each by `nudge`), keeping the
  // others in proportion to where they were when the keys began moving it.
  let keyed: { j: number; start: number[] } | null = null;
  // A bar, grabbed anywhere in its column: it moves by as much as the pointer does. A click on a bar chooses it.
  enableDrag<{ j: number; start: number[]; y0: number }>(env.canvas, {
    pick: (px, py) => {
      const j = barAt(px, py);
      return j < 0 || !plot ? null : { j, start: [...us], y0: plot.fromPx(px, py)[1] };
    },
    move: (held, px, py) => {
      if (!plot) return;
      const y = plot.fromPx(px, py)[1];
      us = renormalize(held.start, held.j, held.start[held.j] + (y - held.y0) * 100);
      chosen = held.j;
      dragged = true;
      env.redraw();
    },
  });
  env.canvas.tabIndex = 0;
  env.canvas.addEventListener("pointerdown", e => {
    const r = env.canvas.getBoundingClientRect(), j = barAt(e.clientX - r.left, e.clientY - r.top);
    if (j < 0) return;
    // Keys work after a click (the drag's preventDefault keeps the canvas from taking focus by itself).
    env.canvas.focus({ preventScroll: true });
    keyed = null;
    if (j !== chosen) { chosen = j; env.redraw(); }
  });
  // Left and right arrows choose the bar beside the chosen one.
  env.canvas.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const next = clamp(chosen + (e.key === "ArrowLeft" ? -1 : 1), 0, ks.length - 1);
      if (next !== chosen) { chosen = next; keyed = null; env.redraw(); }
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (!keyed || keyed.j !== chosen) keyed = { j: chosen, start: [...us] };
      // A tenth per press (less at 0 and 1), a hundredth at a time.
      for (let i = 0; i < KEY_STEP; i++) us = nudge(keyed.start, us, chosen, e.key === "ArrowUp" ? 1 : -1);
      dragged = true;
      env.redraw();
    } else return;
    e.preventDefault();
  });

  return () => {
    // Space between the table of values and the calculation of E[X] below it.
    env.calc.classList.add("dict-figure__calc--spaced");
    showCalc(env, barsCalc(ks, us, chosen, t => texColor(CHOSEN, t), t => texColor(MEAN, t)), "bottom-left");
    showInstruction(env, dragged ? "" : "Drag a bar up or down.", "top-right");
    const s = begin2D(env), rect = canvasRect(s, 4, env.calc);
    // Room on the left for the probabilities, and below the axis for the values and the fulcrum.
    const tickFont = `${s.px(12)}px system-ui, sans-serif`;
    s.ctx.font = s.font(tickFont);
    const margin = s.ctx.measureText("0.8").width + 12, below = s.px(12) * 1.6 + s.px(9) + 6;
    const lo = Math.min(...ks), hi = Math.max(...ks);
    const p = (plot = new Plot2D(s, { x: rect.x + margin, y: rect.y + s.px(18), w: rect.w - margin - s.px(10), h: rect.h - below - s.px(18) }, [lo - 0.7, hi + 0.7], [0, 1]));
    const [x0, x1] = p.xRange;
    for (const t of [0.2, 0.4, 0.6, 0.8, 1]) {
      p.segment([x0, t], [x1, t], "rgba(90, 110, 140, 0.18)", 1);
      const [tx, ty] = p.px(x0, t);
      s.ctx.textBaseline = "middle";
      s.haloText(tickLabel(t, 0.2), tx - 6, ty, AXIS_COLOR, tickFont, "right");
    }
    p.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
    p.segment([x0, 0], [x0, 1], AXIS_COLOR, 1.5);
    // The values, below the fulcrum's height, so that it never covers one.
    for (const k of ks) {
      const [tx, ty] = p.px(k, 0);
      s.ctx.textBaseline = "top";
      s.haloText(String(k), tx, ty + s.px(9) + 4, AXIS_COLOR, tickFont);
    }
    s.ctx.textBaseline = "alphabetic";
    const half = 0.35;
    ks.forEach((k, i) => {
      const y = us[i] / 100;
      p.polygon([[k - half, 0], [k + half, 0], [k + half, y], [k - half, y]], i === chosen ? CHOSEN : BAR);
      const [bx, by] = p.px(k, y);
      avoidPath(s, [[bx - 20, by], [bx + 20, by]]);
    });
    const [nx, ny] = p.px(x0, 1);
    s.labelAway({ text: "P(X = k)", tex: "P(X = k)" }, [[nx, ny, 1, 0.35]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    const [ex, ey] = p.px(x1, 0);
    s.labelAway({ text: "k", tex: "k" }, [[ex, ey, -0.7, -0.9]], AXIS_COLOR, `italic ${s.px(15)}px serif`, 4);
    // The line's top stays clear of the hint in the top corner.
    const m = expectedFromHundredths(ks, us);
    fulcrum(p, m, 0.76, { text: `E[X] = ${fixed(m)}`, tex: `\\mathbb{E}[X] = ${fixed(m)}` });
    // The chosen bar's probability, above it, clear of the line at E[X] (or beside its top, when there is no room above).
    {
      const k = ks[chosen], u = us[chosen], [cx, cy] = p.px(k, u / 100), halfPx = p.px(k + half, 0)[0] - cx;
      const text = `P(X = ${k}) = ${fixed(u / 100)}`;
      p.label({ text, tex: text }, k, u / 100, CHOSEN, [[cx, cy, 0, -1], [cx, cy, 1, -1], [cx, cy, -1, -1], [cx + halfPx, cy, 1, 0], [cx - halfPx, cy, -1, 0]], 4);
    }
    s.finish();
  };
};

// ⋘──────── A density ────────⋙

export const DOMAIN: [number, number] = [0, 4];
const KNOTS = [0, 1, 2, 3, 4], WIDTH = 0.55, F_TOP = 1, F_MAX = 0.95, MIN_WEIGHT = 0.01;
const bump = (i: number, x: number) => (x < DOMAIN[0] || x > DOMAIN[1] ? 0 : Math.exp(-((x - KNOTS[i]) ** 2) / (2 * WIDTH * WIDTH)));

/** ∫ g over the domain, by Simpson's rule with 400 pieces. */
export function integrate(g: (x: number) => number, [a, b]: [number, number] = DOMAIN, n = 400): number {
  const h = (b - a) / n;
  let sum = g(a) + g(b);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * g(a + i * h);
  return (sum * h) / 3;
}

// The area under each bump, and the integral of x times it.
const AREAS = KNOTS.map((_, i) => integrate(x => bump(i, x)));
const MOMENTS = KNOTS.map((_, i) => integrate(x => x * bump(i, x)));

/** The density whose shape is the sum of the bumps with the weights hs: f(x) = Σ hᵢ bᵢ(x) / Σ hᵢ ∫ bᵢ. */
export function density(hs: number[]): (x: number) => number {
  const z = hs.reduce((acc, h, i) => acc + h * AREAS[i], 0);
  return x => hs.reduce((acc, h, i) => acc + h * bump(i, x), 0) / z;
}

/** E[X] = ∫ x f(x) dx for the density with the weights hs. */
export const meanOf = (hs: number[]) => hs.reduce((acc, h, i) => acc + h * MOMENTS[i], 0) / hs.reduce((acc, h, i) => acc + h * AREAS[i], 0);

/**
 * The weights with weight j changed so that f(knot j) = y (the other weights stay), with y kept where some weight
 * j ≥ MIN_WEIGHT reaches it and at most F_MAX. f(knot j) = (a + hⱼ)/(z + cⱼ hⱼ), where a and z come from the other
 * bumps, so hⱼ = (y z − a)/(1 − y cⱼ).
 */
export function setHeight(hs: number[], j: number, y: number): number[] {
  const x = KNOTS[j], c = AREAS[j];
  const a = hs.reduce((acc, h, i) => acc + (i === j ? 0 : h * bump(i, x)), 0);
  const z = hs.reduce((acc, h, i) => acc + (i === j ? 0 : h * AREAS[i]), 0);
  const lowest = (a + MIN_WEIGHT) / (z + c * MIN_WEIGHT), highest = Math.min(F_MAX, 0.999 / c);
  const target = clamp(y, lowest, Math.max(lowest, highest));
  const out = [...hs];
  out[j] = Math.max(MIN_WEIGHT, (target * z - a) / (1 - target * c));
  return out;
}

export const expectedValueDensity: Widget = env => {
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = "1 / 1";
  const given = Array.isArray(env.params.weights) ? env.params.weights.map(Number) : [0.3, 1, 0.8, 0.45, 0.2];
  let hs = KNOTS.map((_, i) => Math.max(MIN_WEIGHT, given[i] ?? 0.5));
  let upper: Plot2D | null = null, dragged = false;
  // The lower plot's top: it grows when x f(x) needs more room, and never shrinks during a drag, so the plot doesn't
  // rescale back and forth.
  let lowerTop = 1.5;
  const fitLower = (shrink: boolean) => {
    const f = density(hs);
    let top = 0;
    for (let k = 0; k <= 200; k++) { const x = DOMAIN[0] + ((DOMAIN[1] - DOMAIN[0]) * k) / 200; top = Math.max(top, x * f(x)); }
    const want = Math.max(1, Math.ceil((top * 1.15) / 0.5) * 0.5);
    lowerTop = shrink ? want : Math.max(lowerTop, want);
  };
  fitLower(true);
  // The curve, near the handle at a whole number: it moves up and down with the pointer.
  enableDrag<{ j: number; start: number[]; y0: number; f0: number }>(env.canvas, {
    pick: (px, py) => {
      const p = upper;
      if (!p) return null;
      const [x, y] = p.fromPx(px, py), j = KNOTS.findIndex(k => Math.abs(k - x) <= 0.35);
      if (j < 0 || py < p.rect.y - 4 || py > p.rect.y + p.rect.h + 6) return null;
      return { j, start: [...hs], y0: y, f0: density(hs)(KNOTS[j]) };
    },
    move: (held, px, py) => {
      if (!upper) return;
      const y = upper.fromPx(px, py)[1];
      hs = setHeight(held.start, held.j, held.f0 + (y - held.y0));
      fitLower(false);
      dragged = true;
      env.redraw();
    },
    end: () => { fitLower(true); env.redraw(); },
  });

  return () => {
    showInstruction(env, dragged ? "" : "Drag the curve up or down.", "top-right");
    const s = begin2D(env), rect = canvasRect(s, 4);
    const f = density(hs), m = meanOf(hs);
    const gap = s.px(22), h1 = (rect.h - gap) * 0.55;
    const xr: [number, number] = [-0.35, 4.45];
    const p = (upper = new Plot2D(s, { x: rect.x, y: rect.y, w: rect.w, h: h1 }, xr, [-0.12, F_TOP]));
    const q = new Plot2D(s, { x: rect.x, y: rect.y + h1 + gap, w: rect.w, h: rect.h - h1 - gap }, xr, [-0.12 * lowerTop, lowerTop]);
    p.axes({ names: [{ text: "x", tex: "x" }, { text: "f(x)", tex: "f(x)" }], xStep: 1, clearOf: [m] });
    q.axes({ names: [{ text: "x", tex: "x" }, { text: "x f(x)", tex: "x f(x)" }], xStep: 1 });
    const n = 240, along = (g: (x: number) => number): [number, number][] =>
      Array.from({ length: n + 1 }, (_, k) => { const x = DOMAIN[0] + ((DOMAIN[1] - DOMAIN[0]) * k) / n; return [x, g(x)]; });
    // f, with its area, which is 1.
    const fPts = along(f);
    p.polygon([[DOMAIN[0], 0], ...fPts, [DOMAIN[1], 0]], "rgba(0, 114, 178, 0.12)");
    p.path(fPts, BAR, 2.5);
    avoidPath(s, fPts.filter((_, k) => k % 8 === 0).map(pt => p.px(...pt)));
    // "area = 1" inside the area, where f is tallest away from the fulcrum's line.
    const spots = [0.5, 1, 1.5, 2, 2.5, 3, 3.5].filter(x => Math.abs(x - m) >= 0.75);
    const xa = spots.reduce((best, x) => (f(x) > f(best) ? x : best), spots[0]);
    const [ax, ay] = p.px(xa, f(xa) / 2);
    p.label({ text: "area 1", tex: "\\text{area} = 1" }, xa, f(xa) / 2, BAR, [[ax, ay, 0, 0], [...p.px(xa, f(xa)), 0, -1] as [number, number, number, number]], 0);
    fulcrum(p, m, F_TOP * 0.88, { text: `E[X] = ${fixed(m)}`, tex: `\\mathbb{E}[X] = ${fixed(m)}` });
    for (const k of KNOTS) {
      p.dot(k, f(k), 6.5, BAR);
      avoidDot(s, ...p.px(k, f(k)), 6.5);
    }
    // x f(x), with its area, which is E[X].
    const gPts = along(x => x * f(x));
    q.polygon([[DOMAIN[0], 0], ...gPts, [DOMAIN[1], 0]], "rgba(0, 158, 115, 0.2)");
    q.path(gPts, MEAN, 2.5);
    avoidPath(s, gPts.filter((_, k) => k % 8 === 0).map(pt => q.px(...pt)));
    // The label in the area, at its widest part.
    const xm = gPts.reduce((best, pt) => (pt[1] > best[1] ? pt : best), gPts[0])[0];
    const [lx, ly] = q.px(xm, (xm * f(xm)) / 2);
    q.label({ text: `E[X] = ${fixed(m)}`, tex: `\\mathbb{E}[X] = \\text{area} = ${fixed(m)}` }, xm, 0, MEAN, [[lx, ly, 0, 0], [lx, ly, 0, -1]], 0);
    s.finish();
  };
};
