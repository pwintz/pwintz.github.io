// ╭───────────────────────────────────────────────────────────────╮
// │                  The reader's chosen notation                 │
// ╰───────────────────────────────────────────────────────────────╯
// The items in _data/notation.yml and the reader's choices among them, which are made on the Notation page
// (../notation_settings.ts) and saved in this browser. Pages that use this embed the items as JSON:
//   <script type="application/json" id="notation-data">{{ site.data.notation | jsonify }}</script>

import { loadJSON } from "./storage";

export interface NotationOption { id: string; tex: string; tex_of?: string; used_by?: string }
export interface NotationItem {
  id: string; name: string; group: string; macro: string; args?: number;
  default: string; help?: string; sample?: string; options: NotationOption[];
}
export type NotationChoices = Record<string, string>;   // {itemId: optionId}, only for items not at their defaults

export const NOTATION_KEY = "notation.choices"; // Also read by assets/js/mathjax_config.js.

// The items embedded in the page.
export function readNotationItems(): NotationItem[] {
  return JSON.parse(document.getElementById("notation-data")?.textContent ?? "[]");
}

export function loadNotationChoices(): NotationChoices {
  const saved = loadJSON<NotationChoices>(NOTATION_KEY);
  return saved && typeof saved === "object" ? saved : {};
}

export function chosenOption(item: NotationItem, choices: NotationChoices): NotationOption {
  return item.options.find((o) => o.id === choices[item.id])
    ?? item.options.find((o) => o.id === item.default)
    ?? item.options[0];
}

// The macro definitions for an item's chosen option, the same as in assets/js/mathjax_config.js.
export function macroDefinitions(item: NotationItem, choices: NotationChoices): [string, string | [string, number]][] {
  const option = chosenOption(item, choices);
  const args = item.args ?? 0;
  if (args === 0) return [[item.macro, option.tex]];
  const texOf = option.tex_of ?? (/ #1$/.test(option.tex) ? option.tex.replace(/ #1$/, "(#1)") : option.tex);
  return [[item.macro, [option.tex, args]], [item.macro + "Of", [texOf, args]]];
}

// The site's other macros, whose notation isn't a choice, with the definitions in assets/js/mathjax_config.js.
export const SITE_MACROS = [
  "\\newcommand{\\realsn}{\\numberset{R}^n}",
  "\\newcommand{\\realsm}{\\numberset{R}^m}",
  "\\newcommand{\\invs}{^{-1}}",
  "\\newcommand{\\calE}{\\mathcal{E}}",
  "\\newcommand{\\norm}[1]{\\lVert #1 \\rVert}",
  "\\newcommand{\\abs}[1]{\\lvert #1 \\rvert}",
  "\\newcommand{\\ip}[2]{\\langle #1, #2 \\rangle}",
  "\\newcommand{\\dom}{\\operatorname{dom}}",
];

// The chosen notation as LaTeX definitions, one \newcommand per line.
export function notationMacros(items: NotationItem[], choices: NotationChoices): string[] {
  const lines: string[] = [];
  for (const item of items) {
    const args = item.args ?? 0;
    for (const [name, definition] of macroDefinitions(item, choices)) {
      const tex = Array.isArray(definition) ? definition[0] : definition;
      lines.push(`\\newcommand{\\${name}}${args > 0 ? `[${args}]` : ""}{${tex}}`);
    }
  }
  lines.push(
    "\\newcommand{\\setdef}[1]{\\left\\{#1\\right\\}}",
    "\\newcommand{\\reals}{\\numberset{R}}",
    "\\newcommand{\\nats}{\\numberset{N}}",
    "\\newcommand{\\integers}{\\numberset{Z}}",
    "\\newcommand{\\rationals}{\\numberset{Q}}",
    "\\newcommand{\\complexes}{\\numberset{C}}",
    "\\newcommand{\\dx}{\\diff{x}}",
    "\\newcommand{\\dy}{\\diff{y}}",
    "\\newcommand{\\dz}{\\diff{z}}",
    "\\newcommand{\\dt}{\\diff{t}}",
  );
  return lines;
}
