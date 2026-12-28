// ╭───────────────────────────────────────────────────────────────╮
// │        LaTeX to Unicode: macros defined with \newcommand       │
// ╰───────────────────────────────────────────────────────────────╯
// UnicodeIt doesn't know macros, so the converter reads their definitions and expands them before UnicodeIt
// sees the text. This follows TeX's rules except where a stricter reading would only make the result worse: a macro
// after ^ or _, or as an argument without braces (\hat\R), counts as one unit.

import { combiningmarks } from "unicodeit/ts_src/data";

// ⋘──────── Types and constants ────────⋙

export interface Macro {
  args      : number;    // Number of arguments, counting the optional one
  optional? : string;    // Default of the first argument, if it is optional
  body      : string;    // The definition, with #1, #2, ... for the arguments
}
export type MacroTable = ReadonlyMap<string, Macro>;   // Keys include the backslash, e.g. "\R"

// Why something couldn't be converted.
export interface Reason {
  summary  : string;    // A short reason, always shown
  details? : string;    // Longer explanation, shown on request (e.g. which characters have superscripts)
}

export interface ParsedMacros {
  macros : Map<string, Macro>;
  errors : string[];   // One per definition that couldn't be read, in order
  rest   : string;     // The text without its definitions and comments (definitions with errors stay)
}

export interface Expansion {
  text     : string;
  failures : Map<string, Reason>;   // Macros left in the text, and why
}

const DEFINITION       = /\\(newcommand|renewcommand|providecommand|DeclareRobustCommand|DeclareMathOperator|def)(?![A-Za-z])(\*?)/;
const COMMAND_NAME     = /\\(?:[A-Za-z@]+|[^A-Za-z\s])/y;
const ENDS_IN_COMMAND  = /(?<!\\)(?:\\\\)*\\[A-Za-z]+$/;
const MAX_EXPANSIONS   = 5000;   // Stops macros that grow exponentially, which would freeze the page

// Commands that take arguments, which may be written without braces.
const BUILT_IN_ARGUMENTS = new Map<string, number>([
  ...combiningmarks.map(([command]) => [command, 1] as [string, number]),
  ..."sqrt mathbb mathbf mathbfit mathcal mathfrak mathit mathrm mathsf mathtt boldsymbol bm mathrel mathbin mathop mathord"
    .split(" ").map((c) => ["\\" + c, 1] as [string, number]),
  ...["frac", "dfrac", "tfrac"].map((c) => ["\\" + c, 2] as [string, number]),
]);

// ⋘──────── Reading pieces of TeX ────────⋙

function skipSpaces(text: string, i: number): number {
  while (i < text.length && /\s/.test(text[i])) i++;
  return i;
}

// The contents of the group that opens at text[i], and where it ends, or null if it isn't closed.
// Brackets inside braces don't count, as in \foo[{]}].
function readGroup(text: string, i: number, close: "}" | "]" = "}"): [string, number] | null {
  let depth = 0;
  for (let j = i + 1; j < text.length; j++) {
    if (text[j] === "\\") j++;
    else if (depth === 0 && text[j] === close) return [text.slice(i + 1, j), j + 1];
    else if (text[j] === "{") depth++;
    else if (text[j] === "}" && --depth < 0) return null;
  }
  return null;
}

function readCommand(text: string, i: number): string | null {
  COMMAND_NAME.lastIndex = i;
  return COMMAND_NAME.exec(text)?.[0] ?? null;
}

// The argument at text[i], which is a group, a command, or one character, or null if there is none.
function readArgument(text: string, i: number): [string, number] | null {
  i = skipSpaces(text, i);
  if (i >= text.length || text[i] === "}" || text[i] === "&") return null;
  if (text[i] === "{") return readGroup(text, i);
  if (text[i] === "\\") {
    const command = readCommand(text, i);
    return command && command !== "\\\\" ? [command, i + command.length] : null;
  }
  const character = String.fromCodePoint(text.codePointAt(i)!);
  return [character, i + character.length];
}

// In braces, unless it already is a single group (UnicodeIt can't read doubled braces, as in \hat{{x}}).
function braced(text: string): string {
  const trimmed = text.trim();
  return trimmed[0] === "{" && readGroup(trimmed, 0)?.[1] === trimmed.length ? trimmed : `{${text}}`;
}

// Adds a space where a command would otherwise merge with the letters after it.
function join(before: string, after: string): string {
  return /^[A-Za-z]/.test(after) && ENDS_IN_COMMAND.test(before) ? `${before} ${after}` : before + after;
}

