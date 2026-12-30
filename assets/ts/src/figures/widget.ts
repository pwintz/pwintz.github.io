// ╭───────────────────────────────────────────────────────────────╮
// │            What a dictionary figure's widget is given           │
// ╰───────────────────────────────────────────────────────────────╯
// _includes/dictionary-figure.html makes a <figure> with a canvas, a box for controls (such as a
// slider), and a box over the canvas for live text (the readout). ../dictionary_figures.ts finds the widget named
// in the figure's data-widget attribute and calls it once with this environment; the widget sets
// up its state and controls and returns the function that draws a frame.

import { mathHTML } from "../common/mathjax";
import { Scene, SPAN_GRID } from "../common/scene3d";
import { Pt } from "./geometry";

export interface FigureEnv {
  figure: HTMLElement;
  canvas: HTMLCanvasElement;
  scene: Scene;
  /**
   * For sliders, menus, and buttons: a panel beside the canvas (below it only on a narrow screen, where there is no room
   * beside it), so that the reader sees the controls next to the drawing.
   */
  controls: HTMLElement;
  /**
   * A box over a corner of the canvas for text that describes what the figure shows now (see `showReadout`). Text that
   * changes with the figure goes on the figure, never in a line below it.
   */
  readout: HTMLElement;
  /** A box over a corner of the canvas for the calculations behind the figure (see `showCalc`). */
  calc: HTMLElement;
  /** A box over a corner of the canvas for the key to the figure's symbols (see `showKey`). */
  key: HTMLElement;
  /** The figure's `params` from the front matter. */
  params: Record<string, unknown>;
  /** Asks for a new frame (at most one per animation frame). */
  redraw(): void;
}

export type Widget = (env: FigureEnv) => () => void;

/**
 * A version of a figure, chosen with a button above the canvas (see `choices` in ../dictionary_figures.ts): its `label`
 * (HTML) for the button, and its own params, which replace the figure's params of the same names.
 */
export interface ChoiceSpec { label: string; description?: string; [param: string]: unknown }

/** The params of a choice: the figure's params, without the choices, and with the choice's own params in their place. */
export function choiceParams(params: Record<string, unknown>, choice: ChoiceSpec): Record<string, unknown> {
  const { choices: _c, choice_label: _l, choice: _i, ...base } = params;
  const { label: _label, description: _d, ...own } = choice;
  return { ...base, ...own };
}

/** The index of the choice shown first: the params' `choice` (a number, from 0), within the list (default 0). */
export const firstChoice = (params: Record<string, unknown>, count: number) =>
  Math.min(count - 1, Math.max(0, Math.round(Number(params.choice ?? 0)) || 0));

/** Starts a frame of a plot of ℝ², with the grid unless the params say `grid: false`. */
export function beginPlane(env: FigureEnv, center: Pt, extent: number): void {
  env.scene.begin(env.canvas, { dim: 2, yaw: 0, pitch: 0, perspective: false, center: [center[0], center[1], 0], extent });
  if (env.params.grid !== false) env.scene.gridAndAxes(SPAN_GRID);
}

/** A label font for names of points and sets, enlarged on a large plot. */
export const labelFont = (scene: Scene) => `${scene.px(17)}px serif`;

/**
 * The gap, in pixels, between a point's dot and its label (from the dot's edge to the nearest edge or corner of the
 * label), the same in every figure. Pass `pointGap(scene, dotRadius)` as the gap of `Scene.labelAway`.
 */
export const POINT_LABEL_GAP = 5;

/**
 * The gap to pass to `Scene.labelAway` for the label of a dot of radius `dotRadius` pixels, so that the label is
 * `POINT_LABEL_GAP` pixels from the dot's edge. (`labelAway` scales its gap with the size of the text, but the dots and this
 * gap stay the same size.)
 */
export const pointGap = (scene: { textScale: number }, dotRadius: number) => (dotRadius + POINT_LABEL_GAP) / scene.textScale;

/**
 * Anchors for the label of a point at a canvas point, in order of preference: centered above, to the right, below,
 * and to the left; then the diagonals, up-right first.
 */
