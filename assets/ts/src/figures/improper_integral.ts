// ╭───────────────────────────────────────────────────────────────╮
// │           An improper integral as a limit of integrals          │
// ╰───────────────────────────────────────────────────────────────╯
// Two plots, one above the other, with the same horizontal axis:
//   1. The integrand f, with the area between the fixed endpoint a and t shaded: blue above the axis, and orange below it,
//      where the area counts as negative.
//   2. The integral between a and t, as a function of t, with a column at t. If the integral has a limit, a dashed line
//      shows it.
// The endpoint t goes to ∞, or down to 0 for a function that is unbounded near 0. The reader drags t in either plot, or
// presses "Sweep". As t nears the right end of the axis, the axis grows, during a sweep or while the reader holds t there
// (and shrinks back while they hold t near the left end). At the end of the sweep, the figure shows the limit itself:
// t → ∞ (or t → 0⁺). A box below the plots gives the integral at t, the limit, and the improper integral, if it exists.
//
// Params (all optional):
//   fn:  a key of IMPROPER in ./improper_integral_math.ts at the start (default "one-over-x-squared").
//   t:   t at the start (default: a quarter of the way along the axis).

import { enableDrag } from "../common/drag_points";
import { DARK_RED } from "../common/scene3d";
import { fitHeight } from "./animation";
import { signPieces } from "./functions";
import {
  IMPROPER, Improper, ImproperName, PUSH, T_COLOR, T_MIN, improperLines, integralTex, integralTop, placeOf, pushedEnd, tAt, tText, tickStep,
} from "./improper_integral_math";
import { ABOVE, BELOW } from "./integral";
import { INK, clamp, roundTo } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D } from "./plot2d";
import { addSweep } from "./sweep";
import { Widget, addChoices, addControlGroup, controlsAbove, fixed, mathLabel, showCalc } from "./widget";

const SWEEP_SECONDS = 10, DOT = 7;
/** How many times larger the axis gets in each second that the reader holds t at its end. */
const GROWTH = 2.5;

