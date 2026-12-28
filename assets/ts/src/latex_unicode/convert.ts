// ╭───────────────────────────────────────────────────────────────╮
// │        LaTeX to Unicode: conversion and explanations          │
// ╰───────────────────────────────────────────────────────────────╯
// The conversion logic for ../latex_unicode.ts, with no page code, so it can be tested.

import { distance } from "fastest-levenshtein";
import { replace, ReplaceOptions } from "unicodeit/ts_src/replace";
import { replacements, combiningmarks, subsuperscripts } from "unicodeit/ts_src/data";
import { expandMacros, MacroTable, parseMacros, Reason, startsDefinition } from "./macros";

// ⋘──────── Types and constants ────────⋙

export interface SymbolEntry {
  command : string;   // The LaTeX command, e.g. "\alpha" or "\hat{}"
  symbol  : string;   // What it becomes, e.g. "α" (combining marks are shown on a dotted circle)
}

// A piece of the converted text, flagged if UnicodeIt couldn't convert it.
export interface Segment {
  text         : string;
  unsupported? : Reason;   // Why it wasn't converted
}

const NO_MACROS: MacroTable = new Map();

const DOTTED_CIRCLE = "◌";   // Base character for showing combining marks alone

// What's left in UnicodeIt's output that it couldn't convert:
//  1. Commands it doesn't know, with any brace arguments (e.g. "\overbrace{abc}").
//  2. "^" or "_" before a character, or a group of them, without Unicode super/subscripts
//     (e.g. "^π" or "_{x→0}"). UnicodeIt converts a group only if it can convert all of it.
const UNSUPPORTED_RE = /(\\[A-Za-z]+(?:\{[^{}]*\})*)|([_^])(\{[^{}]*\}|.)/gu;

// Every command, shortest first so that searches put "\in" before "\infty", "\int", etc.
export const SYMBOLS: SymbolEntry[] = [
  ...replacements.map(([command, symbol]) => ({ command, symbol })),
  ...combiningmarks.map(([command, mark]) => ({ command: command + "{}", symbol: DOTTED_CIRCLE + mark })),
].sort((a, b) => a.command.length - b.command.length || a.command.localeCompare(b.command));

// Characters that have a Unicode superscript ("^") or subscript ("_"), from UnicodeIt's table.
const SCRIPT_BASES: Record<string, string[]> = { "^": [], "_": [] };
for (const [latex] of subsuperscripts) SCRIPT_BASES[latex[0]].push(latex.slice(1));
for (const kind in SCRIPT_BASES) SCRIPT_BASES[kind].sort();

// Commands for suggestions when one isn't recognized: every symbol, plus what UnicodeIt
// handles specially (layout, text, operator names, and spacing).
const KNOWN_COMMANDS = [...new Set([
  ...SYMBOLS.map((s) => s.command.match(/^\\[A-Za-z]+/)?.[0]).filter((c): c is string => !!c),
  ..."frac dfrac tfrac sqrt left right middle big Big bigg Bigg text mbox operatorname mathrm begin end qquad dots boldsymbol"
    .split(" ").map((c) => "\\" + c),
  ..."arccos arcsin arctan arg cos cosh cot coth csc deg det dim exp gcd hom inf ker lg lim liminf limsup ln log max min Pr sec sin sinh sup tan tanh"
    .split(" ").map((c) => "\\" + c),
])];
// Commands that put a mark on their argument, such as \hat and \widehat.
const ACCENTS = new Set([...combiningmarks, ...replacements].flatMap(([command, symbol]) =>
  /^\\[A-Za-z]+$/.test(command) && /^\p{M}$/u.test(symbol) && command !== "\\not" ? [command] : []));
const SUPPORTED_ENVIRONMENTS = ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "smallmatrix", "cases"];
const ENVIRONMENTS = SUPPORTED_ENVIRONMENTS.slice(0, -1).join(", ") + ", and cases";
const MAX_LISTED   = 60;   // Most arguments listed for commands like \mathcal
// How to write commands that UnicodeIt handles but that need arguments.
const ARGUMENT_EXAMPLES: Record<string, string> = {
  frac: "\\frac{a}{b}", dfrac: "\\dfrac{a}{b}", tfrac: "\\tfrac{a}{b}", sqrt: "\\sqrt{x}",
  text: "\\text{words}", mbox: "\\mbox{words}", operatorname: "\\operatorname{sgn}",
  mathrm: "\\mathrm{d}", left: "\\left( ... \\right)", right: "\\left( ... \\right)",
};