export function pointAnchors(x: number, y: number): [number, number, number, number][] {
  return [90, 0, -90, 180, 45, 135, -45, -135].map((deg): [number, number, number, number] => {
    const t = (deg * Math.PI) / 180;
    // Rounded, so that the sides are exactly 0 and ±1 (and not −0).
    return [x, y, Math.round(Math.cos(t) * 1e12) / 1e12 + 0, Math.round(-Math.sin(t) * 1e12) / 1e12 + 0];
  });
}

/** The direction (in pixels, y down) from a label's point to the label for a `label_side`, or null for an unknown side. */
export function sideDirection(side: string): [number, number] | null {
  if (side === "center") return [0, 0];
  if (!/^(n|s|e|w|ne|nw|se|sw)$/.test(side)) return null;
  const x = (side.includes("e") ? 1 : 0) - (side.includes("w") ? 1 : 0);
  const y = (side.includes("s") ? 1 : 0) - (side.includes("n") ? 1 : 0);
  const len = Math.hypot(x, y);
  return [x / len, y / len];
}

/** The anchors for a point's label: on its `side` (see `sideDirection`), if one is given, or else `pointAnchors`. */
export function sideAnchors(x: number, y: number, side?: string): [number, number, number, number][] {
  const dir = side ? sideDirection(side) : null;
  return dir ? [[x, y, dir[0], dir[1]]] : pointAnchors(x, y);
}

/** Anchors for `Scene.labelAway` around a canvas point, in order of preference: up-right first, then around. */
export function anchorsAround(x: number, y: number): [number, number, number, number][] {
  return [45, 135, -45, -135, 90, 0, 180, -90].map((deg): [number, number, number, number] => {
    const t = (deg * Math.PI) / 180;
    return [x, y, Math.cos(t), -Math.sin(t)];
  });
}

/** Two decimals with a typographic minus, so the readout's width doesn't chatter while dragging. */
export const fixed = (v: number, digits = 2) => {
  const s = v.toFixed(digits);
  // −0.00 reads as a different number from 0.00.
  return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−");
};

/** The number of decimals in a grid step such as a drag's `snap`: 0 for 1, 1 for 0.5 or 0.1, and 2 for 0.25. */
export function snapDecimals(snap: number): number {
  for (let d = 0; d < 6; d++) if (Math.abs(snap * 10 ** d - Math.round(snap * 10 ** d)) < 1e-9) return d;
  return 6;
}

/**
 * A slider in the figure's control panel (beside the canvas), with its label (HTML) beside it. Calls `input` with each
 * new value. `o.color` fills the slider's track and thumb in the color of the quantity it sets.
 */
export function addSlider(
  env: FigureEnv, labelHtml: string, o: { min: number; max: number; step: number; value: number; color?: string },
  input: (value: number) => void,
): HTMLInputElement {
  const label = document.createElement("label");
  label.className = "dict-figure__slider";
  // In a span, so that the words and any math in the label stay on one line, above the slider.
  label.innerHTML = `<span>${labelHtml}</span>`;
  const slider = document.createElement("input");
  Object.assign(slider, { type: "range", min: String(o.min), max: String(o.max), step: String(o.step), value: String(o.value) });
  // A colored slider: its track filled up to the thumb (--fill), in the color, and light gray after it.
  const fill = () => slider.style.setProperty("--fill", `${(100 * (Number(slider.value) - o.min)) / (o.max - o.min || 1)}%`);
  if (o.color) { slider.classList.add("dict-figure__colored-slider"); slider.style.setProperty("--slider-color", o.color); fill(); }
  slider.addEventListener("input", () => { if (o.color) fill(); input(Number(slider.value)); env.redraw(); });
  label.append(slider);
  env.controls.append(label);
  return slider;
}

/**
 * Puts the figure's controls in a box above the canvas instead of beside it, so that the drawing gets the figure's
 * whole width (for a wide drawing, such as a probability tree).
 */
export function controlsAbove(env: FigureEnv): void {
  env.controls.classList.add("dict-figure__controls--above");
}

/**
 * Puts the figure's controls in a row below the canvas instead of beside it, for controls that act on the drawing
 * right above them, such as sliders that move a fitted curve away from the best fit.
 */
export function controlsBelow(env: FigureEnv): void {
  env.controls.classList.add("dict-figure__controls--below");
}

/**
 * A group of controls under a heading (HTML) in the figure's control panel, such as the settings of a system and those of
 * its input. Returns the group: move controls into it (each `add…` call puts its control in the panel). In a panel
 * above or below the canvas, the heading goes at the left of its row of controls.
 */
