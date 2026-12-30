// ╭───────────────────────────────────────────────────────────────╮
// │          The integral as the area under a graph (and sums)       │
// ╰───────────────────────────────────────────────────────────────╯
// The graph of a function with the region between the graph and the x-axis shaded from a to b,
// blue above the axis and orange below it, where the area counts as negative. The reader drags
// a and b along the x-axis. With `riemann`, the figure draws the rectangles of a Riemann sum
// instead, with buttons for the function, a slider for the number of subintervals, and a menu for the sample points above
// the graph, and the calculations below it. When the menu changes, the
// sample points slide along their subintervals to their new places (at once, for readers who prefer reduced motion),
// and the rectangles' heights and the sum change with them.
//
// Params (all optional):
//   fn:      a key of FUNCTIONS in ./functions.ts (default "half-plus-sine"). With `riemann`, a key of RIEMANN_FUNCTIONS,
//            the function chosen at the start.
//   riemann: whether to draw a Riemann sum (default false).
//   functions: with `riemann`, the keys of RIEMANN_FUNCTIONS to choose from (default: all of them), such as only the
//            continuous ones for a definition that assumes continuity.
//   a, b:    where the endpoints start (default: the function's own).

import { enableDrag } from "../common/drag_points";
import { DARK_RED, OKABE_ITO, Scene } from "../common/scene3d";
import { fitHeight } from "./animation";
import { FUNCTIONS, Tag, areaCentroid, integrate, integrateWithJumps, riemannChoices, riemannRects, riemannSum, sampleFraction, signPieces, smoothPieces } from "./functions";
import { clamp } from "./kit";
import { Plot2D, canvasRect } from "./plot2d";
import { FigureEnv, Widget, addChoices, addControlGroup, addSelect, addSlider, controlsAbove, fixed, it, HoverTips, mathLabel, showCalc, showInstruction, showKey, steadyFixedTex, steadyTex, texColor, texHTML, texNumber, showReadout } from "./widget";

export const CURVE = OKABE_ITO.blue;
export const ABOVE = { fill: "rgba(0, 114, 178, 0.22)", stroke: "rgba(0, 114, 178, 0.75)", text: OKABE_ITO.blue };
export const BELOW = { fill: "rgba(213, 94, 0, 0.22)", stroke: "rgba(213, 94, 0, 0.8)", text: OKABE_ITO.vermillion };
export const HANDLE = "#2f3542";

/** "∫ₐᵇ f(x) dx" in HTML, with the given limits. */
/** The font of the area written in a shaded region. */
export const AREA_FONT = (s: Scene) => `bold ${s.px(15)}px system-ui, sans-serif`;

// The ends x_k of a Riemann sum's subintervals, in the figure's ink, and its sample points t_k, in dark red (darker than
// the vermillion of the area below the axis, and the figure has no green), as are t_k and f(t_k) wherever they are
// written.
const ENDS = "#2f3542";
const SAMPLE = DARK_RED;
const tk = (k: string | number) => texColor(SAMPLE, `t_{${k}}`);
// The heights f(t_k), which the sample points on the graph mark, in the same color.
const ftk = (k: string | number) => texColor(SAMPLE, `f(t_{${k}})`);

export const integralHtml = (a: string, b: string, f = "f") =>
  `∫<sub>${a}</sub><sup>${b}</sup> ${it(f)}(${it("x")}) d${it("x")}`;

/**
 * Endpoints that the reader drags along the x-axis of a plot. Each stays in view, `order` keeps
 * them in order (a little apart), and an endpoint moves only to places that `allowed` accepts.
 */
export function dragEndpoints(
  env: FigureEnv, plot: () => Plot2D, ends: Record<string, number>, order: string[] = [],
  allowed: (x: number) => boolean = () => true,
): void {
  const keys = Object.keys(ends);
  enableDrag(env.canvas, {
    pick: (px, py) => {
      const p = plot();
      // Grab an endpoint anywhere on the vertical line through it.
      const r = p.rect;
      if (py < r.y || py > r.y + r.h + 8) return null;
      let best: string | null = null, bestD = 12;
      for (const k of keys) {
        const d = Math.abs(px - p.px(ends[k], 0)[0]);
        if (d < bestD) { bestD = d; best = k; }
      }
      return best;
    },
    move: (k, px) => {
      const p = plot();
      const [x0, x1] = p.xRange;
      const gap = (x1 - x0) / 60, margin = (x1 - x0) / 80;
      let x = Math.min(x1 - margin, Math.max(x0 + margin, p.fromPx(px, 0)[0]));
      const i = order.indexOf(k);
      if (i > 0) x = Math.max(x, ends[order[i - 1]] + gap);
      if (i >= 0 && i < order.length - 1) x = Math.min(x, ends[order[i + 1]] - gap);
      if (!allowed(x)) return;
      ends[k] = x;
      env.redraw();
    },
  });
}

