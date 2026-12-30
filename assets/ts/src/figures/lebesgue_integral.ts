// ╭───────────────────────────────────────────────────────────────╮
// │      The Lebesgue integral, from simple functions below f       │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function f ≥ 0 and of a simple function s ≤ f with the values c_1, …, c_n. One value c_k is chosen, in
// orange, with its set A_k marked on the x-axis, which can have several pieces, and the area c_k μ(A_k) above it. The
// reader chooses f and the number n of values, drags the values up and down at the right edge, and chooses c_k by
// dragging a value or by pressing on the plot. A box below the plot adds up the integral of s, under the integral of f.
//
// Params (all optional):
//   fn:  a key of LEBESGUE in ./lebesgue_integral_math.ts at the start (default "sine-squared", or the first of `functions`).
//   n:   the number of values at the start (default 4).
//   functions: the keys of LEBESGUE to choose from (default: all of them), such as only the monotonic functions, for
//        which each A_k is an interval.

import { enableDrag } from "../common/drag_points";
import { OKABE_ITO } from "../common/scene3d";
import { fitHeight } from "./animation";
import { CHOSEN, LEBESGUE, LebesgueFn, LebesgueName, Piece, lebesgueLines, lebesgueNames, measures, moveValue, pieces } from "./lebesgue_integral_math";
import { INK, addMathSlider, clamp, roundTo } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D } from "./plot2d";
import { Widget, addChoices, addControlGroup, controlsAbove, fixed, mathLabel, showCalc, showKey, texColor, texHTML } from "./widget";

const N_MAX = 40;

