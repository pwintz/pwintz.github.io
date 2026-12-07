// ╭───────────────────────────────────────────────────────────────╮
// │                        Diagonalization                         │
// ╰───────────────────────────────────────────────────────────────╯
// The page /tools/diagonalization/ (collections/_pages/diagonalization.html): practice problems
// worked in steps (diagonalization/practice_page.ts), with a picture of the problem's matrix acting
// on a vector, in the plane or in space (diagonalization/visualizer.ts). The math is in
// diagonalization/diag_math.ts.
//
// One problem: the practice problem is the one drawn. With "Design your own problems", the matrix
// (and the power k) can be typed in the form below the kind of problem, or an example loaded.

import { keepNumberChars } from "./common/number_input";
import { setupHelp } from "./common/help";
import { setupPanels } from "./common/panels";
import { loadJSON, saveJSON } from "./common/storage";
import { Fraction, parseEntry, reduce } from "./matrix/fraction";
import { EXAMPLES, Kind, Problem, kindSize, problemError, usesPower } from "./diagonalization/diag_math";
import { PIN_KEY, setupPracticePage } from "./diagonalization/practice_page";
import { setupVisualizer } from "./diagonalization/visualizer";

const fracText = (x: Fraction) => { const f = reduce(x); return f.den === 1n ? `${f.num}` : `${f.num}/${f.den}`; };

function initPage(): void {
  const kindSelect = document.getElementById("dg-kind") as HTMLSelectElement;
  const design = document.getElementById("dg-design") as HTMLDivElement;
  const designError = document.getElementById("dg-design-error") as HTMLParagraphElement;
  const exampleSelect = document.getElementById("dg-example") as HTMLSelectElement;

  // ⋘──────── The design form: boxes for A, and for k when the problem uses a power ────────⋙
  let entries: HTMLInputElement[][] = [];
  let kBox: HTMLInputElement | null = null;
  let formShape = "";

  function entry(label: string): HTMLInputElement {
    const input = document.createElement("input");
    input.className = "dg-design-entry";
    keepNumberChars(input);
    input.inputMode = "decimal";
    input.autocomplete = "off";
    input.setAttribute("aria-label", label);
    input.addEventListener("change", () => applyDesign());
    input.addEventListener("keydown", e => { if (e.key === "Enter") applyDesign(); });
    return input;
  }

  function fillDesign(p: Problem): void {
    const n = kindSize(p.kind);
    const shape = `${n}-${usesPower(p.kind)}`;
    if (shape !== formShape) {
      formShape = shape;
      const item = document.createElement("span");
      item.className = "dg-design-item";
      const name = document.createElement("span");
      name.innerHTML = "<i>A</i> =";
      const bracket = document.createElement("span");
      bracket.className = "dg-bracket";
      bracket.style.gridTemplateColumns = `repeat(${n}, auto)`;
      entries = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => entry(`Row ${i + 1}, column ${j + 1} of A`)));
      bracket.append(...entries.flat());
      item.append(name, bracket);
      const items: HTMLElement[] = [item];
      kBox = null;
      if (usesPower(p.kind)) {
        const label = document.createElement("label");
        label.className = "dg-design-item";
        const text = document.createElement("span");
        text.textContent = "Power k =";
        kBox = entry("The power k");
        label.append(text, kBox);
        items.push(label);
      }
      design.replaceChildren(...items);
    }
    p.A.forEach((row, i) => row.forEach((x, j) => { entries[i][j].value = fracText(x); }));
    if (kBox) kBox.value = `${p.k ?? 3}`;
    designError.hidden = true;
  }

  /** The problem in the boxes, if they make one, or a message saying what's wrong. */
  function readDesign(): Problem | string {
    const kind = kindSelect.value as Kind;
    try {
      const A = entries.map((row, i) => row.map((input, j) => {
        const x = input.value.trim() === "" ? null : parseEntry(input.value);
        if (x === null) throw new Error(`Enter a number like 3, -2, or 1/2 in row ${i + 1}, column ${j + 1}.`);
        return reduce(x);
      }));
      const p: Problem = { kind, A };
      if (usesPower(kind)) {
        const k = Number(kBox?.value.trim());
        if (!Number.isInteger(k)) throw new Error("Enter a whole number from 1 to 12 for the power k.");
        p.k = k;
      }
      return problemError(p) ?? p;
    } catch (e) {
      return (e as Error).message;
    }
  }

  function applyDesign(): void {
    const p = readDesign();
    if (typeof p === "string") {
      designError.textContent = p;
      designError.hidden = false;
      return;
    }
    designError.hidden = true;
    loadDesigned(p);
  }

  function loadDesigned(p: Problem): void {
    practice.show(p);
    visualizer.show(p);
    fillDesign(p);
  }

  const visualizer = setupVisualizer();
  const practice = setupPracticePage({
    onLoad(p) {
      visualizer.show(p);
      fillDesign(p);
    },
    onStatus({ finished }) {
      visualizer.setFinished(finished);
    },
  });

  exampleSelect.addEventListener("change", () => {
    const p = EXAMPLES[exampleSelect.value];
    exampleSelect.value = "";  // So the same example can be chosen again
    if (!p) return;
    kindSelect.value = p.kind;
    loadDesigned(p);
  });

  setupHelp("dg");
  const panels = setupPanels("dg", () =>
    saveJSON(PIN_KEY, panels.list.map((panel, i) => (panels.isPinned(panel) ? i : -1)).filter(i => i >= 0)));
  for (const i of loadJSON<number[]>(PIN_KEY) ?? []) {
    if (panels.list[i]) panels.setPinned(panels.list[i], true);
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initPage);
  else initPage();
}