// "“a”", "“a” and “b”", or "“a”, “b”, and “c”".
export function quoteList(items: string[]): string {
  const quoted = items.map((item) => `“${item}”`);
  return quoted.length < 3 ? quoted.join(" and ")
    : `${quoted.slice(0, -1).join(", ")}, and ${quoted[quoted.length - 1]}`;
}

function shortList(items: string[]): string {
  return items.length > MAX_LISTED ? items.slice(0, MAX_LISTED).join(" ") + " …" : items.join(" ");
}

// Why a \begin or \end wasn't converted. Supported environments are converted whenever they are
// complete, so one that is highlighted is missing its \end or \begin, or a brace.
function explainEnvironment(name: string, argument: string, after: string): Reason {
  const environment = argument.match(/^\{([^{}]*)\}/)?.[1];
  if (environment === undefined) {
    const unclosed = after.match(/^\s*\{([A-Za-z*]*)/);
    return {
      summary: unclosed ? `${name}{${unclosed[1]} is missing its closing brace “}”.`
                        : `${name} needs an environment name in braces, like ${name}{bmatrix}.`,
    };
  }
  if (!SUPPORTED_ENVIRONMENTS.includes(environment)) {
    return {
      summary: `The ${environment} environment isn't supported.`,
      details: `Only ${ENVIRONMENTS} are converted.`,
    };
  }
  return {
    summary: name === "\\begin"
      ? `The ${environment} environment isn't closed. Add \\end{${environment}} after it.`
      : `This \\end{${environment}} has no matching \\begin{${environment}} before it.`,
  };
}

// Why a highlighted piece of the output couldn't be converted, given the text that follows it.
export function explain(text: string, after: string, macros = NO_MACROS): Reason {
  const script = text.match(/^([_^])\{?(.*?)\}?$/su);
  if (script) {
    const name    = script[1] === "^" ? "superscript" : "subscript";
    const bases   = SCRIPT_BASES[script[1]];
    const missing = [...new Set([...script[2]].filter((c) => !/\s/.test(c) && !bases.includes(c)))];
    return {
      summary: `Unicode has no ${name} ${missing.length ? quoteList(missing) : "for this"}.`,
      details: `${name[0].toUpperCase() + name.slice(1)}s exist only for ${bases.join(" ")}.`,
    };
  }

  const [, name, argument] = text.match(/^(\\[A-Za-z]+)(.*)$/su)!;
  if (name === "\\begin" || name === "\\end") return explainEnvironment(name, argument, after);
  if (ACCENTS.has(name)) {
    if (argument) {
      const [inner] = argument.slice(1).matchAll(UNSUPPORTED_RE);
      return inner ? explain(inner[0], "", macros) : { summary: `Unicode has no ${name} over more than one character.` };
    }
    return { summary: /^\s*\{/.test(after) ? `${name} works only over text that can be converted.` : `${name} needs an argument, like ${name}{x}.` };
  }
  // Commands like \mathcal{A} that work for some arguments but not this one.
  const variants = replacements.map(([latex]) => latex)
    .filter((latex) => latex.startsWith(name + "{"))
    .map((latex) => latex.slice(name.length).replace(/^\{(.*)\}$/s, "$1"));
  if (variants.length && argument) {
    return {
      summary: `Unicode has no ${name} version of “${argument.replace(/^\{(.*)\}$/s, "$1")}”.`,
      details: `${name} works for ${shortList(variants)}.`,
    };
  }
  // A command UnicodeIt knows but couldn't convert here is missing its arguments.
  const example = ARGUMENT_EXAMPLES[name.slice(1)];
  if (example) {
    const count = /\\[dt]?frac$/.test(name) ? "two arguments" : "an argument";
    return { summary: `${name} needs ${count}, like ${example}.` };
  }
  const suggestion = suggest(name, macros);
  return {
    summary: suggestion ? `UnicodeIt doesn't know ${name}. Did you mean ${suggestion}?`
                        : `UnicodeIt doesn't know ${name}.`,
  };
}

// The known command closest to a misspelled one, if any is within two edits. Among equally close
// commands, one with the same letters is preferred, so "\alpah" suggests "\alpha", not "\aleph".
export function suggest(name: string, macros = NO_MACROS): string | undefined {
  const letters = (s: string) => [...s].sort().join("");
  let best: string | undefined;
  let bestScore = 3;
  for (const command of [...KNOWN_COMMANDS, ...macros.keys()]) {
    const score = distance(name, command) - (letters(command) === letters(name) ? 0.5 : 0);
    if (score < bestScore && command !== name) [best, bestScore] = [command, score];
  }
  return best;
}

// ╭────────────────────────────────────────╮
// │            Conversion logic            │
// ╰────────────────────────────────────────╯

const REPLACED = new Set(replacements.map(([command]) => command));

// The argument of \boldsymbol in bold italic, or in bold if Unicode has only that (as for digits).
function boldSymbol(argument: string): string {
  const pieces = [...argument.replace(/^\{(.*)\}$/s, "$1").matchAll(/\\[A-Za-z]+|\S/gu)].map(([piece]) =>
    ["\\mathbfit", "\\mathbf"].map((font) => `${font}{${piece}}`).find((bold) => REPLACED.has(bold)));
  return pieces.length && pieces.every(Boolean) ? pieces.join("") : `\\mathbf{${argument.replace(/^\{(.*)\}$/s, "$1")}}`;
}

// Rewrites commands that UnicodeIt doesn't know but that have an equivalent it does.
function rewriteUnknown(latex: string): string {
  return latex
    .replace(/\\(?:boldsymbol|bm)(?![A-Za-z])\s*(\{[^{}]*\}|\\[A-Za-z]+|[^\s{}\\])/g, (_, argument: string) => boldSymbol(argument))
    // Unicode has superscript letters only in the ordinary typeface, as in A^{\mathsf{T}}.
    .replace(/([\^_]\s*)(?:\{\s*)?\\math(?:sf|rm)\s*(\{[A-Za-z0-9]\})(\s*\})?/g, (whole, script: string, letter: string, close?: string) =>
      whole.slice(script.length).startsWith("{") === (close !== undefined) ? script + letter : whole)
    .replace(/\\dots[bmi](?![A-Za-z])/g, "\\cdots")
    .replace(/\\dots[co]?(?![A-Za-z])/g, "\\ldots");
}

// Converts LaTeX to Unicode, split into segments so the parts that weren't converted can be highlighted.
// Macros can be defined in the text itself, which replaces the ones given with the same names.
export function convertLatex(latex: string, options: ReplaceOptions = {}, given = NO_MACROS): Segment[] {
  const { macros, errors, rest } = parseMacros(latex, given);
  const { text: expanded, failures } = expandMacros(rest, macros);
  const text = replace(rewriteUnknown(expanded), { mathSpacing: true, ...options });
  const reasonFor = (piece: string, after: string): Reason => {
    if (startsDefinition(piece) && errors.length) return { summary: errors.shift()! };
    return failures.get(piece.match(/^\\[A-Za-z]+/)?.[0] ?? "") ?? explain(piece, after, macros);
  };
  const segments: Segment[] = [];
  let last = 0;
  for (const match of text.matchAll(UNSUPPORTED_RE)) {
    const whole = match[0];
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push({ text: whole, unsupported: reasonFor(whole, text.slice(match.index + whole.length)) });
    last = match.index + whole.length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

// Splits converted text into plain text (strings) and runs of accented characters (lists of characters) that need
// the page's help to be drawn well. Fonts, above all monospaced ones, often place accents well on Latin letters but
// not on digits, Greek letters, and operators. A run stays together, so that a line over several characters is drawn
// in one font.
export function splitAccents(text: string): (string | string[])[] {
  const pieces: (string | string[])[] = [];
  let last = 0;
  for (const run of text.matchAll(/(?:[^\p{M}\n]\p{M}+)+/gu)) {
    const characters = run[0].match(/\P{M}\p{M}+/gu)!;
    if (characters.every((c) => /^\p{Script=Latin}\p{M}$/u.test(c.normalize("NFD")))) continue;
    if (run.index > last) pieces.push(text.slice(last, run.index));
    pieces.push(characters);
    last = run.index + run[0].length;
  }
  if (last < text.length) pieces.push(text.slice(last));
  return pieces;
}

// Symbols whose command contains the query (ignoring a leading backslash) or whose symbol equals it.
export function searchSymbols(query: string): SymbolEntry[] {
  const q = query.trim().replace(/^\\/, "").toLowerCase();
  if (!q) return SYMBOLS;
  return SYMBOLS.filter((s) => s.command.toLowerCase().includes(q) || s.symbol.includes(query.trim()));
}
