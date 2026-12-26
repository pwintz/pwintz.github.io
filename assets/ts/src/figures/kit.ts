// ╭───────────────────────────────────────────────────────────────╮
// │      Small helpers shared by the interactive figures            │
// ╰───────────────────────────────────────────────────────────────╯
// A frame of a flat drawing, keeping labels clear of curves and dots, and the choice between examples that fit a
// definition and examples that don't (buttons for the answer, and a menu of the examples with that answer).

import { OKABE_ITO, Scene } from "../common/scene3d";
import { Plot2D } from "./plot2d";
import { Corner, FigureEnv, addChoices, addSelect, addSlider, fitMenuWidth, mathLabel, showReadout } from "./widget";

/** Gray for guides, such as the dashed lines from a point to the axes. */
export const GUIDE = "rgba(60, 64, 67, 0.55)";
/** The figures' ink, for text and outlines. */
export const INK = "#2f3542";

/** Starts a frame of a flat drawing (Plot2D draws on it). */
export function begin2D(env: FigureEnv): Scene {
  const s = env.scene;
  s.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [0, 0, 0], extent: 1 });
  return s;
}

/** Keeps labels placed later clear of a polyline (canvas points), except for the parts far off the canvas. */
export function avoidPath(s: Scene, pts: [number, number][]): void {
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    if ([a[0], a[1], b[0], b[1]].every(v => Number.isFinite(v) && Math.abs(v) < 1e5)) s.avoidSegment(a[0], a[1], b[0], b[1]);
  }
}

/** Keeps labels placed later off a dot of radius r at the canvas point (x, y). */
export function avoidDot(s: Scene, x: number, y: number, r: number): void {
  s.avoidSegment(x - r, y, x + r, y);
  s.avoidSegment(x, y - r, x, y + r);
}

/** The key of the point nearest the canvas point (px, py) within `radius` pixels, or null. */
export function nearestKey<K>(points: { key: K; at: [number, number] }[], px: number, py: number, radius = 16): K | null {
  let best: K | null = null, bestD = radius;
  for (const p of points) {
    const d = Math.hypot(p.at[0] - px, p.at[1] - py);
    if (d < bestD) { bestD = d; best = p.key; }
  }
  return best;
}

/** A value v kept in [lo, hi]. */
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** v rounded to a multiple of `step` (without −0). */
export const roundTo = (v: number, step: number) => Math.round(v / step) * step + 0;

/** An example for `exampleChoice`: whether it has the property that the figure is about, and its name in the menu. */
export interface Example { id: string; name: string; yes: boolean }

/**
 * Buttons above the canvas that answer whether the object has the property (such as "Quasiconvex" and "Not
 * quasiconvex"), after `label` (HTML), and a menu (labeled `menuLabel`: TeX, or `{ html }`) of the examples with the answer chosen. The
 * example shown for each answer is the one last chosen; the params' `example` (an id) is shown first. Calls `change`
 * after each choice. In each frame, call `fit()`, which sizes the menu to its widest name once it is shown, so that the
 * panel keeps its layout.
 */
export function exampleChoice<E extends Example>(
  env: FigureEnv, label: string, answers: [yes: string, no: string], menuLabel: string | { html: string }, examples: E[], change: () => void = () => {},
): { current: () => E; fit: () => void } {
  const of = (yes: boolean) => examples.filter(e => e.yes === yes);
  const shown = { true: of(true)[0], false: of(false)[0] };
  const asked = examples.find(e => e.id === env.params.example);
  let yes = asked ? asked.yes : true;
  if (asked) shown[String(yes) as "true" | "false"] = asked;
  const current = () => shown[String(yes) as "true" | "false"];
  addChoices(env, label, [["yes", answers[0]], ["no", answers[1]]], yes ? "yes" : "no", v => {
    yes = v === "yes";
    fill();
    change();
  });
  const menu = addSelect(env, typeof menuLabel === "string" ? mathLabel(menuLabel) : menuLabel.html, [], current().id, v => {
    shown[String(yes) as "true" | "false"] = examples.find(e => e.id === v) ?? current();
    change();
  });
  const fill = () => {
    menu.innerHTML = "";
    for (const e of of(yes)) menu.add(new Option(e.name, e.id, e === current(), e === current()));
  };
  fill();
  let sized = false;
  return { current, fit: () => { if (!sized && menu.offsetParent) sized = fitMenuWidth(menu, examples.map(e => e.name)); } };
}

/**
 * Shows the figure's verdict (HTML), outlined in blue when it is "yes" (the object has the property) and in orange when it
 * is "no", with a hint above it (HTML, such as "Drag a point") until the reader has used the figure.
 */
export function showVerdict(env: FigureEnv, yes: boolean, html: string, hint = "", corner: Corner = "bottom-left"): void {
  showReadout(env, verdictHTML(html, hint), corner, { accent: yes ? YES : NO });
}

