// ╭───────────────────────────────────────────────────────────────╮
// │   An integral transform as layers, one for each part of f       │
// ╰───────────────────────────────────────────────────────────────╯
// How each part of a function f contributes to its Weierstrass transform, its convolution with a function g that the reader
// chooses, or its Laplace transform at real s. Three plots, one above the other:
//   1. f, cut into the parts A (blue), B (orange), and C (green). For the blocks, the reader drags each part's height and
//      all four edges; for the other functions, the two edges between the parts.
//   2. f times the kernel, with the kernel dashed, for the value of x (or t, or s) chosen in the third plot. The area up to
//      the upper limit b (violet) is filled darker.
//   3. The transform, as a stack of three layers. A column at x climbs through the layers as b increases: the area swept
//      in a color in the second plot is the height of that color in the column. Its vertical axis fits the highest value.
// When the reader lets go of x, chooses another f, or presses "Sweep", b sweeps across the axis and then goes to ∞. The
// reader can also drag b. A box below the plots writes the integral up to b, with x and the kernel's formula substituted.
// The figure starts with b = ∞, and stays so after x changes for readers who ask for reduced motion.
//
// Params (all optional):
//   transform:  "weierstrass" (default), "convolution", or "laplace".
//   fn:         f at the start: "blocks" (default), "step", "decay", "bell", or "wave".
//   g:          g at the start, for a convolution: "decay" (default), "box", or "bell".
//   at:         x (or t, or s) at the start.

import { enableDrag } from "../common/drag_points";
import { DARK_RED } from "../common/scene3d";
import { fitHeight } from "./animation";
import {
  FUNCTIONS, FnName, G, GName, LIMIT_COLOR, PARTS, PART_COLORS, State, TransformName, calcLines, diverges, fAt, initialState,
  layerTable, limitText, movableEdges, moveEdge, outputScale, partIntegral, shownPart, sweepLimit, sweepTail, transformOf,
} from "./integral_transform_math";
import { INK, clamp, roundTo } from "./kit";
import { AXIS_COLOR, GRID_COLOR, Plot2D } from "./plot2d";
import { addSweep } from "./sweep";
import { Widget, addChoices, addControlGroup, controlsAbove, fixed, mathLabel, showCalc, texNumber } from "./widget";

/** What the reader can hold: x in the output, the upper limit b, an edge between parts, or a block's height. */
type Target = { kind: "v" } | { kind: "b" } | { kind: "edge"; i: number } | { kind: "height"; i: number };

const HEIGHT_MAX = 1.5, F_MAX = 1.6;
const SWEEP_SECONDS = 8;
/** How long the output's vertical axis takes to reach a new scale. */
const SCALE_SECONDS = 0.3;
/** The number of steps across the output's layers. */
const GRID = 300;
const DOT = 7;

