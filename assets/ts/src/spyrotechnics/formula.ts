// ╭───────────────────────────────────────────────────────────────╮
// │                 Formulas typed by the reader                  │
// ╰───────────────────────────────────────────────────────────────╯
// The Spyrotechnics app let the user type formulas (evaluated by the exp4j library) for the width
// and color of the stroke, the rotation offsets of the circles, and more. This is a small parser
// for the same formulas: numbers, + − * / % ^, parentheses, exp4j's functions and the app's extra
// ones (ExtraFunctions.java), the constants pi, π, tau, and e, and the app's variables with their
// aliases (MainPresenter.java). A formula is parsed once, into a tree of closures, and then
// evaluated at every step of the drawing.
//
// Precedence, as in exp4j, from loosest to tightest: + −, then * / % (and a number written right
// before a name or "(", as in "2pi"), then a leading − or +, then ^ (right-associative). So
// −2^2 = −4, and 2^−1 = 0.5.

/** A compiled formula. `evaluate` takes the variables by their canonical names. */
export interface Formula {
  source: string;
  evaluate(vars: Readonly<Record<string, number>>): number;
  /** The canonical names of the variables the formula uses. */
  names: ReadonlySet<string>;
}

type Node = (vars: Readonly<Record<string, number>>) => number;

// ⋘──────── Variables ────────⋙
// Each canonical name, then its aliases (from MainPresenter.java).
const VARIABLE_ALIASES: Record<string, string[]> = {
  speed: ["s"],
  direction: ["angle", "d"],
  acceleration: ["a"],
  accelerationDirection: ["accelerationAngle"],
  radius: ["r", "tracerRadius"],
  polarAngle: ["theta", "tracerAngle", "tracerDirection"],
  curvature: ["c"],
  time: ["t"],
  frame: ["f"],
  random: ["rand"],
};
const CANONICAL = new Map<string, string>();
for (const [name, aliases] of Object.entries(VARIABLE_ALIASES)) {
  CANONICAL.set(name, name);
  for (const alias of aliases) CANONICAL.set(alias, name);
}

/** Every variable name and alias that the style formulas (width, color, opacity) may use. */
export const STYLE_VARIABLES: readonly string[] = [...CANONICAL.keys()];
/** The names that formulas for a whole frame (offsets, tracer offset, canvas rotation) may use. */
export const FRAME_VARIABLES: readonly string[] = ["frame", "f"];

/** The canonical name of a variable or alias (such as "speed" for "s"), or the name itself. */
export function canonicalVariable(name: string): string {
  return CANONICAL.get(name) ?? name;
}

// ⋘──────── Functions and constants ────────⋙
const CONSTANTS: Record<string, number> = { pi: Math.PI, "π": Math.PI, tau: 2 * Math.PI, e: Math.E };

const FUNCTIONS: Record<string, (...args: number[]) => number> = {
  // exp4j's built-in functions
  abs: Math.abs, acos: Math.acos, asin: Math.asin, atan: Math.atan, cbrt: Math.cbrt, ceil: Math.ceil,
  cos: Math.cos, cosh: Math.cosh, exp: Math.exp, floor: Math.floor, log: Math.log, log10: Math.log10,
  log2: Math.log2, sin: Math.sin, sinh: Math.sinh, sqrt: Math.sqrt, tan: Math.tan, tanh: Math.tanh,
  signum: Math.sign,
  // Two-argument functions that the app's users would expect
  pow: Math.pow,
  min: Math.min,
  max: Math.max,
  atan2: Math.atan2,
  // The app's extra functions (ExtraFunctions.java)
  round: Math.round,
  ncos: x => 0.5 * Math.cos(2 * Math.PI * x) + 0.5,
  nsin: x => 0.5 * Math.sin(2 * Math.PI * x) + 0.5,
  steps: (x, n) => (n > 0 ? Math.floor((n + 1) * x) / n : NaN),
  square: (x, frequency) => {
    if (frequency < 0) { x = -x; frequency = -frequency; }
    if (x < 0) x -= Math.floor(x);
    const period = 1 / frequency;
    return x % period < period / 2 ? 0 : 1;
  },
};
const ARITY: Record<string, number> = Object.fromEntries(
  Object.entries(FUNCTIONS).map(([name, f]) => [name, ["min", "max"].includes(name) ? 2 : f.length]),
);

// ⋘──────── Tokens ────────⋙
type Token =
  | { kind: "number"; value: number; text: string }
  | { kind: "name"; text: string }
  | { kind: "op"; text: string };

