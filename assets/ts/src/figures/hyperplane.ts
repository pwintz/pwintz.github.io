// ╭───────────────────────────────────────────────────────────────╮
// │   A hyperplane ⟨a, x⟩ = b in the plane, with a point to test   │
// ╰───────────────────────────────────────────────────────────────╯
// The line H = {x : ⟨a, x⟩ = b} in ℝ², its normal vector a and a point x, both as arrows from the origin. The reader
// drags the tip of a (which snaps to a grid of tenths), drags x (which lands exactly on H when it comes within a few
// pixels of it), and sets b with a slider. The settings above the canvas show the values of a and b and, below them, H as
// a set, with the entries of a as a row vector. The label of x is "x ∈ H" or "x ∉ H", and a box below the plot works out
// ⟨a, x⟩, as a row vector times a column vector, and compares it with b; the box is blue, like H, when x is in H, and gray
// otherwise. The definition needs a ≠ 0: the reader can drag a to 0, and then the box warns "a = 0", and H is empty, or
// the whole plane if b = 0.
//
// Params:
//   a:      the normal vector at the start (default [1, 2]).
//   b:      the offset at the start (default 2).
//   x:      the point at the start (default [1.5, 2]).
//   range:  the view shows at least [−range, range] on both axes (default 3).

import { enableDrag } from "../common/drag_points";
import { DARK_RED } from "../common/scene3d";
import { PLOT_COLORS } from "./function_plot";
import { Pt } from "./geometry";
import { drawArrow, snapTo } from "./plane_arrows";
import { Plot2D, canvasRect, equalRanges } from "./plot2d";
import { Widget, addSlider, controlsAbove, fixed, mathLabel, showCalc, showReadout, steadyFixedTex, texColor, texHTML, texNumber } from "./widget";

const H_COLOR = PLOT_COLORS[0], A_COLOR = PLOT_COLORS[1], X_COLOR = "#000", NOT_IN_H = "#9aa0a6";

export const dot = (a: Pt, x: Pt) => a[0] * x[0] + a[1] * x[1];

/** The entries of v in TeX, as a column vector or as a row vector. */
export const vectorTex = (v: Pt, as: "column" | "row", digits = 1) =>
  `\\begin{bmatrix} ${v.map(w => texNumber(fixed(w, digits))).join(as === "row" ? " & " : " \\\\ ")} \\end{bmatrix}`;

/** Whether a is the zero vector, so that ⟨a, y⟩ = b is not a line. */
const isZero = (a: Pt) => a[0] === 0 && a[1] === 0;

/** Where the reader's drag puts a: on a grid of tenths, and at 0 when it comes near 0. */
export function placeNormal(q: Pt): Pt {
  const next: Pt = [snapTo(q[0], 0.1), snapTo(q[1], 0.1)];
  return Math.hypot(...next) < 0.25 ? [0, 0] : next;
}

/** The point of the line ⟨a, y⟩ = b nearest to x, for a ≠ 0. */
export function projectOntoHyperplane(x: Pt, a: Pt, b: number): Pt {
  const t = (dot(a, x) - b) / dot(a, a);
  return [x[0] - t * a[0], x[1] - t * a[1]];
}

/**
 * Where the point x goes: onto the line ⟨a, y⟩ = b when it is within `tol` of the line, or when ⟨a, x⟩ is so close to b
 * that the two would look equal with two decimals (so that the box never shows them equal while x is not on the line);
 * otherwise (or if a = 0, when there is no line), x itself.
 */
export function placeOnHyperplane(x: Pt, a: Pt, b: number, tol: number): Pt {
  const gap = Math.abs(dot(a, x) - b);
  if (gap === 0 || isZero(a)) return x;
  return gap / Math.hypot(a[0], a[1]) <= tol || gap < 0.005 ? projectOntoHyperplane(x, a, b) : x;
}

/** Whether x is on the line ⟨a, y⟩ = b (up to round-off). */
export const onHyperplane = (x: Pt, a: Pt, b: number) => Math.abs(dot(a, x) - b) <= 1e-9 * Math.max(1, Math.abs(b));

/**
 * The part of the line through p in the direction d inside the box [x0, x1] × [y0, y1] (its two ends), or null when the
 * line misses the box (Liang–Barsky clipping).
 */
export function lineInBox(p: Pt, d: Pt, xr: [number, number], yr: [number, number]): [Pt, Pt] | null {
  let lo = -Infinity, hi = Infinity;
  for (const [pc, dc, [a, b]] of [[p[0], d[0], xr], [p[1], d[1], yr]] as [number, number, [number, number]][]) {
    if (Math.abs(dc) < 1e-15) {
      if (pc < a || pc > b) return null;
      continue;
    }
    const t0 = (a - pc) / dc, t1 = (b - pc) / dc;
    lo = Math.max(lo, Math.min(t0, t1));
    hi = Math.min(hi, Math.max(t0, t1));
  }
  if (!(hi > lo)) return null;
  return [[p[0] + lo * d[0], p[1] + lo * d[1]], [p[0] + hi * d[0], p[1] + hi * d[1]]];
}