/** The color `hex` (#rrggbb) with the opacity `alpha`. */
const faded = (hex: string, alpha: number) => `${hex}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;

export const integralTransform: Widget = env => {
  const p = env.params, name = (p.transform ?? "weierstrass") as TransformName;
  let g = (p.g ?? "decay") as GName;
  // Each function keeps the edges that the reader gave it.
  const states = new Map<FnName, State>();
  const stateOf = (fn: FnName) => states.get(fn) ?? states.set(fn, initialState(name, fn, g)).get(fn)!;
  let s = stateOf((p.fn ?? "blocks") as FnName), t = transformOf(s);
  const choose = (fn: FnName) => { s = stateOf(fn); s.g = g; t = transformOf(s); };
  let v = Number(p.at ?? t.at);
  const [begin, end] = t.inRange, finish = end + sweepTail(t.inRange);
  let tallest = 0;
  /** The functions and canvas widths for which the calculation has a line for each part. */
  const stacked = new Set<string>();
  let plots: { f: Plot2D; product: Plot2D; output: Plot2D } | null = null;

  // ⋘──────── The settings ────────⋙
  controlsAbove(env);
  /** A row of choices at full size, whose label is the heading of its group. */
  const fullSize = (row: HTMLElement) => {
    row.classList.add("dict-figure__choices--full-size");
    row.querySelector(".dict-figure__choices-label")?.remove();
    row.removeAttribute("aria-labelledby");
  };
  const group = addControlGroup(env, `Function ${mathLabel(`f(${t.u})`)}`);
  const label = (fn: FnName) => (fn === "blocks" ? "Blocks" : mathLabel(FUNCTIONS[fn].tex(t.u) + (FUNCTIONS[fn].positive && !t.half ? `, \\; ${t.u} \\geq 0` : "")));
  const row = addChoices(env, "", (Object.keys(FUNCTIONS) as FnName[]).map(fn => [fn, label(fn)] as [FnName, string]), s.fn, fn => { choose(fn); sweep(); });
  fullSize(row);
  group.append(row);
  if (name === "convolution") {
    const gRow = addChoices(env, "", (Object.keys(G) as GName[]).map(q => [q, mathLabel(G[q].tex + (G[q].condition ? `, \\; ${G[q].condition}` : ""))] as [GName, string]), g, q => { g = q; choose(s.fn); sweep(); });
    fullSize(gRow);
    addControlGroup(env, `Function ${mathLabel("g(t)")}`).append(gRow);
  }
  // The sweep's place is a point of the axis, or past its end, on the way to ∞ (see sweepLimit).
  const sweeper = addSweep(env, { begin, finish, speed: (end - begin) / SWEEP_SECONDS, place: finish });
  // On the line of the heading.
  row.before(sweeper.button);

  function sweep(): void {
    tallest = 0;
    sweeper.start(false);
  }
  // The output's vertical axis goes from the top `from` to `to`, beginning at the time `since`. While the reader drags f, it
  // grows if the output needs it, and doesn't shrink until they let go.
  let shaping = false, scale: { from: number; to: number; step: number; since: number } | null = null;
  const topAt = (now: number) => {
    const { from, to, since } = scale!, q = clamp((now - since) / (1000 * SCALE_SECONDS), 0, 1);
    return from + (to - from) * q * q * (3 - 2 * q);
  };
  function outputAxis(peak: number): { top: number; step: number } {
    const now = performance.now(), { top, step } = outputScale(peak, t.outMax);
    if (!scale) scale = { from: top, to: top, step, since: now };
    else if (top > scale.to || (top < scale.to && !shaping)) {
      const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
      scale = { from: still ? top : topAt(now), to: top, step, since: now };
    }
    const shown = topAt(now);
    if (shown !== scale.to) env.redraw();
    return { top: shown, step: scale.step };
  }

  // ⋘──────── Dragging ────────⋙
  const edgeHeight = (i: number) => Math.max(i > 0 ? fAt(s, s.edges[i], i - 1) : 0, i < 3 ? fAt(s, s.edges[i], i) : 0);
  const moveTo = (target: Target, px: number, py: number) => {
    if (!plots) return;
    if (target.kind === "v") {
      v = clamp(roundTo(plots.output.fromPx(px, 0)[0], 0.05), ...t.outRange);
      sweeper.place = finish;
    } else if (target.kind === "b") {
      // Past the end of the axis, b is infinite.
      const { x, w } = plots.product.rect;
      sweeper.place = px > x + w + 4 ? finish : clamp(plots.product.fromPx(px, 0)[0], begin, end);
    } else if (target.kind === "edge") moveEdge(s, target.i, roundTo(plots.f.fromPx(px, 0)[0], 0.05));
    else s.heights[target.i] = clamp(roundTo(plots.f.fromPx(0, py)[1], 0.05), 0, HEIGHT_MAX);
    env.redraw();
  };
  enableDrag<Target>(env.canvas, {
    pick: (px, py) => {
      if (!plots) return null;
      const { f, product, output } = plots, inside = (pl: Plot2D, above: number, below: number) => py >= pl.rect.y - above && py <= pl.rect.y + pl.rect.h + below;
      if (px < f.rect.x - 14 || px > f.rect.x + f.rect.w + 14) return null;
      if (inside(output, 4, 50)) return { kind: "v" };
      if (inside(product, 14, 8)) return { kind: "b" };
      if (!inside(f, 24, 14)) return null;
      const near = movableEdges(s).map(i => ({ i, d: Math.abs(f.px(s.edges[i], 0)[0] - px) })).sort((a, b) => a.d - b.d)[0];
      const [, top] = f.px(0, Math.max(edgeHeight(near.i), 0.25));
      if (near.d <= 10 && (s.fn !== "blocks" || py >= top)) return { kind: "edge", i: near.i };
      if (s.fn !== "blocks") return null;
      const u = f.fromPx(px, 0)[0], i = PARTS.findIndex((_, k) => u >= s.edges[k] && u < s.edges[k + 1]);
      return i < 0 ? null : { kind: "height", i };
    },
    start: (target, px, py) => {
      // An edge or a height stays where it is until the pointer moves; x and b come to the pointer.
      if (target.kind === "v" || target.kind === "b") { sweeper.pause(); moveTo(target, px, py); } else shaping = true;
    },
    move: moveTo,
    end: target => {
      shaping = false;
      if (target.kind === "v") sweep(); else env.redraw();
    },
  });

  // The layers over the output's axis, kept until f changes.
  let tableKey = "", table: number[][] = [];
  const layers = () => {
    const key = `${s.fn} ${s.g} ${s.heights} ${s.edges}`;
    if (key !== tableKey) { tableKey = key; table = layerTable(s, GRID); }
    return table;
  };

  // ⋘──────── Drawing ────────⋙
  return () => {
    sweeper.advance();
    const b = sweepLimit(sweeper.place, t.inRange), blocks = s.fn === "blocks";
    // The sum of the parts' integrals goes on one line if it fits at the full size, and stays stacked once it didn't.
    const fits = `${s.fn} ${s.g} ${env.canvas.clientWidth}`;
    showCalc(env, calcLines(s, v, b, stacked.has(fits)), "bottom-left");
    if (!stacked.has(fits) && env.calc.style.fontSize) {
      stacked.add(fits);
      showCalc(env, calcLines(s, v, b, true), "bottom-left");
    }

    const c = env.scene;
    c.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // The canvas is as tall as its plots and the box of calculations below them.
    const text = c.px(15), small = c.px(12), header = text * 1.6, title = text * 1.9, ticks = small * 1.8, h = clamp(c.width * 0.19, 80, 125);
    // The second plot's title needs more room if it has a fraction.
    const titles = [title, t.constantTex ? text * 2.9 : title, title];
    // Above its title, each plot has a header.
    const tops = titles.map((_, i) => 6 + titles.slice(0, i + 1).reduce((a, q) => a + header + q, 0) + i * (h + ticks));
    const drawn = tops[2] + h + ticks + small * 1.7;
    const box = env.calc.hidden ? 0 : env.calc.offsetHeight + 14;
    // On a narrow screen, the box's text shrinks to fit its longest line, so the box can change a little during the sweep:
    // the figure then only grows, so that the page below it holds still.
    tallest = Math.max(sweeper.playing ? tallest : 0, drawn + box);
    if (fitHeight(env, c.width, tallest, c.height)) { env.redraw(); return; }

    const x = small * 2.4, w = c.width - x - 14;
    const rect = (i: number) => ({ x, y: tops[i], w, h });
    const f = new Plot2D(c, rect(0), t.inRange, [0, F_MAX]);
    const product = new Plot2D(c, rect(1), t.inRange, [0, t.productMax]);
    const rows = layers(), { top: outTop, step: outStep } = outputAxis(Math.max(...rows.map(row => row[3])));
    const output = new Plot2D(c, rect(2), t.outRange, [0, outTop]);
    plots = { f, product, output };
    const ctx = c.ctx, tickFont = `${small}px system-ui, sans-serif`, bold = `bold ${text}px system-ui, sans-serif`, serif = `${text}px serif`;
    const write = (words: string, px: number, py: number, color: string, font: string, align: CanvasTextAlign = "center") => {
      ctx.textBaseline = "middle";
      c.haloText(words, px, py, color, font, align);
      ctx.textBaseline = "alphabetic";
    };
    /** TeX with its left end at (px, py). */
    const tex = (code: string, px: number, py: number, color = INK) => c.labelAway({ text: code, tex: code }, [[px, py, 1, 0]], color, serif, 0);

    /** A plot's title, grid, and axes: the horizontal one, with ticks at whole numbers, and one along the left edge. */
    const axes = (pl: Plot2D, heading: string, variable: string, yStep: number, up = title * 0.55) => {
      const { rect: r, xRange: [x0, x1], yRange: [, y1] } = pl;
      tex(heading, r.x, r.y - up);
      for (let q = yStep; q < y1; q += yStep) {
        pl.segment([x0, q], [x1, q], GRID_COLOR, 1);
        write(String(Number(q.toFixed(2))), r.x - 5, pl.px(0, q)[1], AXIS_COLOR, tickFont, "right");
      }
      pl.segment([x0, 0], [x1, 0], AXIS_COLOR, 1.5);
      pl.segment([x0, 0], [x0, y1], AXIS_COLOR, 1.5);
      for (let q = Math.ceil(x0); q <= x1; q++) {
        const [px, py] = pl.px(q, 0);
        pl.segment([q, 0], [q, y1], GRID_COLOR, 1);
        if (px < r.x + r.w - text * 1.2) write(String(q).replace("-", "−"), px, py + small * 0.95, AXIS_COLOR, tickFont);
      }
      const [ex, ey] = pl.px(x1, 0);
      c.labelAway({ text: variable, tex: variable }, [[ex + 4, ey + small * 0.95, -1, 0]], AXIS_COLOR, serif, 0);
    };
    /** The region between two graphs over [from, to]. */
    const band = (pl: Plot2D, from: number, to: number, n: number, lower: (u: number, k: number) => number, upper: (u: number, k: number) => number, fill: string) => {
      const at = Array.from({ length: n + 1 }, (_, k) => from + ((to - from) * k) / n);
      const over = at.map((u, k) => [u, upper(u, k)] as [number, number]), under = at.map((u, k) => [u, lower(u, k)] as [number, number]);
      pl.polygon([...over, ...under.reverse()], fill);
    };
    const curve = (pl: Plot2D, from: number, to: number, n: number, y: (u: number, k: number) => number, color: string, width: number, dash: number[] = []) =>
      pl.path(Array.from({ length: n + 1 }, (_, k) => { const u = from + ((to - from) * k) / n; return [u, y(u, k)] as [number, number]; }), color, width, dash);
    const zero = () => 0;

    // 1. The function f, in three parts.
    axes(f, `f(${t.u})`, t.u, 0.5);
    PARTS.forEach((letter, i) => {
      const [from, to] = shownPart(s, i), y = (u: number) => fAt(s, u, i), m = (from + to) / 2;
      band(f, from, to, 120, zero, y, faded(PART_COLORS[i], 0.3));
      curve(f, from, to, 120, y, PART_COLORS[i], 3);
      if (blocks) f.dot(m, y(m), DOT, PART_COLORS[i]);
      // The letter goes above the highest part of the graph under it.
      const [px] = f.px(m, 0), under = [-10, -5, 0, 5, 10].map(q => f.px(0, y(clamp(f.fromPx(px + q, 0)[0], from, to)))[1]);
      const py = Math.min(...under) - (blocks ? DOT + 5 : 6) - text * 0.45;
      write(letter, px, py, PART_COLORS[i], bold);
      if (blocks && i === 2) write("↕ Drag", px + text * 0.8, py, AXIS_COLOR, tickFont, "left");
    });
    const movable = movableEdges(s);
    for (const i of movable) {
      const u = s.edges[i], [px, py] = f.px(u, 0);
      f.segment([u, 0], [u, edgeHeight(i)], INK, 1.5);
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.roundRect(px - 4, py - 21, 8, 18, 4); ctx.fill();
    }
    // The hint goes beside the blocks' last edge, or above the graph of another function, if there is room for it.
    const lastEdge = s.edges[movable[movable.length - 1]], [hx, hy] = f.px(lastEdge, 0), room = small * 4;
    const partWidth = (i: number) => { const [from, to] = shownPart(s, i); return f.px(to, 0)[0] - f.px(from, 0)[0]; };
    if (!blocks) {
      if (Math.min(partWidth(1), partWidth(2)) > 1.6 * room) {
        f.segment([lastEdge, edgeHeight(2)], [lastEdge, 1.32], INK, 1, [2, 3]);
        write("↔ Drag", hx, f.px(0, 1.5)[1], AXIS_COLOR, tickFont);
      }
    } else if (hx + 9 + room < c.width - 4) write("↔ Drag", hx + 9, hy - 12, AXIS_COLOR, tickFont, "left");
    else if (partWidth(2) > 2 * room) write("↔ Drag", hx - 9, hy - 12, AXIS_COLOR, tickFont, "right");

    // 2. f times the kernel at v, and the area up to b.
    const V = texNumber(fixed(v));
    axes(product, `${t.constantTex.replace("\\frac", "\\tfrac")}f(${t.u}) \\, ${t.kernelName(t.v)}`, t.u, t.productMax < 1 ? 0.2 : 0.5, titles[1] * 0.6);
    const keyX = x + w * (t.constantTex && w < text * 26 ? 0.68 : 0.56), keyY = product.rect.y - titles[1] * 0.6;
    ctx.strokeStyle = AXIS_COLOR; ctx.lineWidth = 1.75; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(keyX, keyY); ctx.lineTo(keyX + 30, keyY); ctx.stroke(); ctx.setLineDash([]);
    // A formula with a fraction is too long for a narrow canvas.
    if (t.constantTex && w < text * 26) write("kernel", keyX + 36, keyY, AXIS_COLOR, `${text}px system-ui, sans-serif`, "left");
    else tex(`${t.constantTex.replace("\\frac", "\\tfrac")}${t.kernelName(t.v)}`, keyX + 38, keyY, AXIS_COLOR);
    // In a convolution, the kernel can jump to 0 at the ends of an interval, outside of which the integrand is 0.
    const [first, zeroFrom] = t.support(v), open = clamp(first, begin, end), stop = clamp(zeroFrom, begin, end);
    const kernel = (u: number) => t.kernel(v, clamp(u, first, zeroFrom));
    product.clipped(() => {
      PARTS.forEach((_, i) => {
        const [start, to] = shownPart(s, i), from = Math.max(start, open), until = Math.min(to, stop), swept = Math.min(until, b);
        if (until <= from) return;
        const y = (u: number) => fAt(s, u, i) * kernel(u);
        band(product, from, until, 120, zero, y, faded(PART_COLORS[i], 0.12));
        if (swept > from) band(product, from, swept, 120, zero, y, faded(PART_COLORS[i], 0.6));
        curve(product, from, until, 120, y, PART_COLORS[i], 2.5);
      });
      if (stop > open) curve(product, open, stop, 240, kernel, AXIS_COLOR, 1.75, [6, 4]);
    });
    for (const [jump, edge] of [[first, begin], [zeroFrom, end]]) {
      if (jump <= begin || jump >= end) continue;
      product.segment([jump, kernel(jump)], [jump, 0], AXIS_COLOR, 1.75, [6, 4]);
      product.segment([jump, 0], [edge, 0], AXIS_COLOR, 1.75, [6, 4]);
    }
    const [bx] = product.px(Math.min(b, end), 0), byTop = product.rect.y;
    product.segment([Math.min(b, end), 0], [Math.min(b, end), t.productMax], LIMIT_COLOR, 2.5);
    ctx.fillStyle = LIMIT_COLOR; ctx.beginPath(); ctx.arc(bx, byTop, DOT, 0, 2 * Math.PI); ctx.fill();
    const flip = bx > x + w - text * 6;
    write(b === Infinity ? "b → ∞" : `b = ${limitText(b)}${b > end ? " →" : ""}`, bx + (flip ? -13 : 13), byTop + 1, LIMIT_COLOR, bold, flip ? "right" : "left");

    // 3. The output, in layers.
    axes(output, name === "laplace" ? "F(s), \\; s \\text{ real}" : t.output(t.v), t.v, outStep);
    const [oa, ob] = t.outRange;
    output.clipped(() => {
      for (let i = 0; i < 3; i++) {
        band(output, oa, ob, GRID, (_, k) => rows[k][i], (_, k) => rows[k][i + 1], faded(PART_COLORS[i], 0.35));
        if (i) curve(output, oa, ob, GRID, (_, k) => rows[k][i], "#fff", 1.5);
      }
      curve(output, oa, ob, GRID, (_, k) => rows[k][3], INK, 2.5);
      // Where the integral diverges, there is no output: hatched.
      if (oa < 0 && diverges(s, oa)) {
        const [x1, y1] = output.px(0, 0), { x: x0, y: y0 } = output.rect;
        ctx.fillStyle = "#fff"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.save();
        ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
        ctx.strokeStyle = "rgba(95, 99, 104, 0.55)"; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let q = x0 - (y1 - y0); q < x1; q += 8) { ctx.moveTo(q, y1); ctx.lineTo(q + (y1 - y0), y0); }
        ctx.stroke();
        ctx.restore();
      }
    });
    // The layers' letters, where each layer is thickest, away from the column.
    const [vx] = output.px(v, 0);
    for (let i = 0; i < 3; i++) {
      let best = 0, at = 0;
      for (let k = 12; k <= GRID - 12; k += 3) {
        const q = oa + ((ob - oa) * k) / GRID;
        // Not in the hatched part, or too close to it.
        if (diverges(s, q - 0.12) || Math.abs(output.px(q, 0)[0] - vx) < 24) continue;
        const thick = Math.min(outTop, rows[k][i + 1]) - rows[k][i];
        if (thick > best + 1e-6) { best = thick; at = k; }
      }
      if ((best / outTop) * h < text * 0.95) continue;
      const [px, py] = output.px(oa + ((ob - oa) * at) / GRID, rows[at][i] + best / 2);
      ctx.font = c.font(bold); ctx.fillStyle = PART_COLORS[i]; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(PARTS[i], px, py);
      ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
    }
    // Where the input and the output share an axis, a line joins v in the two plots.
    if (!t.half) {
      ctx.strokeStyle = AXIS_COLOR; ctx.lineWidth = 1.25; ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(vx, product.rect.y + h + ticks); ctx.lineTo(vx, output.rect.y + h); ctx.stroke(); ctx.setLineDash([]);
    }
    // The headers, over the dotted line.
    ["Function", "Integrand", t.title].forEach((words, i) => write(words, x + w / 2, tops[i] - titles[i] - header * 0.45, INK, bold));
    // The column at v, which fills as b increases. A value above the plot is cut off at its top.
    const cap = (y: number) => Math.min(y, outTop);
    let sum = 0;
    PARTS.forEach((_, i) => {
      const next = sum + partIntegral(s, i, v, b), [, y0] = output.px(v, cap(sum)), [, y1] = output.px(v, cap(next));
      ctx.fillStyle = PART_COLORS[i]; ctx.fillRect(vx - 6, y1, 12, y0 - y1);
      sum = next;
    });
    const undefinedHere = sum === Infinity, color = undefinedHere ? DARK_RED : INK;
    output.dot(v, cap(sum), DOT, color);
    // The value goes on the side where the output is lower, so that it covers less of the curve.
    const near = (d: number) => rows[clamp(Math.round(((v - oa) / (ob - oa)) * GRID) + d, 0, GRID)][3];
    const side = vx > x + w - text * 4 || (near(12) > near(-12) && vx > x + text * 4) ? -1 : 1, [, vy] = output.px(v, cap(sum));
    const shown = undefinedHere ? "∞" : sum < 1e4 ? fixed(sum) : "";
    write(`${shown}${sum > outTop ? " ↑" : ""}`, vx + side * 13, vy + text * (sum > outTop ? 0.7 : -0.75), color, bold, side < 0 ? "right" : "left");
    // The value of v, below the axis, and how to change it.
    const vLine = output.rect.y + h + ticks + small * 0.75, place0 = clamp(vx, x + text * 2, x + w - text * 6.5);
    c.labelAway({ text: `${t.v} = ${V}`, tex: `${t.v} = ${V}` }, [[place0 + text * 2.4, vLine, -1, 0]], INK, serif, 0);
    write("↔ Drag", place0 + text * 2.9, vLine, AXIS_COLOR, tickFont, "left");
    c.finish();
  };
};