export function addControlGroup(env: FigureEnv, headingHtml: string): HTMLElement {
  const group = document.createElement("div");
  group.className = "dict-figure__group";
  group.setAttribute("role", "group");
  const heading = document.createElement("div");
  heading.className = "dict-figure__group-heading";
  heading.id = `dict-figure-group-${Math.random().toString(36).slice(2)}`;
  heading.innerHTML = headingHtml;
  group.setAttribute("aria-labelledby", heading.id);
  group.append(heading);
  env.controls.append(group);
  return group;
}

/** A menu in the figure's control panel (beside the canvas), with its label (HTML) beside it. Calls `change` with each new choice. */
export function addSelect<T extends string>(
  env: FigureEnv, labelHtml: string, options: [value: T, text: string][], value: T, change: (value: T) => void,
): HTMLSelectElement {
  const label = document.createElement("label");
  label.className = "dict-figure__select";
  // In a span, so that the words and any math in the label stay together, before the menu (or above it, if there isn't
  // room for both on a line).
  label.innerHTML = `<span>${labelHtml}</span>`;
  const select = document.createElement("select");
  for (const [v, text] of options) select.add(new Option(text, v, v === value, v === value));
  select.addEventListener("change", () => { change(select.value as T); env.redraw(); });
  label.append(select);
  env.controls.append(label);
  return select;
}

/**
 * Sets a menu's width to fit the widest of `texts` (such as the options of every list that the menu can show), so that
 * the panel keeps its layout when the menu's options change. Call it once the menu is shown (its font is known then);
 * returns whether it could.
 */
export function fitMenuWidth(select: HTMLSelectElement, texts: string[]): boolean {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx || !select.offsetParent) return false;
  const style = getComputedStyle(select);
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const widest = Math.max(0, ...texts.map(t => ctx.measureText(t).width));
  // Room for the padding (with the chevron) and the borders, as the menu has them now.
  const room = select.offsetWidth - select.clientWidth + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  select.style.width = `${Math.ceil(widest + room + 2)}px`;
  return true;
}

/**
 * Buttons, one per choice (its text is HTML), with the chosen one pressed: easier to notice than a menu, for a choice
 * that the figure is about. They go in a row above the canvas, or, with a `corner`, in a list in a box over that corner
 * of the canvas (which the drawing should keep clear of: the box is returned). Each option can have a color (as
 * #rrggbb), such as the color of the set it shows. Calls `change` with each new choice.
 */
export function addChoices<T extends string>(
  env: FigureEnv, labelHtml: string, options: [value: T, html: string, color?: string][], value: T, change: (value: T) => void,
  corner?: Corner,
): HTMLElement {
  const row = document.createElement("div");
  row.className = corner ? "dict-figure__box dict-figure__choices dict-figure__choices--box" : "dict-figure__choices";
  if (corner) row.dataset.corner = corner;
  row.setAttribute("role", "group");
  const label = document.createElement("span");
  label.className = "dict-figure__choices-label";
  label.innerHTML = labelHtml;
  row.append(label);
  const buttons = options.map(([v, text, color]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dict-figure__choice";
    button.innerHTML = `<span>${text}</span>`;
    if (color) button.style.setProperty("--choice-color", color);
    button.setAttribute("aria-pressed", String(v === value));
    button.addEventListener("click", () => {
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      change(v);
      env.redraw();
    });
    row.append(button);
    return button;
  });
  label.id ||= `dict-figure-choices-${Math.random().toString(36).slice(2)}`;
  row.setAttribute("aria-labelledby", label.id);
  if (corner) env.figure.querySelector(".dict-figure__stage")?.append(row);
  else env.figure.querySelector(".dict-figure__body")?.before(row);
  return row;
}

/** A button in the figure's control panel (beside the canvas). */
export function addButton(env: FigureEnv, text: string, click: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "dict-figure__button";
  button.textContent = text;
  button.addEventListener("click", click);
  env.controls.append(button);
  return button;
}

/** A whole number of degrees, such as "63°", with a typographic minus. */
export const degrees = (radians: number) => `${Math.round((radians * 180) / Math.PI)}°`.replace("-", "−");

/** A number without its sign: steady numbers keep room for digits only, since a gap for a sign looks like a typo. */
const unsigned = (text: string) => text.replace(/^[−-]/, "");