// Removes comments (but not \%), and lines that held only a comment, as UnicodeIt does.
function stripComments(text: string): string {
  return text.split("\n").flatMap((line) => {
    const stripped = line.replace(/(?<!\\)((?:\\\\)*)%.*/, "$1");
    return stripped === line || stripped.trim() ? [stripped] : [];
  }).join("\n");
}

const countArguments = (n: number): string => n === 1 ? "an argument" : `${n} arguments`;

// ⋘──────── Reading definitions ────────⋙

type Definition = { name: string; macro: Macro; end: number };

// Reads the definition whose keyword (such as \newcommand) ends at text[i], or explains what is wrong with it.
function readDefinition(text: string, keyword: string, star: string, i: number): Definition | string {
  i = skipSpaces(text, i);
  const inBraces = text[i] === "{";
  if (inBraces) i = skipSpaces(text, i + 1);
  const name = readCommand(text, i);
  if (!name) return `\\${keyword} needs a command name, like ${keyword === "def" ? "\\def\\R" : `\\${keyword}{\\R}`}{\\mathbb{R}}.`;
  i = skipSpaces(text, i + name.length);
  if (inBraces) {
    if (text[i] !== "}") return `The name ${name} is missing a closing brace “}”.`;
    i = skipSpaces(text, i + 1);
  }

  let args = 0;
  let optional: string | undefined;
  if (keyword === "def") {
    while (text.startsWith(`#${args + 1}`, i)) i = skipSpaces(text, i + `#${++args}`.length);
  } else if (keyword !== "DeclareMathOperator" && text[i] === "[") {
    const count = readGroup(text, i, "]");
    if (!count || !/^\s*[0-9]\s*$/.test(count[0])) return `The number of arguments of ${name} should be a digit in brackets, like [1].`;
    args = Number(count[0]);
    i = skipSpaces(text, count[1]);
    if (text[i] === "[") {
      const value = readGroup(text, i, "]");
      if (!value) return `The default argument of ${name} is missing a closing bracket “]”.`;
      [optional, i] = value;
      i = skipSpaces(text, i);
    }
  }

  if (text[i] !== "{") return `${name} needs a definition in braces, like \\${keyword}${keyword === "def" ? name : `{${name}}`}{x}.`;
  const group = readGroup(text, i);
  if (!group) return `The definition of ${name} is missing a closing brace “}”.`;
  const [contents, end] = group;
  if (keyword === "DeclareMathOperator") {
    return { name, macro: { args: 0, body: `\\operatorname${star}{${contents.trim()}}` }, end };
  }
  const extra = [...contents.matchAll(/##|(?<!\\)#([1-9])/g)].find((m) => Number(m[1] ?? 0) > args);
  if (extra) {
    const has = args === 0 ? "no arguments" : `only ${args} argument${args === 1 ? "" : "s"}`;
    return `The definition of ${name} uses #${extra[1]}, but ${name} has ${has}.`;
  }
  return { name, macro: { args, ...(optional !== undefined && { optional }), body: contents }, end };
}

// Whether text starts with a command that defines a macro.
export function startsDefinition(text: string): boolean {
  return text.match(DEFINITION)?.index === 0;
}

// Reads the definitions in the text. They are added to those in `base`, replacing the ones with the same names.
export function parseMacros(source: string, base: MacroTable = new Map()): ParsedMacros {
  const macros = new Map(base);
  const errors: string[] = [];
  let text = stripComments(source);
  let rest = "";
  for (;;) {
    const match = text.match(DEFINITION);
    if (!match) break;
    const start = match.index!;
    const afterKeyword = start + match[0].length;
    const definition = readDefinition(text, match[1], match[2], afterKeyword);
    if (typeof definition === "string") {
      errors.push(definition);
      rest += text.slice(0, afterKeyword);
      text = text.slice(afterKeyword);
      continue;
    }
    if (match[1] !== "providecommand" || !macros.has(definition.name)) macros.set(definition.name, definition.macro);
    rest += text.slice(0, start);
    text = text.slice(definition.end);
    // A definition alone on its line takes the line with it.
    const lineEnd = text.match(/^[ \t]*(?:\n|$)/);
    if (lineEnd && /(?:^|\n)[ \t]*$/.test(rest)) {
      rest = rest.replace(/[ \t]*$/, "");
      text = text.slice(lineEnd[0].length);
    }
  }
  return { macros, errors, rest: rest + text };
}

// ⋘──────── Expanding ────────⋙

// Puts the arguments in a macro's definition.
function substitute(body: string, args: string[]): string {
  let out = "";
  for (const piece of body.split(/(##|(?<!\\)#[1-9])/)) {
    out = join(out, piece === "##" ? "#" : /^#[1-9]$/.test(piece) ? args[Number(piece[1]) - 1] : piece);
  }
  return out;
}

// Replaces the macros in the text by their definitions. Macros that can't be expanded stay, with the reason.
export function expandMacros(latex: string, macros: MacroTable): Expansion {
  const failures = new Map<string, Reason>();
  let expansions = 0;

  // The macro's arguments at text[i], expanded, and where they end, or null if any is missing.
  function readArguments(text: string, i: number, macro: Macro, active: string[]): [string[], number] | null {
    const args: string[] = [];
    if (macro.optional !== undefined) {
      const start = skipSpaces(text, i);
      const group = text[start] === "[" ? readGroup(text, start, "]") : null;
      if (group) i = group[1];
      args.push(expand(group ? group[0] : macro.optional, active));
    }
    while (args.length < macro.args) {
      const argument = readArgument(text, i);
      if (!argument) return null;
      args.push(expand(argument[0], active));
      i = argument[1];
    }
    return [args, i];
  }

  // `active` lists the macros being expanded, to notice ones defined in terms of themselves.
  function expand(text: string, active: string[]): string {
    let out = "";
    let i = 0;
    let pending = 0;   // How many of the next pieces are scripts or arguments, which must stay one unit
    const add = (piece: string) => { out = join(out, piece); };

    while (i < text.length) {
      const c = text[i];
      if (/\s/.test(c)) {
        out += c;
        i++;
      } else if (c === "{") {
        const group = readGroup(text, i);
        out += group ? braced(expand(group[0], active)) : c;
        i = group ? group[1] : i + 1;
        pending = Math.max(0, pending - 1);
      } else if (c === "^" || c === "_") {
        out += c;
        i++;
        pending = 1;
      } else if (c !== "\\") {
        // Letters after a command here were separated from it in the text, so they can't merge with it.
        if (c === "[" && /\\sqrt\s*$/.test(out)) {
          const degree = readGroup(text, i, "]");
          out += degree ? `[${expand(degree[0], active)}]` : c;
          i = degree ? degree[1] : i + 1;
          continue;
        }
        out += c;
        i++;
        pending = Math.max(0, pending - 1);
      } else {
        const name = readCommand(text, i);
        if (!name) {   // A backslash at the end or before a space
          out += text.slice(i, i + 2);
          i += 2;
          continue;
        }
        const definition = startsDefinition(text.slice(i)) && text.slice(i).match(/^\\[A-Za-z]+\*?\s*\{?\s*(?:\\[A-Za-z]+\s*\}?)?/);
        if (definition) {   // One with an error, left as it is
          out += definition[0];
          i += definition[0].length;
          continue;
        }
        const macro = macros.get(name);
        i += name.length;
        if (!macro) {
          out += name;
          pending = BUILT_IN_ARGUMENTS.get(name) ?? Math.max(0, pending - 1);
          continue;
        }

        const required = macro.args - (macro.optional === undefined ? 0 : 1);
        let failure: string | undefined;
        let result: string | undefined;
        if (active.includes(name)) {
          failure = `${name} is defined in terms of itself.`;
        } else if (++expansions > MAX_EXPANSIONS) {
          failure = `The macros in ${active[0] ?? name} expand to too much text.`;
        } else {
          const read = readArguments(text, i, macro, active);
          if (read) {
            i = read[1];
            result = expand(substitute(macro.body, read[0]), [...active, name]);
          } else {
            failure = `${name} needs ${countArguments(required)}, like ${name}${["{x}", "{y}", "{z}"].slice(0, required).join("")}${required > 3 ? "…" : ""}.`;
          }
        }
        if (failure !== undefined) failures.set(name, { summary: failure });
        if (result === undefined) out += name;
        else if (pending > 0) out += braced(result);
        else {
          add(result);
          // The letters after the macro's arguments, as in \foo{x}y.
          if (/[A-Za-z]/.test(text[i] ?? "") && ENDS_IN_COMMAND.test(out)) out += " ";
        }
        pending = Math.max(0, pending - 1);
      }
    }
    return out;
  }

  return { text: expand(latex, []), failures };
}