export const hyperplane: Widget = env => {
  const p = env.params;
  const range = Number(p.range ?? 3);
  let a = ((p.a as number[] | undefined) ?? [1, 2]).map(Number) as Pt;
  let b = Number(p.b ?? 2);
  let x = ((p.x as number[] | undefined) ?? [1.5, 2]).map(Number) as Pt;
  // Taller on a narrow screen, where the box of calculations takes more of the canvas's height.
  if (!env.canvas.style.aspectRatio) env.canvas.style.aspectRatio = matchMedia("(max-width: 500px)").matches ? "4 / 5" : "3 / 2";
  let plot = new Plot2D(env.scene, { x: 0, y: 0, w: 1, h: 1 }, [-range, range], [-range, range]);
  let dragged = false;
  // Pixels per unit of the plot as last drawn.
  const unit = () => plot.px(1, 0)[0] - plot.px(0, 0)[0];

  env.calc.classList.add("dict-figure__calc--verdict");
  // The settings: the value of a, which the reader sets by dragging its arrow, and a slider for b.
  controlsAbove(env);
  const aValue = document.createElement("div");
  // Room for minus signs, so that the slider beside it stays put.
  aValue.style.minWidth = "6em";
  env.controls.append(aValue);
  const input = addSlider(env, "", { min: -3, max: 3, step: 0.1, value: b }, v => { b = v; label(); });
  const span = input.previousElementSibling as HTMLElement;
  // H as a set, on a row of its own below a and b.
  const hValue = document.createElement("div");
  hValue.className = "dict-figure__term";
  // On a narrow screen, small enough that the row fits even when every number has a minus sign.
  hValue.style.fontSize = "min(1em, 3.7vw)";
  env.controls.append(hValue);
  const shown = new Map<HTMLElement, string>();
  const setMath = (el: HTMLElement, tex: string) => {
    if (shown.get(el) !== tex) { shown.set(el, tex); el.innerHTML = mathLabel(tex); env.redraw(); }
  };
  const label = () => {
    setMath(aValue, texColor(A_COLOR, `\\vect{a} = ${vectorTex(a, "column")}`));
    setMath(span, `b = ${fixed(b, 1)}`);
    const row = texColor(A_COLOR, vectorTex(a, "row")), X = texColor(X_COLOR, "\\vect{x}");
    setMath(hValue, `${texColor(H_COLOR, "H")} = \\setdef{${X} \\in \\reals^2 \\suchthat ${row} ${X} = ${texNumber(fixed(b, 1))}}`);
  };
  label();

  enableDrag<"a" | "x">(env.canvas, {
    pick: (px, py) => {
      const d = (q: Pt) => Math.hypot(px - plot.px(...q)[0], py - plot.px(...q)[1]);
      const da = d(a), dx = d(x);
      if (Math.min(da, dx) > 18) return null;
      return dx <= da ? "x" : "a";
    },
    move: (name, px, py) => {
      const [u, v] = plot.fromPx(px, py);
      const lim = (r: [number, number], w: number) => Math.max(r[0] + 0.03 * (r[1] - r[0]), Math.min(r[1] - 0.03 * (r[1] - r[0]), w));
      const q: Pt = [lim(plot.xRange, u), lim(plot.yRange, v)];
      if (name === "a") {
        const next = placeNormal(q);
        if (next[0] === a[0] && next[1] === a[1]) return;
        a = next;
        label();
      } else {
        x = placeOnHyperplane(q, a, b, 10 / unit());
      }
      dragged = true;
      env.redraw();
    },
  });

  return () => {
    const s = env.scene;
    // A change of b or a that brings ⟨a, x⟩ within rounding of b puts x on H, so that the box never shows them equal
    // while x is off H.
    x = placeOnHyperplane(x, a, b, 0);
    const value = dot(a, x), inH = onHyperplane(x, a, b);
    const A = texColor(A_COLOR, "\\vect{a}"), X = texColor(X_COLOR, "\\vect{x}"), Hn = texColor(H_COLOR, "H");
    const narrow = env.canvas.clientWidth < 420;
    // Room at the end of the line for the minus signs that the vectors don't have now, so that the box keeps its width: if
    // its text had to shrink to fit the canvas, the plot above it would change size with it. (A minus sign is 0.778 em wide.)
    const minus = (v: number) => fixed(v, 2).startsWith("−");
    const room = "\\hspace{0.778em}".repeat(a.filter(v => !minus(v)).length + (x.some(minus) ? 0 : 1));
    const product = `\\ip{${A}}{${X}} = ${texColor(A_COLOR, vectorTex(a, "row"))} ${texColor(X_COLOR, vectorTex(x, "column", 2))}`;
    // With the value of b, unless ⟨a, x⟩ is that value; the phantoms take the room that it would.
    const bTex = texNumber(fixed(b, 1)), absB = fixed(Math.abs(b), 1);
    const result = `= ${steadyFixedTex(value, -99, 99)} ${inH ? `= b \\phantom{{} = ${absB}}` : `\\neq ${bTex} = b`}`
      + (inH || !minus(b) ? "\\hspace{0.778em}" : "");
    showCalc(env, [
      ...(narrow ? [product + room, `\\phantom{\\ip{\\vect{a}}{\\vect{x}}} ${result}`] : [`${product} ${result}${room}`]),
      // The warning goes beside the conclusion, not on a line of its own, so that the plot doesn't move.
      `\\text{so } ${X} ${inH ? "\\in" : "\\notin"} ${Hn}${isZero(a) ? texColor(DARK_RED, "\\quad \\text{⚠ } \\vect{a} = \\vect{0}") : ""}`,
    ], "bottom-left");
    // In H's color when x is in H, and otherwise gray (orange, the usual color for "no", is the color of a here).
    env.calc.style.setProperty("--readout-accent", inH ? H_COLOR : NOT_IN_H);
    const hint = `Drag ${texHTML(env, "\\vect{a}")} or ${texHTML(env, "\\vect{x}")}`;
    // In the top right corner, or, on a canvas so narrow that it would cover x's label, right above the box of calculations.
    const low = env.canvas.clientWidth < 680;
    showReadout(env, dragged ? "" : hint, low ? "bottom-right" : "top-right", { instruction: true, onCanvas: true });
    env.readout.style.bottom = low ? `${env.canvas.clientHeight - env.calc.offsetTop + 8}px` : "";

    s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
    // Above the box of calculations, so that it covers none of the plot.
    const rect = canvasRect(s, 4, env.calc);
    const [xr, yr] = equalRanges([-range, range], [-range, range], rect.w, rect.h);
    plot = new Plot2D(s, rect, xr, yr);
    plot.axes({ xStep: 1, yStep: 1 });

    // For a = 0, H is the whole plane if b = 0, and empty otherwise.
    if (isZero(a) && inH) {
      s.ctx.save();
      s.ctx.globalAlpha = 0.15;
      s.ctx.fillStyle = H_COLOR;
      s.ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      s.ctx.restore();
      plot.label({ text: "H", tex: "H" }, xr[0] + 0.15 * (xr[1] - xr[0]), yr[1] - 0.1 * (yr[1] - yr[0]), H_COLOR);
    }
    // H: the line through (b/‖a‖²) a, perpendicular to a.
    const n2 = dot(a, a), foot: Pt = [(b / n2) * a[0], (b / n2) * a[1]], dir: Pt = [-a[1], a[0]];
    const seen = isZero(a) ? null : lineInBox(foot, dir, xr, yr);
    if (seen) {
      plot.clipped(() => plot.segment(seen[0], seen[1], H_COLOR, 2.5));
      const [sx, sy] = plot.px(...seen[0]), [ex, ey] = plot.px(...seen[1]);
      s.avoidSegment(sx, sy, ex, ey);
      // The name of H, near one end of the part in view (the end farther up, so it is clear of the x-axis's numbers).
      const end = seen[1][1] >= seen[0][1] ? seen[1] : seen[0], other = end === seen[1] ? seen[0] : seen[1];
      const at: Pt = [end[0] + 0.2 * (other[0] - end[0]), end[1] + 0.2 * (other[1] - end[1])];
      const [lx, ly] = plot.px(...at), len = Math.hypot(ex - sx, ey - sy) || 1;
      const nx = -(ey - sy) / len, ny = (ex - sx) / len;
      plot.label({ text: "H", tex: "H" }, at[0], at[1], H_COLOR, [[lx, ly, nx, ny], [lx, ly, -nx, -ny]], 8);
    }
    // Both arrows before the labels, so that each label avoids both.
    drawArrow(plot, [0, 0], a, A_COLOR);
    drawArrow(plot, [0, 0], x, X_COLOR);
    // At the origin, a vector has no arrow to show or to grab, so a dot marks it.
    for (const [v, color] of [[a, A_COLOR], [x, X_COLOR]] as const) {
      if (Math.hypot(...v) * unit() < 8) plot.dot(v[0], v[1], 4, color);
    }
    plot.label({ text: "a", tex: "\\vect{a}" }, a[0], a[1], A_COLOR);
    // The label of x says whether x is in H.
    plot.label({ text: `x ${inH ? "∈" : "∉"} H`, tex: `\\vect{x} ${inH ? "\\in" : "\\notin"} ${Hn}` }, x[0], x[1], X_COLOR);
    s.finish();
  };
};