/** The verdict box's HTML for `showVerdict`: the hint (if any) above the verdict. */
export const verdictHTML = (html: string, hint = "") => `${hint ? `<div class="dict-figure__readout-hint">${hint}</div>` : ""}${html}`;

/**
 * The height of the band to keep free along the canvas's bottom edge for the readout box when it is over the canvas: the
 * tallest that the box is, at the canvas's current width, with any of `htmls` (such as each verdict, with and without its
 * hint, made with `verdictHTML`), so that the plot keeps its size and place as the text changes. 0 when the box is
 * hidden or in the panel beside the canvas.
 */
export function readoutBand(env: FigureEnv, htmls: string[]): number {
  const box = env.readout, parent = env.canvas.parentElement;
  if (box.hidden || box.parentElement !== parent || !parent) return 0;
  const key = `${env.canvas.clientWidth}|${htmls.join("|")}`;
  const cached = bands.get(box);
  if (cached?.key === key) return cached.height;
  const clone = box.cloneNode(false) as HTMLElement;
  clone.removeAttribute("id");
  clone.setAttribute("aria-hidden", "true");
  clone.classList.remove("dict-figure__readout--pop");
  clone.style.visibility = "hidden";
  parent.append(clone);
  let height = 0;
  for (const html of htmls) {
    clone.innerHTML = html;
    height = Math.max(height, clone.offsetHeight);
  }
  clone.remove();
  // The box's distance from the canvas's bottom edge, and a gap above it.
  const below = parent.clientHeight - (box.offsetTop + box.offsetHeight);
  bands.set(box, { key, height: height + Math.max(0, below) + 6 });
  return height + Math.max(0, below) + 6;
}
const bands = new WeakMap<HTMLElement, { key: string; height: number }>();

/** The colors of the verdicts: blue for "yes" and orange (vermillion) for "no". */
export const YES = OKABE_ITO.blue, NO = OKABE_ITO.vermillion;

/** A slider labeled with TeX that shows its value (such as "\varepsilon = 0.10"), rewritten as the value changes. */
export function addMathSlider(
  env: FigureEnv, label: (value: number) => string, o: { min: number; max: number; step: number; value: number; color?: string },
  input: (value: number) => void,
): HTMLInputElement {
  let shown = "";
  const show = (v: number) => {
    const tex = label(v);
    if (tex !== shown) { shown = tex; span.innerHTML = mathLabel(tex); }
  };
  const slider = addSlider(env, "", o, v => { input(v); show(v); });
  const span = slider.previousElementSibling as HTMLElement;
  show(o.value);
  return slider;
}

/** Keeps labels placed later off a plot's axes (the lines x = 0 and y = 0, where they are in view). */
export function avoidAxes(s: Scene, p: Plot2D): void {
  const [x0, x1] = p.xRange, [y0, y1] = p.yRange;
  if (x0 <= 0 && x1 >= 0) avoidPath(s, [p.px(0, y0), p.px(0, y1)]);
  if (y0 <= 0 && y1 >= 0) avoidPath(s, [p.px(x0, 0), p.px(x1, 0)]);
}

/**
 * The corners of an arrowhead whose tip is a little past the canvas point `to`, pointing away from `from`: the tip, a
 * back corner, a notch on the axis, and the other back corner. It is long and narrow (its length is `size`, its width
 * about 0.76 `size`), so that its direction is clear at a glance, as on a curve whose direction matters, such as a
 * Nyquist plot. Empty if `from` and `to` are the same point.
 */
export function arrowheadPoints(from: [number, number], to: [number, number], size: number): [number, number][] {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  if (len === 0) return [];
  const ux = (to[0] - from[0]) / len, uy = (to[1] - from[1]) / len;
  const half = size * 0.6, wide = size * 0.38;
  return [
    [to[0] + ux * half, to[1] + uy * half],
    [to[0] - ux * half - uy * wide, to[1] - uy * half + ux * wide],
    [to[0] - ux * half * 0.55, to[1] - uy * half * 0.55],
    [to[0] - ux * half + uy * wide, to[1] - uy * half - ux * wide],
  ];
}

/** Fills the arrowhead of `arrowheadPoints` in `color`. */
export function arrowhead(ctx: CanvasRenderingContext2D, from: [number, number], to: [number, number], color: string, size: number): void {
  const pts = arrowheadPoints(from, to, size);
  if (!pts.length) return;
  ctx.beginPath();
  ctx.moveTo(...pts[0]);
  for (const q of pts.slice(1)) ctx.lineTo(...q);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** Arrowheads along a polyline (canvas points, in the direction of travel) at these fractions of its length. */
export function arrowsAlong(ctx: CanvasRenderingContext2D, pts: [number, number][], fractions: number[], color: string, size: number): void {
  const lengths = [0];
  for (let i = 1; i < pts.length; i++) lengths.push(lengths[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = lengths[lengths.length - 1];
  for (const f of fractions) {
    const i = lengths.findIndex(l => l >= f * total);
    if (i > 0) arrowhead(ctx, pts[Math.max(0, i - 2)], pts[i], color, size);
  }
}