export const lebesgueIntegral: Widget = env => {
  const names = lebesgueNames(env.params.functions);
  const first = (env.params.fn ?? (names.includes("sine-squared") ? "sine-squared" : names[0])) as LebesgueName;
  let g: LebesgueFn = LEBESGUE[first];
  let n = Number(env.params.n ?? 4), c = g.values(n), chosen = Math.floor(n / 2);
  let plot: Plot2D | null = null;
  // Kept until f or the values change.
  let parts: Piece[] = [], mu: number[] = [];
  /** Keeps the chosen value where the plot shows it. */
  const inView = () => { while (chosen > 0 && c[chosen] > g.top) chosen--; };
  const update = () => { parts = pieces(g, c); mu = measures(c, parts); env.redraw(); };
  update();

  // ⋘──────── The settings ────────⋙
  controlsAbove(env);
  const row = addChoices(env, "", names.map(q => [q, mathLabel(`\\displaystyle ${LEBESGUE[q].tex}, \\; ${LEBESGUE[q].domain}`)] as [LebesgueName, string]),
    first, q => { g = LEBESGUE[q]; c = g.values(n); inView(); update(); });
  row.classList.add("dict-figure__choices--full-size");
  row.querySelector(".dict-figure__choices-label")?.remove();
  row.removeAttribute("aria-labelledby");
  addControlGroup(env, `Function ${mathLabel("f(x)")}`).append(row);
  const slider = addMathSlider(env, v => `n = ${v}`, { min: 1, max: N_MAX, step: 1, value: n }, v => {
    // The chosen value stays about as high among the others.
    chosen = clamp(Math.round(((chosen + 0.5) / n) * v - 0.5), 0, v - 1);
    n = v;
    c = g.values(n);
    inView();
    update();
  });
  slider.setAttribute("aria-label", "Number of values n of the simple function s");
  addControlGroup(env, `Number of values of the simple function ${mathLabel("s(x)")}`).append(slider.closest("label")!);

  // ⋘──────── Dragging ────────⋙
  /** A value to drag up and down, or −1 to choose the value of s under the pointer. */
  const choose = (px: number) => {
    const x = clamp(plot!.fromPx(px, 0)[0], g.from, g.to), k = parts.find(p => x <= p.x1)?.k ?? -1;
    if (k >= 0) chosen = k;
    env.redraw();
  };
  enableDrag<number>(env.canvas, {
    pick: (px, py) => {
      if (!plot) return null;
      const { x, y, w, h } = plot.rect;
      if (py < y - 12 || py > y + h + 12 || px < x) return null;
      if (px < x + w - 14) return -1;
      const near = c.map((value, k) => ({ k, d: Math.abs(plot!.px(0, value)[1] - py) })).sort((a, b) => a.d - b.d)[0];
      return near.d <= 14 ? near.k : null;
    },
    start: (k, px) => { if (k < 0) choose(px); else { chosen = k; env.redraw(); } },
    move: (k, px, py) => {
      if (k < 0) { choose(px); return; }
      c = moveValue(c, k, roundTo(plot!.fromPx(0, py)[1], 0.01), g.top);
      update();
    },
  });

  // ⋘──────── Drawing ────────⋙
  return () => {
    showCalc(env, lebesgueLines(g, c, mu, chosen), "bottom-left");
    // The key, in a row above the plot.
    showKey(env, [
      { line: "solid", color: OKABE_ITO.blue, label: texHTML(env, "f(x)") },
      { line: "solid", color: INK, label: texHTML(env, "s(x)") },
      { line: "solid", color: CHOSEN, label: texHTML(env, texColor(CHOSEN, `\\mu(A_{${chosen + 1}}) = ${fixed(mu[chosen])}`)) },
    ], "top-left");
    env.key.classList.add("dict-figure__key--row");

    const s = env.scene;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The canvas is as tall as the key, the plot (with room above it for "Drag"), and the box of calculations below it.
    const text = s.px(15), small = s.px(12), top = env.key.offsetTop + env.key.offsetHeight + text * 1.7, h = clamp(s.width * 0.42, 170, 290), below = small * 2.4;
    if (fitHeight(env, s.width, top + h + below + (env.calc.hidden ? 0 : env.calc.offsetHeight + 14), s.height)) { env.redraw(); return; }
    // To the right of the plot, there is room for the values' names.
    const x = small * 2.4, p = new Plot2D(s, { x, y: top, w: s.width - x - text * 5.9, h }, [0, g.to], [0, g.top]), r = p.rect;
    plot = p;
    const ctx = s.ctx, tickFont = `${small}px system-ui, sans-serif`, serif = `${text}px serif`;
    const write = (words: string, px: number, py: number, color: string, align: CanvasTextAlign = "center") => {
      ctx.textBaseline = "middle";
      s.haloText(words, px, py, color, tickFont, align);
      ctx.textBaseline = "alphabetic";
    };
    /** TeX with its left end at (px, py). */
    const tex = (code: string, px: number, py: number, color: string) => s.labelAway({ text: code, tex: code }, [[px, py, 1, 0]], color, serif, 0);

    // The grid, and the ticks.
    for (let k = 1; k * g.yStep < g.top; k++) {
      const y = Number((k * g.yStep).toFixed(2));
      p.segment([0, y], [g.to, y], GRID_COLOR, 1);
      write(String(y), r.x - 5, p.px(0, y)[1], AXIS_COLOR, "right");
    }
    for (let k = 0; k * g.xStep <= g.to + 1e-9; k++) {
      const q = Number((k * g.xStep).toFixed(2)), [px] = p.px(q, 0);
      p.segment([q, 0], [q, g.top], GRID_COLOR, 1);
      write(String(q), px, r.y + r.h + small * 1.1, AXIS_COLOR);
    }
    tex("x", r.x + r.w + 12, r.y + r.h + small * 1.3, AXIS_COLOR);

    // The area under s, with the part above A_k in orange.
    p.clipped(() => {
      for (const { x0, x1, k } of parts) {
        if (k < 0) continue;
        p.polygon([[x0, 0], [x0, c[k]], [x1, c[k]], [x1, 0]], k === chosen ? "rgba(213, 94, 0, 0.35)" : "rgba(47, 53, 66, 0.12)");
      }
      p.segment([0, c[chosen]], [g.to, c[chosen]], CHOSEN, 1.25, [4, 4]);
      // More points near the left end, where 1/√x is steepest.
      p.path(Array.from({ length: 401 }, (_, i) => { const q = g.from + (g.to - g.from) * Math.max(i / 400, 0.02) ** 2; return [q, g.f(q)] as [number, number]; }), OKABE_ITO.blue, 2.5);
      parts.forEach(({ x0, x1, k }, i) => {
        const y = k < 0 ? 0 : c[k];
        if (i) p.segment([x0, parts[i - 1].k < 0 ? 0 : c[parts[i - 1].k]], [x0, y], "rgba(47, 53, 66, 0.4)", 1);
        p.segment([x0, y], [x1, y], k === chosen ? CHOSEN : INK, 3);
      });
    });
    p.segment([0, 0], [g.to, 0], AXIS_COLOR, 1.5);
    p.segment([0, 0], [0, g.top], AXIS_COLOR, 1.5);
    // The set A_k, on the axis.
    for (const { x0, x1, k } of parts) if (k === chosen) p.segment([x0, 0], [x1, 0], CHOSEN, 7);

    // The values, at the right edge, each with its name where there is room beside the chosen one's.
    const taken: number[] = [];
    [chosen, ...c.map((_, k) => k).filter(k => k !== chosen)].forEach(k => {
      const [px, py] = p.px(g.to, c[k]), color = k === chosen ? CHOSEN : INK;
      if (c[k] > g.top) return;
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(px, py, k === chosen ? 7 : n > 12 ? 3 : 5, 0, 2 * Math.PI); ctx.fill();
      if (taken.some(y => Math.abs(y - py) < text * 1.25)) return;
      taken.push(py);
      tex(`c_{${k + 1}} = ${fixed(c[k])}`, px + 12, py, color);
    });
    write("↕ Drag", r.x + r.w + 12, r.y - text * 0.9, AXIS_COLOR, "left");
    s.finish();
  };
};