/**
 * A number in a readout that keeps the width of the widest of `widest` (strings formatted the same way, such as
 * the number's extremes), so that the text after it doesn't shift when the number gains or loses a digit. The number
 * is right-aligned in that width, like a counter, so its last digit stays put. (A number at the end of a line needs
 * none of this.)
 */
export const steady = (text: string, ...widest: string[]) =>
  `<span class="dict-figure__num">${widest.map(w => `<span class="dict-figure__num-room" aria-hidden="true">${unsigned(w)}</span>`).join("")}<span>${text}</span></span>`;

/** `fixed(v, digits)` in a readout, as wide as the widest value from `lo` to `hi` (see `steady`). */
export const steadyFixed = (v: number, lo: number, hi: number, digits = 2) =>
  steady(fixed(v, digits), fixed(lo, digits), fixed(hi, digits));

/**
 * `degrees(radians)` in a readout, as wide as the widest angle from `lo` to `hi` radians (see `steady`). An angle with
 * no bound (a rotation can be any number of turns) gets room for three digits, and grows past that.
 */
export const steadyDegrees = (radians: number, lo = -Infinity, hi = Infinity) => {
  const room = (r: number) => (Number.isFinite(r) ? degrees(r) : `${r < 0 ? "−" : ""}000°`);
  return steady(degrees(radians), room(lo), room(hi));
};

export type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

/**
 * Shows the calculations behind the figure, one line of TeX each, typeset by MathJax in a box over a corner of the
 * canvas, where they are larger and easier to notice than in the readout below it. No lines hide the box. The
 * figure's `calc_corner` param, if given, overrides `corner`, for a drawing that would be covered there.
 */
export function showCalc(env: FigureEnv, lines: string[], corner: Corner = "top-left"): void {
  const box = env.calc;
  // Until MathJax is ready, mathHTML gives a hidden placeholder, and redraws the figure once it is.
  const html = lines.map(line => `<div>${mathHTML(line, env.redraw)}</div>`).join("");
  box.hidden = lines.length === 0;
  box.dataset.corner = String(env.params.calc_corner ?? corner);
  // Rewriting the box only when it changes keeps it from flickering and from repeating itself to screen readers.
  if (calcShown.get(box) !== html) {
    calcShown.set(box, html);
    box.innerHTML = html;
  }
  fitWidth(box);
  const height = box.hidden ? 0 : box.offsetHeight;
  if (calcHeight.get(box) !== height) {
    calcHeight.set(box, height);
    env.redraw();
  }
}
const calcHeight = new WeakMap<HTMLElement, number>();

/**
 * Shrinks the text of a box over the canvas (calculations or key) until it fits inside the box, whose width is at most
 * the canvas's less a margin, so that a long line on a narrow canvas never sticks out past the box's border.
 */
function fitWidth(box: HTMLElement): void {
  box.style.fontSize = "";
  if (box.hidden || box.clientWidth === 0) return;
  const over = box.scrollWidth / box.clientWidth;
  if (over <= 1.001) return;
  const base = parseFloat(getComputedStyle(box).fontSize);
  // Padding is in em, so it shrinks with the text; a little extra makes up for the rounding of the widths.
  box.style.fontSize = `${(0.98 * base) / over}px`;
}
const calcShown = new WeakMap<HTMLElement, string>();

/**
 * Shows text (HTML) that describes what the figure shows now, on the figure (live text never goes in a line below the
 * figure): in the panel of controls, under the sliders and menus, if the figure has any, and otherwise in a box over a
 * corner of the canvas. Empty text hides the box. The figure's `readout_corner` param, if given, overrides `corner`,
 * for a drawing that would be covered there. Over the canvas, the box overlays the drawing without moving it, so that
 * the plot doesn't jump when the text appears, disappears, or wraps differently.
 */