export const improperIntegral: Widget = env => {
  let name = (env.params.fn ?? "one-over-x-squared") as ImproperName;
  let g: Improper = IMPROPER[name];
  let plots: { f: Plot2D; integral: Plot2D } | null = null;
  /** The right end of the axis of x and t, and t at the start. */
  let axisEnd = g.x[1];
  const firstT = () => 0.25 * g.x[1];

  // ⋘──────── The settings ────────⋙
  controlsAbove(env);
  const group = addControlGroup(env, `Function ${mathLabel("f(x)")}`);
  const label = (q: Improper) => mathLabel(`\\displaystyle ${q.tex}, \\; ${q.domain}`);
  const names = Object.keys(IMPROPER) as ImproperName[];
  const row = addChoices(env, "", names.map(q => [q, label(IMPROPER[q])] as [ImproperName, string]), name, q => {
    name = q;
    g = IMPROPER[q];
    axisEnd = g.x[1];
    sweeper.start(false);
    // Without a sweep, t stays where the function's shape can be seen.
    if (!sweeper.playing) sweeper.place = placeOf(g, firstT());
  });
  row.classList.add("dict-figure__choices--full-size");
  row.querySelector(".dict-figure__choices-label")?.remove();
  row.removeAttribute("aria-labelledby");
  group.append(row);
  const sweeper = addSweep(env, {
    begin: 0, finish: 1, speed: 1 / SWEEP_SECONDS, place: placeOf(g, Number(env.params.t ?? firstT())),
  });
  sweeper.button.addEventListener("click", () => { if (sweeper.place === 0) axisEnd = g.x[1]; });
  // On the line of the heading.
  row.before(sweeper.button);

  // ⋘──────── Dragging ────────⋙
  /** Where the reader holds t, in pixels, and when the axis last grew or shrank. */
  let held: number | null = null, last = 0;
  const moveTo = (px: number) => {
    if (!plots) return;
    held = px;
    sweeper.place = placeOf(g, roundTo(plots.f.fromPx(px, 0)[0], g.toward === "zero" ? 0.005 : 0.05));
    env.redraw();
  };
  /** While t is held near an end of the axis, the axis grows or shrinks, and t moves on with it. */
  const pushAxis = () => {
    const now = performance.now(), dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = 0;
    if (held === null || !plots || g.toward === "zero") return;
    const { x, w } = plots.f.rect, u = clamp((held - x) / w, 0, 1);
    const push = u > PUSH ? (u - PUSH) / (1 - PUSH) : u < 1 - PUSH && axisEnd > g.x[1] ? -(1 - u / (1 - PUSH)) : 0;
    if (push === 0 || (push > 0 && sweeper.place >= 1)) return;
    last = now;
    axisEnd = Math.max(g.x[1], axisEnd * GROWTH ** (push * dt));
    sweeper.place = placeOf(g, u * axisEnd);
    env.redraw();
  };
  enableDrag<"t">(env.canvas, {
    pick: (px, py) => {
      if (!plots) return null;
      const { x, w, y } = plots.f.rect, r = plots.integral.rect;
      return px >= x - 14 && px <= x + w + 14 && py >= y - 14 && py <= r.y + r.h + 24 ? "t" : null;
    },
    start: (_, px) => { sweeper.pause(); moveTo(px); },
    move: (_, px) => moveTo(px),
    end: () => { held = null; },
  });

  /** Points along the axis from x = `from` to `to`: closer together near `from` for a graph that is steepest there. */
  const along = (from: number, to: number, n = 1000) =>
    Array.from({ length: n + 1 }, (_, k) => from + (to - from) * (k / n) ** (g.y[0] < 0 ? 1 : 3));
  /** The graph of `y` between a and `to`. */
  const graph = (y: (x: number) => number, to: number) => along(g.toward === "zero" ? to : g.a, g.toward === "zero" ? g.a : to).map(q => [q, y(q)] as [number, number]);

  // ⋘──────── Drawing ────────⋙
  return () => {
    sweeper.advance();
    pushAxis();
    if (sweeper.playing || sweeper.place >= 1) axisEnd = pushedEnd(g, sweeper.place, axisEnd);
    const t = tAt(g, sweeper.place), atEnd = sweeper.place >= 1;
    showCalc(env, improperLines(g, t, atEnd), "bottom-left");

    const c = env.scene;
    c.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The canvas is as tall as its plots and the box of calculations below them.
    const text = c.px(15), small = c.px(12), header = text * 1.6, title = text * 2.3, ticks = small * 1.8, h = clamp(c.width * 0.22, 100, 145);
    const tops = [0, 1].map(i => 6 + (i + 1) * (header + title) + i * (h + ticks));
    const drawn = tops[1] + h + ticks + 4;
    if (fitHeight(env, c.width, drawn + (env.calc.hidden ? 0 : env.calc.offsetHeight + 14), c.height)) { env.redraw(); return; }

    const x = small * 2.4, w = c.width - x - 14, x0 = g.x[0], x1 = axisEnd;
    const xStep = g.toward === "zero" ? g.x[2] : tickStep(x1), top2 = integralTop(g, x1);
    const plot = (i: number, [y0, y1]: number[]) => new Plot2D(c, { x, y: tops[i], w, h }, [x0, x1], [y0, y1]);
    const f = plot(0, g.y), integral = plot(1, [g.out[0], top2]);
    plots = { f, integral };
    const ctx = c.ctx, tickFont = `${small}px system-ui, sans-serif`, bold = `bold ${text}px system-ui, sans-serif`, serif = `${text}px serif`;
    const write = (words: string, px: number, py: number, color: string, font: string, align: CanvasTextAlign = "center") => {
      ctx.textBaseline = "middle";
      c.haloText(words, px, py, color, font, align);
      ctx.textBaseline = "alphabetic";
    };
    /** A plot's title, grid, and axes, with the vertical axis at 0 and its ticks' labels along the left edge. */
    const axes = (pl: Plot2D, heading: string, variable: string, yStep: number) => {
      const { rect: r, yRange: [y0, y1] } = pl;
      c.labelAway({ text: heading, tex: heading }, [[r.x, r.y - title * 0.5, 1, 0]], INK, serif, 0);
      for (let k = Math.ceil(y0 / yStep); k * yStep < y1; k++) {
        const q = k * yStep;
        pl.segment([x0, q], [x1, q], GRID_COLOR, 1);
        if (q !== 0 || y0 < 0) write(String(Number(q.toFixed(2))).replace("-", "−"), r.x - 5, pl.px(0, q)[1], AXIS_COLOR, tickFont, "right");
      }
      pl.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
      pl.segment([0, y0], [0, y1], AXIS_COLOR, 1.5);
      const bottom = r.y + r.h + small * 0.95;
      for (let k = Math.ceil(x0 / xStep); k * xStep <= x1; k++) {
        const q = k * xStep, [px] = pl.px(q, 0);
        pl.segment([q, y0], [q, y1], GRID_COLOR, 1);
        if (px < r.x + r.w - text * 1.2) write(String(Number(q.toFixed(2))), px, bottom, AXIS_COLOR, tickFont);
      }
      c.labelAway({ text: variable, tex: variable }, [[r.x + r.w + 4, bottom, -1, 0]], AXIS_COLOR, serif, 0);
    };

    // 1. The integrand, and the area between a and t.
    axes(f, "f(x)", "x", g.y[2]);
    const [lo, hi] = [Math.min(g.a, t), Math.max(g.a, t)];
    f.clipped(() => {
      for (const piece of signPieces(g.f, lo, hi, Math.max(200, Math.ceil(10 * (hi - lo))))) {
        const from = piece.x0, to = piece.x1, n = Math.max(16, Math.ceil((600 * (to - from)) / (x1 - x0)));
        f.polygon([[from, 0], ...along(from, to, n).map(q => [q, g.f(q)] as [number, number]), [to, 0]], piece.sign > 0 ? ABOVE.fill : BELOW.fill);
      }
      // Where f is unbounded, its graph starts past the top of the plot.
      f.path(graph(g.f, g.toward === "zero" ? 0.01 : x1), ABOVE.text, 2.5);
    });
    f.dot(g.a, g.f(g.a), 4.5, ABOVE.text, !g.closed);
    const [tx] = f.px(t, 0), top = f.rect.y;
    f.segment([t, g.y[0]], [t, g.y[1]], T_COLOR, 2.5);
    ctx.fillStyle = T_COLOR; ctx.beginPath(); ctx.arc(tx, top, DOT, 0, 2 * Math.PI); ctx.fill();
    const flip = tx > x + w - text * 8.5, side = flip ? -1 : 1, named = atEnd ? (g.toward === "zero" ? "t → 0⁺" : "t → ∞") : `t = ${tText(g, t)}`;
    ctx.font = c.font(bold);
    // Clear of the plot's title, at the left.
    const start = flip ? tx - 13 : Math.max(tx + 13, x + text * 2.8);
    const beside = start + side * (5 + ctx.measureText(named.replace(/\d/g, "0")).width);
    write(named, start, top - text * 0.5, T_COLOR, bold, flip ? "right" : "left");
    // The hint goes only where it doesn't cover the plot's title.
    if (!flip || beside > x + text * 6) write("↔ Drag", beside, top - text * 0.5, AXIS_COLOR, tickFont, flip ? "right" : "left");

    // 2. The integral as a function of t: dark as far as t has come, and faint past it.
    axes(integral, integralTex(g, "t", "f(x)"), "t", top2 > 6 && g.toward === "infinity" ? 2 : g.out[2]);
    integral.path(graph(g.integral, g.toward === "zero" ? T_MIN : x1), "rgba(47, 53, 66, 0.28)", 2);
    // At the end, the column is as high as the limit, if there is one.
    const value = atEnd ? g.limit : g.integral(t), endless = value === Infinity;
    const [ix, iy] = integral.px(t, Math.min(value ?? 0, top2)), [, zeroY] = integral.px(t, 0);
    if (value !== null) { ctx.fillStyle = "rgba(47, 53, 66, 0.3)"; ctx.fillRect(ix - 6, iy, 12, zeroY - iy); }
    const finite = g.limit !== null && Number.isFinite(g.limit);
    if (finite) integral.segment([x0, g.limit!], [x1, g.limit!], INK, 1.5, [6, 4]);
    integral.path(graph(g.integral, t), INK, 2.5);
    // A line joins t in the two plots.
    ctx.strokeStyle = T_COLOR; ctx.lineWidth = 1.25; ctx.setLineDash([2, 4]);
    ctx.beginPath(); ctx.moveTo(tx, f.rect.y + h + ticks); ctx.lineTo(tx, iy); ctx.stroke(); ctx.setLineDash([]);
    if (finite) {
      const [, ly] = integral.px(0, g.limit!), tex = `\\text{limit} = ${g.limitTex.replace("\\frac{\\pi}{2}", "\\pi/2")}`;
      c.labelAway({ text: tex, tex }, [[x + w - 12, ly - text, -1, 0]], INK, serif, 0);
    }
    if (value !== null) integral.dot(t, Math.min(value, top2), DOT, endless ? DARK_RED : INK);
    // The value goes under the graph, on the side where the graph is higher; or above it, near the axis.
    const rising = g.toward === "infinity" && g.f(t) >= 0, right = tx < x + text * 3 ? g.toward === "infinity" : rising && tx < x + w - text * 3.5;
    const shown = value === null ? "no limit" : endless ? "∞" : fixed(value);
    write(shown, ix + (right ? 13 : -13), value === null ? integral.rect.y + h / 2 : zeroY - iy > text * 1.6 ? iy + text * 0.8 : iy - text * 0.9, value === null || endless ? DARK_RED : INK, bold, right ? "left" : "right");
    // The headers, over the line.
    ["Integrand", "Integral"].forEach((words, i) => write(words, x + w / 2, tops[i] - title - header * 0.45, INK, bold));
    c.finish();
  };
};