class FormulaError extends Error {}

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  const re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_π][A-Za-z_0-9π]*)|([-+*/%^(),−]))/y;
  let i = 0;
  while (i < source.length) {
    re.lastIndex = i;
    const m = re.exec(source);
    if (!m) {
      if (/^\s*$/.test(source.slice(i))) break;
      const bad = source.slice(i).trim()[0];
      throw new FormulaError(`Unexpected "${bad}"`);
    }
    i = re.lastIndex;
    if (m[1] !== undefined) tokens.push({ kind: "number", value: Number(m[1]), text: m[1] });
    else if (m[2] !== undefined) tokens.push({ kind: "name", text: m[2] });
    else tokens.push({ kind: "op", text: m[3] === "−" ? "-" : m[3] });
  }
  return tokens;
}

// ⋘──────── Parsing ────────⋙

/**
 * Compiles `source`, allowing the variables named in `allowed` (aliases included). Returns the
 * formula, or a short message that says what is wrong with it.
 */
export function compileFormula(source: string, allowed: readonly string[]): Formula | { error: string } {
  try {
    const tokens = tokenize(source);
    if (tokens.length === 0) throw new FormulaError("The formula is empty");
    const names = new Set<string>();
    let pos = 0;
    const peek = () => tokens[pos];
    const isOp = (text: string) => peek()?.kind === "op" && peek()!.text === text;
    const expect = (text: string) => {
      if (!isOp(text)) throw new FormulaError(peek() ? `Expected "${text}" before "${peek()!.text}"` : `Missing "${text}"`);
      pos++;
    };

    function parseSum(): Node {
      let left = parseProduct();
      while (isOp("+") || isOp("-")) {
        const op = tokens[pos++].text;
        const a = left, b = parseProduct();
        left = op === "+" ? v => a(v) + b(v) : v => a(v) - b(v);
      }
      return left;
    }

    function parseProduct(): Node {
      let left = parseUnary();
      for (;;) {
        const t = peek();
        if (t?.kind === "op" && (t.text === "*" || t.text === "/" || t.text === "%")) {
          pos++;
          const a = left, b = parseUnary();
          left = t.text === "*" ? v => a(v) * b(v) : t.text === "/" ? v => a(v) / b(v) : v => a(v) % b(v);
        } else if (t && (t.kind === "name" || t.kind === "number" || (t.kind === "op" && t.text === "("))
          && pos > 0 && (tokens[pos - 1].kind === "number" || (tokens[pos - 1].kind === "op" && tokens[pos - 1].text === ")"))) {
          // A number or ")" followed directly by a name, a number, or "(": implicit multiplication.
          const a = left, b = parseUnary();
          left = v => a(v) * b(v);
        } else {
          return left;
        }
      }
    }

    function parseUnary(): Node {
      if (isOp("-")) { pos++; const a = parseUnary(); return v => -a(v); }
      if (isOp("+")) { pos++; return parseUnary(); }
      return parsePower();
    }

    function parsePower(): Node {
      const base = parsePrimary();
      if (!isOp("^")) return base;
      pos++;
      const exponent = parseUnary(); // Right-associative, and allows 2^−1.
      return v => Math.pow(base(v), exponent(v));
    }

    function parsePrimary(): Node {
      const t = tokens[pos++];
      if (!t) throw new FormulaError("Unexpected end of the formula");
      if (t.kind === "number") { const n = t.value; return () => n; }
      if (t.kind === "op") {
        if (t.text === "(") {
          const inner = parseSum();
          expect(")");
          return inner;
        }
        throw new FormulaError(`Unexpected "${t.text}"`);
      }
      return parseName(t.text);
    }

    function parseName(name: string): Node {
      if (name in FUNCTIONS) {
        if (!isOp("(")) throw new FormulaError(`${name} needs parentheses, as in ${name}(x)`);
        pos++;
        const args: Node[] = [];
        if (!isOp(")")) {
          args.push(parseSum());
          while (isOp(",")) { pos++; args.push(parseSum()); }
        }
        expect(")");
        const arity = ARITY[name];
        if (args.length !== arity) throw new FormulaError(`${name} takes ${arity} number${arity === 1 ? "" : "s"}`);
        const f = FUNCTIONS[name];
        if (arity === 1) { const [a] = args; return v => f(a(v)); }
        const [a, b] = args;
        return v => f(a(v), b(v));
      }
      if (name in CONSTANTS) { const c = CONSTANTS[name]; return () => c; }
      const canonical = CANONICAL.get(name);
      if (canonical === undefined) throw new FormulaError(`Unknown name "${name}"`);
      if (!allowed.includes(name)) throw new FormulaError(`This formula can't use "${name}" here`);
      names.add(canonical);
      return v => v[canonical] ?? NaN;
    }

    const root = parseSum();
    if (pos < tokens.length) throw new FormulaError(`Unexpected "${tokens[pos].text}"`);
    return { source, evaluate: root, names };
  } catch (e) {
    if (e instanceof FormulaError) return { error: e.message };
    throw e;
  }
}