export function showReadout(env: FigureEnv, html: string, corner: Corner = "bottom-left", opts: ReadoutOptions = {}): void {
  const box = env.readout;
  const inPanel = !opts.onCanvas && [...env.controls.children].some(c => c !== box);
  const home = inPanel ? env.controls : env.canvas.parentElement!;
  // A widget can move the box into a panel of its own (dict-figure__panel, as venn.ts does); it stays there, since moving
  // it each frame would restart its pop animation, making it flash.
  if (box.parentElement !== home && !box.parentElement?.classList.contains("dict-figure__panel")) home.append(box);
  const wasHidden = box.hidden;
  box.hidden = html === "";
  // A verdict (the point of the figure, such as "v is an eigenvector") stands out: larger text in a white box outlined in the
  // color of the part of the drawing it is about, and a short pop each time it appears.
  box.classList.toggle("dict-figure__readout--verdict", opts.accent !== undefined);
  box.classList.toggle("dict-figure__readout--instruction", opts.instruction === true && html !== "");
  box.classList.toggle("dict-figure__readout--calc", opts.calc === true);
  if (opts.accent !== undefined) box.style.setProperty("--readout-accent", opts.accent);
  else box.style.removeProperty("--readout-accent");
  if (opts.accent !== undefined && wasHidden && !box.hidden) {
    box.classList.remove("dict-figure__readout--pop");
    void box.offsetWidth; // Restarts the animation.
    box.classList.add("dict-figure__readout--pop");
  }
  box.dataset.corner = String(env.params.readout_corner ?? corner);
  // Rewriting the box only when it changes keeps it from flickering and from repeating itself to screen readers.
  if (readoutShown.get(box) !== html) {
    readoutShown.set(box, html);
    box.innerHTML = html;
  }
}
const readoutShown = new WeakMap<HTMLElement, string>();

export interface ReadoutOptions {
  /** Marks the readout as the figure's verdict, in a prominent white box outlined in this color (see showReadout). */
  accent?: string;
  /** Marks the readout as an instruction to the reader (see showInstruction). */
  instruction?: boolean;
  /**
   * Puts the box over a corner of the canvas even when the figure has controls, such as a conclusion that belongs below
   * the drawing while the controls are above it (controlsAbove). Pass the readout to canvasRect to keep the drawing
   * clear of it.
   */
  onCanvas?: boolean;
  /** Styles the box like the calculations (showCalc): as large, and as wide as they need, for a second calculation box. */
  calc?: boolean;
}

/**
 * Shows an instruction to the reader, such as "Drag a, b, c, and d", in a box over a corner of the canvas, marked as an
 * instruction by a tinted background and a light bulb. An empty `html` hides the box. Figures have no
 * captions; what the reader can do goes here instead.
 */
export function showInstruction(env: FigureEnv, html: string, corner: Corner = "top-left"): void {
  showReadout(env, html, corner, { instruction: true });
}

/**
 * Shows an instruction, styled as `showInstruction`'s, in a box of its own over a corner of the canvas, for a figure
 * whose readout box already holds something else (such as a verdict). An empty `html` hides the box. Returns the box.
 */
export function showInstructionBox(env: FigureEnv, html: string, corner: Corner = "top-right"): HTMLElement {
  let box = instructionBoxes.get(env.canvas);
  if (!box) {
    box = document.createElement("div");
    box.className = "dict-figure__box dict-figure__readout dict-figure__readout--instruction";
    box.hidden = true;
    env.canvas.parentElement!.append(box);
    instructionBoxes.set(env.canvas, box);
  }
  box.hidden = html === "";
  box.dataset.corner = corner;
  if (box.innerHTML !== html) box.innerHTML = html;
  return box;
}
const instructionBoxes = new WeakMap<HTMLCanvasElement, HTMLElement>();

/** The styles of a line in a figure's key, with the dashes that draw each (stroke-dasharray, over a length of 24). */
const LINE_DASHES = { solid: "", dashed: "6 3", dotted: "2 2.4", "dash-dotted": "13 4 3 4" };
export type LineStyle = keyof typeof LINE_DASHES;

/** What stands for an object in a key: a line in the style that the object is drawn in, or another symbol (HTML), such as "●". */
export type KeySymbol = { line: LineStyle; symbol?: undefined } | { symbol: string; line?: undefined };

/** An entry of a key: its symbol, the symbol's color, and what it stands for (HTML). */
export type KeyEntry = KeySymbol & {
  color: string;
  label: string;
  /** Names a part of the figure that the reader can point at in the key (see hoverKey). */
  id?: string;
};

