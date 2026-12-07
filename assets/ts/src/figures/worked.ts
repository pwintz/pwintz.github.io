// ╭───────────────────────────────────────────────────────────────╮
// │     Figures with no drawing: numbers typed in, worked out      │
// ╰───────────────────────────────────────────────────────────────╯
// The layout shared by the figures that work out a calculation from what the reader types, in place of a drawing
// (data_summary.ts, truth_table.ts, determinant.ts, and others; permutation_count.ts has its own, older one): a box in
// the flow of the page, with the boxes to type in at its top, the calculations below them, and a note at the bottom
// (why something is undefined, or what is wrong with what was typed).
//
// The calculations are blocks of TeX lines. In each block, the left side of the first equation (such as \bar{x}) is
// on the left, and the right sides, each starting with "=", are lined up in a column on its right.

import { keepNumberChars } from "../common/number_input";
import { mathHTML } from "../common/mathjax";
import { FigureEnv } from "./widget";

export interface WorkedBox {
  /** The box, in place of the canvas. */
  box: HTMLElement;
  /** A line at the top of the box, for the boxes to type in. */
  head: HTMLElement;
  /** The calculations. */
  body: HTMLElement;
  /** A note below the calculations, hidden while it is empty. */
  note: HTMLElement;
}

/** Hides the canvas and puts a box for the calculations in its place. */
export function workedBox(env: FigureEnv): WorkedBox {
  env.canvas.style.display = "none";
  const box = document.createElement("div");
  box.className = "dict-figure__box dict-figure__worked";
  const head = document.createElement("div");
  head.className = "dict-figure__worked-head";
  const body = document.createElement("div");
  body.className = "dict-figure__worked-body";
  body.setAttribute("aria-live", "polite");
  const note = document.createElement("p");
  note.className = "dict-figure__note";
  note.setAttribute("aria-live", "polite");
  note.hidden = true;
  box.append(head, body, note);
  env.figure.querySelector(".dict-figure__stage")!.append(box);
  return { box, head, body, note };
}

/**
 * Sets an element's HTML only when it changes, so that it doesn't flicker or repeat itself to screen readers. A note
 * is hidden while it is empty.
 */
export function setHTML(el: HTMLElement, html: string): void {
  if (el.classList.contains("dict-figure__note")) el.hidden = html === "";
  if (el.dataset.html === html) return;
  el.dataset.html = html;
  el.innerHTML = html;
}

/** A block of a calculation: the left side of the first equation, and the right sides, each starting with "=". */
export interface Block {
  left: string;
  lines: string[];
  /** A heading above the block (plain text), such as "Median", when the figure works out several things. */
  title?: string;
}

/** The HTML of blocks of TeX lines, typeset by MathJax (which calls `render` once it is ready, if it isn't yet). */
export function blocksHTML(blocks: Block[], render: () => void): string {
  const tex = (t: string) => (t ? mathHTML(`\\displaystyle ${t}`, render) : "");
  return blocks.map(block => {
    const rows = block.lines.length ? block.lines : [""];
    const cells = rows.map((line, i) => `<div>${i === 0 ? tex(block.left) : ""}</div><div>${tex(line)}</div>`).join("");
    const title = block.title ? `<div class="dict-figure__worked-title">${block.title}</div>` : "";
    return `${title}<div class="dict-figure__worked-grid">${cells}</div>`;
  }).join("");
}

/**
 * The HTML of equations in one block, each with its own left side, such as c₀ = …, c₁ = …, lined up on their "=" signs.
 * A row with `mark` is tinted.
 */
export function rowsHTML(rows: { left: string; line: string; mark?: boolean }[], render: () => void): string {
  const tex = (t: string) => (t ? mathHTML(`\\displaystyle ${t}`, render) : "");
  const cells = rows.map(r => `<div${r.mark ? ' class="is-marked"' : ""}>${tex(r.left)}</div><div${r.mark ? ' class="is-marked"' : ""}>${tex(r.line)}</div>`).join("");
  return `<div class="dict-figure__worked-grid">${cells}</div>`;
}

/** A span to be filled with typeset TeX by fillTex. */
export function texSpan(tex: string): HTMLElement {
  const span = document.createElement("span");
  span.dataset.tex = tex;
  return span;
}

/** Typesets the spans made by texSpan in an element (once MathJax is ready: until then, it calls `render` when it is). */
export function fillTex(el: HTMLElement, render: () => void): void {
  for (const span of el.querySelectorAll<HTMLElement>("[data-tex]")) {
    const html = mathHTML(span.dataset.tex!, render);
    if (span.dataset.shown !== html) {
      span.dataset.shown = html;
      span.innerHTML = html;
    }
  }
}

/**
 * A box to type text in, tinted in `color` (as #rrggbb), that calls `input` whenever its text changes. With `numeric`, it
 * takes only the characters of a real number; with `chars`, only the characters that `chars` keeps (see
 * ../common/number_input.ts). With `readOnly`, it shows its value but can't be changed (for an example about that value).
 */
export function textField(label: string, value: string, input: () => void, o: { width?: string; color?: string; numeric?: boolean; chars?: (text: string) => string; readOnly?: boolean } = {}): HTMLInputElement {
  const field = document.createElement("input");
  Object.assign(field, { type: "text", value, autocomplete: "off", spellcheck: false });
  if (o.numeric) field.inputMode = "decimal";
  field.className = "dict-figure__field";
  field.setAttribute("aria-label", label);
  if (o.width) field.style.width = o.width;
  field.style.setProperty("--number-color", o.color ?? "#5a6e8c");
  if (o.readOnly) field.readOnly = true;
  if (o.chars) keepNumberChars(field, o.chars);
  else if (o.numeric) keepNumberChars(field);
  field.addEventListener("input", input);
  return field;
}

/** A label in the head of a worked box, such as "Data:" (HTML). */
export function headLabel(html: string): HTMLElement {
  const span = document.createElement("span");
  span.className = "dict-figure__worked-label";
  span.innerHTML = html;
  return span;
}