/**
 * Draws an endpoint on the x-axis: a dot with its name below it (with its value, as in "a = 0.50", if `withValue`),
 * and a dashed line up to the graph.
 */
export function drawEndpoint(p: Plot2D, x: number, name: string, height: number, color = HANDLE, withValue = false): void {
  p.segment([x, 0], [x, height], color, 1.25, [4, 3]);
  p.dot(x, 0, 5, color);
  const [px, py] = p.px(x, 0);
  // Below the axis, or above it where the graph is below.
  const dirs: [number, number, number, number][] = height >= 0 ? [[px, py, 0, 1], [px, py, 0, -1]] : [[px, py, 0, -1], [px, py, 0, 1]];
  const label = withValue ? { text: `${name} = ${fixed(x)}`, tex: `${name} = ${texNumber(fixed(x))}` } : { text: name, tex: name };
  p.label(label, x, 0, color, dirs, 7);
}

export const integral: Widget = env => {
  const riemann = env.params.riemann === true;
  const choices: Record<string, { a: number; b: number }> = riemann ? riemannChoices(env.params.functions) : FUNCTIONS;
  const first = String(env.params.fn) in choices ? String(env.params.fn) : Object.keys(choices)[0];
  let named = FUNCTIONS[first];
  const ends = { a: Number(env.params.a ?? choices[first].a), b: Number(env.params.b ?? choices[first].b) };
  let n = 4;
  let tag: Tag = "midpoint";
  // How far along its subinterval each sample point is now (see sampleFraction), which moves smoothly to the menu's
  // choice.
  let along = sampleFraction(tag);
  let frame = 0;
  const moveSamples = (target: number) => {
    cancelAnimationFrame(frame);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { along = target; return; }
    const start = along, t0 = performance.now(), duration = 600;
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / duration);
      // Eased in and out, so that the points start and stop gently.
      along = start + (target - start) * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2);
      env.redraw();
      if (u < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  if (riemann) {
    controlsAbove(env);
    const row = addChoices(env, "", Object.keys(choices).map(k => [k, mathLabel(`\\displaystyle ${FUNCTIONS[k].tex.replace("\\tfrac", "\\frac")}`)] as [string, string]), first, k => {
      named = FUNCTIONS[k];
      Object.assign(ends, { a: choices[k].a, b: choices[k].b });
    });
    row.classList.add("dict-figure__choices--full-size");
    row.querySelector(".dict-figure__choices-label")?.remove();
    row.removeAttribute("aria-labelledby");
    addControlGroup(env, `Function ${mathLabel("f(x)")}`).append(row);
    const label = () => `Subintervals: ${mathLabel(`n = ${n}`)}`;
    const slider = addSlider(env, label(), { min: 1, max: 40, step: 1, value: n }, v => {
      n = v;
      slider.previousElementSibling!.innerHTML = label();
    });
    addSelect<Tag>(env, "Sample points", [["left", "Left endpoints"], ["midpoint", "Midpoints"], ["right", "Right endpoints"]], tag, v => {
      tag = v;
      moveSamples(sampleFraction(v));
    });
  }

  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, named.x, named.y);
  const tips = new HoverTips(env);
  dragEndpoints(env, () => plot, ends, ["a", "b"]);

  return () => {
    const s = env.scene, { f } = named;
    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    const rect = canvasRect(s, 4, env.calc, env.key);
    if (riemann) {
      // The canvas is as tall as the plot and the boxes above and below it.
      const h = clamp(s.width * 0.55, 220, 380);
      if (fitHeight(env, s.width, s.height - rect.h + h, s.height)) { env.redraw(); return; }
    }
    plot = new Plot2D(s, rect, named.x, named.y);
    const { a, b } = ends;
    // No tick labels where the labels of a and b go.
    plot.axes({ names: [{ text: "x", tex: "x" }, { text: "y", tex: "y" }], clearOf: [a, b] });

    const rects = riemann ? riemannRects(f, a, b, n, along) : [];
    plot.clipped(() => {
      if (riemann) {
        for (const r of rects) {
          const c = r.height >= 0 ? ABOVE : BELOW;
          plot.polygon([[r.x0, 0], [r.x0, r.height], [r.x1, r.height], [r.x1, 0]], c.fill, c.stroke, 1);
        }
      } else {
        for (const piece of signPieces(f, a, b)) plot.areaUnder(f, piece.x0, piece.x1, piece.sign > 0 ? ABOVE.fill : BELOW.fill);
      }
      for (const [x0, x1] of smoothPieces(...named.x, named.jumps)) {
        plot.path(Array.from({ length: 401 }, (_, i) => {
          const x = x0 + ((x1 - x0) * i) / 400;
          return [x, f(x)];
        }), CURVE, 2.25, [], true);
      }
    });
    // At a jump, a filled dot at the function's value, and a hollow one at the end of the piece without it.
    for (const x of named.jumps ?? []) {
      for (const y of [f(x - 1e-9), f(x + 1e-9)]) plot.dot(x, y, 4, CURVE, y !== f(x));
    }
    if (riemann) {
      // The ends x_k of the subintervals on the x-axis, and the sample points t_k on it and on the graph, smaller on
      // top (a sample point can be an end).
      const radius = n > 20 ? 2.25 : 3.5;
      const ends = [...rects.map(r => r.x0), b];
      ends.forEach(x => plot.dot(x, 0, radius, ENDS));
      for (const r of rects) {
        plot.dot(r.t, 0, radius * 0.75, SAMPLE);
        // The points (t_k, f(t_k)) on the graph larger, so that they stand out on the curve.
        plot.dot(r.t, r.height, radius * 1.25, SAMPLE);
      }
      // Each rectangle's signed area f(t_k) Δx written in its middle, in the color of its region, where the rectangle is
      // wide and tall enough on the screen for the number.
      s.ctx.font = s.font(AREA_FONT(s));
      s.ctx.textBaseline = "middle";
      for (const r of rects) {
        const text = fixed(r.height * (r.x1 - r.x0));
        const [left, top] = plot.px(r.x0, Math.max(r.height, 0)), [right, bottom] = plot.px(r.x1, Math.min(r.height, 0));
        const size = s.px(15);
        if (right - left < s.ctx.measureText(text).width + 6 || bottom - top < size + 6) continue;
        s.haloText(text, (left + right) / 2, (top + bottom) / 2, (r.height >= 0 ? ABOVE : BELOW).text, AREA_FONT(s));
      }
      s.ctx.textBaseline = "alphabetic";
      // With few subintervals, each wide enough on the screen for its label, the heights f(t_1), f(t_2), … are named
      // directly above a point over the x-axis and directly below one under it (away from its rectangle), so that the
      // labels line up with the evenly spaced sample points.
      const wide = rects.length > 0 && plot.px(rects[0].x1, 0)[0] - plot.px(rects[0].x0, 0)[0] >= 3.2 * s.px(16);
      if (n <= 8 && wide) {
        rects.forEach((r, i) => {
          const [px, py] = plot.px(r.t, r.height);
          const up = r.height >= 0 ? -1 : 1;
          plot.label({ text: `f(t${i + 1})`, tex: `f(t_{${i + 1}})` }, r.t, r.height, SAMPLE, [[px, py, 0, up]], 6);
        });
      }
      // What each dot is, while the pointer is over it. (The sample points first, so that one that is also an end
      // shows as a sample point.)
      tips.clear();
      rects.forEach((r, i) => {
        const k = i + 1;
        const t = texColor(SAMPLE, texNumber(fixed(r.t)));
        tips.add(...plot.px(r.t, 0), texHTML(env, `${tk(k)} = ${t}`));
        tips.add(...plot.px(r.t, r.height), texHTML(env, `(${tk(k)}, ${ftk(k)}) = (${t}, ${texColor(SAMPLE, texNumber(fixed(r.height)))})`));
      });
      ends.forEach((x, k) => tips.add(...plot.px(x, 0), texHTML(env, `x_{${k}} = ${texNumber(fixed(x))}`)));
      tips.update();
    }
    drawEndpoint(plot, a, "a", f(a), HANDLE, true);
    drawEndpoint(plot, b, "b", f(b), HANDLE, true);
    // The graph's name, near its right end.
    const xl = named.x[0] + 0.93 * (named.x[1] - named.x[0]);
    plot.label({ text: "f", tex: "f" }, xl, f(xl), CURVE);
    s.finish();

    const value = integrateWithJumps(f, a, b, named.jumps);
    // The widest that the limits and the areas can be, so that the numbers keep their widths (see steady).
    const width = named.x[1] - named.x[0];
    const limit = (v: number) => steadyFixedTex(v, ...named.x);
    // An area at the end of a line needs no room.
    const area = (v: number) => texNumber(fixed(v));
    const integralLine = (rest: string) => `\\displaystyle\\int_{${limit(a)}}^{${limit(b)}} f(x) \\, \\dx = ${rest}`;
    if (riemann) {
      const where = { left: "left endpoints", midpoint: "midpoints", right: "right endpoints" }[tag];
      // Side by side, with three decimals, to compare them, or one above the other on a canvas too narrow for that
      // (about 26 times the text size wide).
      const sum = `\\displaystyle\\sum_{k=1}^{${steadyTex(String(n), "40")}} ${ftk("k")} \\, \\Delta x = ${steadyFixedTex(riemannSum(rects), -9, 9, 3)}`;
      const integral = integralLine(texNumber(fixed(value, 3)));
      const wide = env.canvas.clientWidth >= 26 * (env.scene.pageText?.size ?? 16);
      const count = steadyTex(String(n), "40");
      const step = `\\displaystyle\\Delta x = \\frac{b - a}{n} = \\frac{\\vphantom{(}${limit(b)} - ${a < 0 ? `(${limit(a)})` : limit(a)}}{${count}} = ${texNumber(fixed((b - a) / n))}`;
      showCalc(env, wide ? [step, `${sum}, \\qquad ${integral}`] : [step, sum, integral], "bottom-left");
      showKey(env, [
        { symbol: "●", color: ENDS, label: `${texHTML(env, "x_k")}: ends of the subintervals` },
        { symbol: "●", color: SAMPLE, label: `${texHTML(env, tk("k"))}: sample points (${where})` },
      ], "top-right");
      showInstruction(env, `Drag ${mathLabel("a")} and ${mathLabel("b")}.`);
      return;
    }
    // Each shaded piece's area, in the piece and in the calculation, in the piece's color, so that the two match.
    const areas = signPieces(f, a, b)
      .map(p => ({ ...p, area: Math.abs(integrate(f, p.x0, p.x1, 200)) }))
      .filter(p => fixed(p.area) !== "0.00");
    for (const p of areas) {
      const [cx, cy] = areaCentroid(f, p.x0, p.x1);
      const text = fixed(p.area);
      const [px, py] = plot.px(cx, cy);
      // Only where the piece is wide enough on the screen for its number.
      const [left] = plot.px(p.x0, 0), [right] = plot.px(p.x1, 0);
      s.ctx.font = s.font(AREA_FONT(s));
      if (right - left < s.ctx.measureText(text).width + 6) continue;
      s.ctx.textBaseline = "middle";
      s.haloText(text, px, py, (p.sign > 0 ? ABOVE : BELOW).text, AREA_FONT(s));
      s.ctx.textBaseline = "alphabetic";
    }
    const terms = areas.map((p, i) => `${p.sign < 0 ? "-" : i > 0 ? "+" : ""} ${texColor((p.sign > 0 ? ABOVE : BELOW).text, texNumber(fixed(p.area)))}`);
    if (areas.length <= 1) {
      showCalc(env, [integralLine(areas.length === 1 ? terms[0] : area(value))]);
      showReadout(env, areas.some(p => p.sign < 0) ? `Area below the ${it("x")}-axis counts as negative.` : "");
    } else {
      showCalc(env, [integralLine(`${terms.join(" ")} = ${area(value)}`)]);
      showReadout(env, `Area below the ${it("x")}-axis counts as negative.`);
    }
  };
};