/** A key's symbol as HTML. Lines have the same length in every figure (`.dict-figure__key-line` in _distinctions.scss). */
export function keySymbolHTML(entry: KeySymbol): string {
  if (entry.line === undefined) return entry.symbol;
  const dashes = LINE_DASHES[entry.line];
  return `<svg class="dict-figure__key-line" viewBox="0 0 24 4" aria-hidden="true"><path d="M0 2H24" fill="none" stroke="currentColor" stroke-width="2.5"${dashes && ` stroke-dasharray="${dashes}"`}/></svg>`;
}

/**
 * Shows a key to the figure's symbols in a box over a corner of the canvas: each entry is a line or another symbol, drawn
 * in its color, and what it stands for. No entries hide the box. The figure's `key_corner` param, if given, overrides
 * `corner`.
 */
export function showKey(env: FigureEnv, entries: KeyEntry[], corner: Corner = "top-right"): void {
  const box = env.key;
  const html = entries.map(e => {
    const attrs = e.id === undefined ? "" : ` data-key-id="${e.id}" tabindex="0"`;
    return `<div${attrs}><span class="dict-figure__key-symbol" style="color: ${e.color}">${keySymbolHTML(e)}</span> ${e.label}</div>`;
  }).join("");
  box.hidden = entries.length === 0;
  box.dataset.corner = String(env.params.key_corner ?? corner);
  if (calcShown.get(box) !== html) {
    calcShown.set(box, html);
    box.innerHTML = html;
  }
  fitWidth(box);
  const height = box.hidden ? 0 : box.offsetHeight;
  if (calcHeight.get(box) !== height) {
    calcHeight.set(box, height);
    env.redraw();
  }
}

/**
 * Calls `onHover` with the id of the key's entry under the pointer (or focused), and with null once there is none, for
 * the entries of showKey that have an id.
 */
export function hoverKey(env: FigureEnv, onHover: (id: string | null) => void): void {
  const box = env.key;
  const entry = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>("[data-key-id]")?.dataset.keyId ?? null;
  box.addEventListener("pointerover", e => onHover(entry(e)));
  box.addEventListener("pointerleave", () => onHover(null));
  box.addEventListener("focusin", e => onHover(entry(e)));
  box.addEventListener("focusout", () => onHover(null));
}

/** Highlights the key's entry with this id, and no other. */
export function markKey(env: FigureEnv, id: string | null): void {
  for (const row of env.key.querySelectorAll<HTMLElement>("[data-key-id]")) row.classList.toggle("is-active", row.dataset.keyId === id);
}

/**
 * Information about points of the figure, shown in a tip while the pointer is over one (or after a tap on one). Each
 * frame, the widget calls `clear` and then `add` for each point, with its position on the canvas and the tip's HTML.
 */
export class HoverTips {
  private points: { x: number; y: number; html: string }[] = [];
  private tip: HTMLElement;
  private at: [number, number] | null = null;

  constructor(private env: FigureEnv, private radius = 9) {
    this.tip = document.createElement("div");
    this.tip.className = "dict-figure__tip";
    this.tip.hidden = true;
    env.canvas.parentElement!.append(this.tip);
    const canvas = env.canvas;
    const track = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      this.at = [e.clientX - r.left, e.clientY - r.top];
      this.update();
    };
    canvas.addEventListener("pointermove", track);
    canvas.addEventListener("pointerdown", track);
    canvas.addEventListener("pointerleave", () => { this.at = null; this.update(); });
  }

  clear(): void {
    this.points = [];
  }

  add(x: number, y: number, html: string): void {
    this.points.push({ x, y, html });
  }

  /** Shows the tip of the point nearest the pointer, if it is close enough, or hides the tip. (Call after a frame.) */
  update(): void {
    const near = this.at && nearestWithin(this.points, this.at, this.radius);
    this.tip.hidden = !near;
    if (!near) return;
    if (this.tip.dataset.html !== near.html) {
      this.tip.dataset.html = near.html;
      this.tip.innerHTML = near.html;
    }
    this.tip.style.left = `${near.x}px`;
    this.tip.style.top = `${near.y}px`;
  }
}

/** The point nearest `at` within `radius`, or null (the first, among points equally near). */
export function nearestWithin<P extends { x: number; y: number }>(points: P[], at: [number, number], radius: number): P | null {
  let best: P | null = null, bestD = radius;
  for (const p of points) {
    const d = Math.hypot(p.x - at[0], p.y - at[1]);
    if (d <= bestD && (!best || d < bestD)) { best = p; bestD = d; }
  }
  return best;
}

/** Math in a key or readout, typeset by MathJax (hidden until MathJax is ready, and then the figure is redrawn). */
export const texHTML = (env: FigureEnv, tex: string) => mathHTML(tex, env.redraw);

/** TeX in a color (written as #rrggbb), to tie a number in a calculation to the part of the figure that shows it. */
export function texColor(color: string, tex: string): string {
  const n = parseInt(color.replace("#", ""), 16);
  return `{\\color[RGB]{${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}}{${tex}}}`;
}

/** TeX for a number as fixed() or degrees() writes it: a hyphen for the minus sign (TeX spaces it as a sign), and ^\circ. */
export const texNumber = (text: string) => text.replace(/−/g, "-").replace(/°/g, "^{\\circ}");

/** About how wide a number is in TeX's math font, in em, to choose the widest of several. */
export const texNumberWidth = (text: string) =>
  [...text].reduce((w, c) => w + (/\d/.test(c) ? 0.5 : c === "." ? 0.28 : c === "−" || c === "-" ? 0.78 : c === "°" ? 0.4 : 0.5), 0);

/**
 * TeX for a number that keeps the width of the widest of `widest` (formatted the same way), right-aligned in it, so
 * that the math after it doesn't shift when the number gains or loses a digit: steady() for showCalc.
 */
export function steadyTex(text: string, ...widest: string[]): string {
  const room = widest.map(unsigned).reduce((a, b) => (texNumberWidth(b) > texNumberWidth(a) ? b : a), text);
  return room === text ? `{${texNumber(text)}}` : `{\\phantom{${texNumber(room)}}\\llap{${texNumber(text)}}}`;
}

/**
 * `fixed(v, decimals)` in TeX, as wide as `fixed(max, decimals)` (see `steadyTex`): for a number in the middle of a line
 * of showCalc that changes while the reader drags, with `max` the largest size it can have.
 */
export const steadyNumTex = (v: number, decimals: number, max: number) => steadyTex(fixed(v, decimals), fixed(max, decimals));

/**
 * A number that `fixed(v, digits)` would round to 0, but that isn't 0, in scientific notation (such as
 * "-3.2 \\times 10^{-4}"), or null for every other number. Values within 10⁻¹² of 0 count as 0, so that round-off in a
 * value that is exactly 0 doesn't show.
 */
export function smallSciTex(v: number, digits = 2): string | null {
  if (!(Math.abs(v) >= 1e-12) || Math.abs(v) >= 0.5 * 10 ** -digits) return null;
  let exponent = Math.floor(Math.log10(Math.abs(v)));
  let mantissa = (v / 10 ** exponent).toFixed(1);
  // Rounding can carry the mantissa up to 10.
  if (Math.abs(Number(mantissa)) >= 10) { exponent += 1; mantissa = (v / 10 ** exponent).toFixed(1); }
  return `${mantissa} \\times 10^{${exponent}}`;
}

/**
 * `fixed(v, digits)` in TeX, as wide as the widest value from `lo` to `hi` (see `steadyTex`), or, for a number that
 * would round to 0 but isn't 0, the number in scientific notation (see `smallSciTex`).
 */
export const steadyFixedTex = (v: number, lo: number, hi: number, digits = 2) => {
  const sci = smallSciTex(v, digits);
  return sci === null ? steadyTex(fixed(v, digits), fixed(lo, digits), fixed(hi, digits)) : `{${sci}}`;
};

/** `degrees(radians)` in TeX, as wide as the widest angle from `lo` to `hi` radians (see `steadyTex`). */
export const steadyDegreesTex = (radians: number, lo: number, hi: number) =>
  steadyTex(degrees(radians), degrees(lo), degrees(hi));

/** Italic names in readouts: "<i>x</i>". */
export const it = (name: string) => `<i>${name}</i>`;

/**
 * A control's label in math, such as `n =` before a menu: a span that dictionary_figures.ts fills with the TeX typeset by
 * MathJax (once MathJax is ready), so that it looks like the math in the text.
 */
export const mathLabel = (tex: string) => `<span class="dict-figure__math-label" data-tex="${tex.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"></span>`;

/** HTML in which the math between $ signs, such as `$f$ is`, becomes math labels. */
export const withMathLabels = (html: string) => html.split("$").map((part, i) => (i % 2 ? mathLabel(part) : part)).join("");
