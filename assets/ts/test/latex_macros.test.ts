import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { expandMacros, MacroTable, parseMacros } from "../src/latex_unicode/macros";
import { convertLatex } from "../src/latex_unicode/convert";
import { notationMacros, NotationItem, SITE_MACROS } from "../src/common/notation";

const table = (source: string): MacroTable => parseMacros(source).macros;
const expand = (latex: string, source: string) => expandMacros(latex, table(source)).text;
const convert = (latex: string, source = "", display = false) =>
  convertLatex(latex, { display }, table(source)).map(s => s.unsupported ? `«${s.text}»` : s.text).join("");
const reasons = (latex: string, source = "") =>
  convertLatex(latex, {}, table(source)).flatMap(s => s.unsupported ? [s.unsupported.summary] : []);

// ⋘──────── Reading definitions ────────⋙

test("reads each kind of definition", () => {
  const macros = table(String.raw`
    \newcommand{\R}{\mathbb{R}}
    \newcommand\N{\mathbb{N}}  % a comment with \newcommand{\no}{1}
    \renewcommand*{\vec}[1]{\mathbf{#1}}
    \newcommand{\pow}[2][2]{#2^{#1}}
    \DeclareMathOperator{\sgn}{sgn}
    \DeclareMathOperator*{\argmax}{arg\,max}
    \def\half{\frac{1}{2}}
    \def\pair#1#2{(#1, #2)}`);
  assert.deepEqual([...macros.keys()], ["\\R", "\\N", "\\vec", "\\pow", "\\sgn", "\\argmax", "\\half", "\\pair"]);
  assert.deepEqual(macros.get("\\R"), { args: 0, body: "\\mathbb{R}" });
  assert.deepEqual(macros.get("\\vec"), { args: 1, body: "\\mathbf{#1}" });
  assert.deepEqual(macros.get("\\pow"), { args: 2, optional: "2", body: "#2^{#1}" });
  assert.deepEqual(macros.get("\\sgn"), { args: 0, body: "\\operatorname{sgn}" });
  assert.deepEqual(macros.get("\\argmax"), { args: 0, body: "\\operatorname*{arg\\,max}" });
  assert.deepEqual(macros.get("\\pair"), { args: 2, body: "(#1, #2)" });
});

test("later definitions replace earlier ones, except \\providecommand", () => {
  const base = table("\\newcommand{\\a}{1}");
  assert.equal(parseMacros("\\newcommand{\\a}{2}", base).macros.get("\\a")!.body, "2");
  assert.equal(parseMacros("\\providecommand{\\a}{2}", base).macros.get("\\a")!.body, "1");
  assert.equal(parseMacros("\\providecommand{\\b}{2}", base).macros.get("\\b")!.body, "2");
  assert.equal(base.get("\\a")!.body, "1");   // The table passed in isn't changed
});

test("explains definitions that can't be read, and keeps the others", () => {
  const { macros, errors, rest } = parseMacros("\\newcommand{\\a}{\\frac{1}{2}\n\\newcommand{\\b}{2}");
  assert.deepEqual([...macros.keys()], ["\\b"]);
  assert.deepEqual(errors, ["The definition of \\a is missing a closing brace “}”."]);
  assert.match(rest, /\\newcommand\{\\a\}/);
  assert.deepEqual(parseMacros("\\newcommand{\\a}").errors, ["\\a needs a definition in braces, like \\newcommand{\\a}{x}."]);
  assert.deepEqual(parseMacros("\\newcommand").errors, ["\\newcommand needs a command name, like \\newcommand{\\R}{\\mathbb{R}}."]);
  assert.deepEqual(parseMacros("\\newcommand{\\a}[1]{#1 + #2}").errors, ["The definition of \\a uses #2, but \\a has only 1 argument."]);
  assert.deepEqual(parseMacros("\\newcommand{\\a}{#1}").errors, ["The definition of \\a uses #1, but \\a has no arguments."]);
});

test("definitions are removed from the text around them, with their lines", () => {
  assert.equal(parseMacros("\\newcommand{\\a}{1}\nx + \\a\n\\newcommand{\\b}{2}\ny").rest, "x + \\a\ny");
  assert.equal(parseMacros("x \\newcommand{\\a}{1} y").rest, "x  y");
  assert.equal(parseMacros("50\\% x % note").rest, "50\\% x ");
});

// ⋘──────── Expanding ────────⋙

test("expands arguments, optional arguments, and nested macros", () => {
  const source = String.raw`\newcommand{\R}{\mathbb{R}} \newcommand{\Rn}[1][n]{\R^{#1}} \newcommand{\ip}[2]{(#1, #2)} \newcommand{\b}[1]{\mathbf{#1}}`;
  assert.equal(expand("\\R", source), "\\mathbb{R}");
  assert.equal(expand("\\Rn \\in \\Rn[m]", source), "\\mathbb{R}^{n} \\in \\mathbb{R}^{m}");
  assert.equal(expand("\\ip{\\ip{a}{b}}{c}", source), "((a, b), c)");
  assert.equal(expand("\\ip xy", source), "(x, y)");
  assert.equal(expand("\\b\\R", source), "\\mathbf{\\mathbb{R}}");
  assert.equal(expand("\\Real", source), "\\Real");   // Only whole names match
  assert.equal(expand("\\{\\R\\}", source), "\\{\\mathbb{R}\\}");
});

test("an inserted command doesn't merge with the letters after it", () => {
  assert.equal(expand("\\f{\\alpha}", "\\newcommand{\\f}[1]{#1x}"), "\\alpha x");
  assert.equal(expand("\\t{a}b", "\\newcommand{\\t}[1]{#1\\to}"), "a\\to b");
});

test("a macro used as a script or an argument is one unit", () => {
  const source = "\\newcommand{\\R}{\\mathbb{R}} \\newcommand{\\n}{12} \\newcommand{\\dy}{dy} \\newcommand{\\g}{{x}}";
  assert.equal(expand("x^\\n", source), "x^{12}");
  assert.equal(expand("\\hat\\R", source), "\\hat{\\mathbb{R}}");
  assert.equal(expand("\\frac\\dy\\n", source), "\\frac{dy}{12}");
  assert.equal(expand("\\sqrt[3]\\n", source), "\\sqrt[3]{12}");
  assert.equal(expand("\\hat{\\g}", source), "\\hat{x}");   // UnicodeIt can't read \hat{{x}}
});

test("explains macros that can't be expanded", () => {
  assert.deepEqual(reasons("\\foo", "\\newcommand{\\foo}[1]{#1}"), ["\\foo needs an argument, like \\foo{x}."]);
  assert.deepEqual(reasons("\\foo{a}", "\\newcommand{\\foo}[2]{#1#2}"), ["\\foo needs 2 arguments, like \\foo{x}{y}."]);
  assert.deepEqual(reasons("\\foo", "\\newcommand{\\foo}{1 + \\foo}"), ["\\foo is defined in terms of itself."]);
  assert.deepEqual(reasons("\\foo", "\\newcommand{\\foo}{\\bat} \\newcommand{\\bat}{\\foo}"), ["\\foo is defined in terms of itself."]);
});

test("macros that grow without bound stop", () => {
  const names = [..."abcdefghijklmnopqrstuvwxyz"].map(c => "\\q" + c);
  const source = names.map((n, i) => `\\newcommand{${n}}{${names[i + 1] ? names[i + 1].repeat(2) : "x"}}`).join("\n");
  const { failures } = expandMacros("\\qa", table(source));
  assert.match([...failures.values()][0].summary, /expand to too much text/);
});

// ⋘──────── Converting ────────⋙

test("converts text that uses macros", () => {
  assert.equal(convert("x \\in \\R^n", "\\newcommand{\\R}{\\mathbb{R}}"), "x ∈ ℝⁿ");
  assert.equal(convert("\\sgn x", "\\DeclareMathOperator{\\sgn}{sgn}"), "sgn x");
  assert.equal(convert("\\phi", "\\renewcommand{\\phi}{\\varphi}"), convert("\\varphi"));
});

test("definitions in the text itself apply, before those in the table", () => {
  assert.equal(convert("\\newcommand{\\R}{\\mathbb{R}}\n\\R"), "ℝ");
  assert.equal(convert("\\newcommand{\\R}{\\mathbf{R}}\n\\R", "\\newcommand{\\R}{\\mathbb{R}}"), "𝐑");
  assert.deepEqual(reasons("\\newcommand{\\R}"), ["\\R needs a definition in braces, like \\newcommand{\\R}{x}."]);
});

test("suggests macros for misspelled commands", () => {
  assert.deepEqual(reasons("\\nullspcae", "\\newcommand{\\nullspace}[1]{\\ker #1}"),
    ["UnicodeIt doesn't know \\nullspcae. Did you mean \\nullspace?"]);
});

test("converts commands that UnicodeIt lacks", () => {
  assert.equal(convert("\\int_0^1 x \\mathop{}\\!dx"), "∫₀¹ x dx");
  assert.equal(convert("\\frac{\\mathop{}\\!dy}{\\mathop{}\\!dx} = 2x"), "dy/dx = 2x");
  assert.equal(convert("\\mathop{}\\!dx"), "dx");
  assert.equal(convert("\\left\\{x \\mathrel{}\\middle|\\mathrel{} x > 0\\right\\}"), "{x | x > 0}");
  assert.equal(convert("\\left\\{x \\mathrel{}:\\mathrel{} x > 0\\right\\}"), "{x : x > 0}");
  assert.equal(convert("\\boldsymbol{v}_1 + \\boldsymbol{\\alpha} + \\boldsymbol{0}"), "𝒗₁ + 𝜶 + 𝟎");
  assert.equal(convert("x_1, \\dots, x_n"), "x₁, …, xₙ");
  assert.equal(convert("A^{\\mathsf{T}}"), "Aᵀ");
});

test("commands like \\mathrel are spaced by what is next to them", () => {
  assert.equal(convert("x \\mathrel{R} y"), "x R y");
  assert.equal(convert("x \\rel y", "\\newcommand{\\rel}{\\mathrel{R}}"), "x R y");
  assert.equal(convert("(\\mathrel{R}) \\mathrel{:}= \\mathop{F}(y)"), "(R) := F(y)");
});

test("accents over more than one character", () => {
  assert.equal(convert("\\overline{ab}"), "a̅b̅");
  assert.equal(convert("\\hat{\\mathbf{e}}_1"), "𝐞̂₁");
  assert.deepEqual(reasons("\\vec{AB}"), ["Unicode has no \\vec over more than one character."]);
  assert.deepEqual(reasons("\\hat{\\alpah}"), ["UnicodeIt doesn't know \\alpah. Did you mean \\alpha?"]);
  assert.deepEqual(reasons("\\hat"), ["\\hat needs an argument, like \\hat{x}."]);
});

// ⋘──────── The reader's notation ────────⋙

// Ruby reads the YAML, as Jekyll does.
const items: NotationItem[] = JSON.parse(execFileSync("ruby",
  ["-ryaml", "-rjson", "-e", "puts JSON.generate(YAML.load_file('_data/notation.yml'))"], { encoding: "utf8" }));

test("the default notation converts", () => {
  const source = notationMacros(items, {}).join("\n");
  assert.deepEqual(parseMacros(source).errors, []);
  assert.equal(parseMacros(source).rest.trim(), "");
  const cases: [string, string][] = [
    ["\\range{T} \\subseteq \\reals^n", "range T ⊆ ℝⁿ"],
    ["\\nullspaceOf{A - \\lambda I}", "ker(A − λI)"],
    ["(A B)\\trans = B\\trans A\\trans", "(AB)ᵀ = BᵀAᵀ"],
    ["\\Span{\\vect{v}_1, \\dots, \\vect{v}_k}", "span{v₁, …, vₖ}"],
    ["\\setdef{x \\in \\reals \\suchthat x > 0}", "{x ∈ ℝ | x > 0}"],
    ["\\closure{A} \\setdiff A", "A̅ ∖ A"],
    ["\\int f(x) \\dx", "∫ f(x) dx"],
    ["\\frac{\\dy}{\\dz}", "dy/dz"],
    ["\\realpart{z} + \\imagpartOf{z + w}", "Re z + Im(z + w)"],
  ];
  for (const [latex, expected] of cases) assert.equal(convert(latex, source), expected, latex);
});

test("the loaded macros are the ones that MathJax has on the site", () => {
  const config = readFileSync("assets/js/mathjax_config.js", "utf8");
  const [, literal] = config.match(/var macros = (\{[\s\S]*?\n    \});/)!;
  const site: Record<string, string | [string, number]> = new Function(`return ${literal}`)();
  const loaded = table([...notationMacros(items, {}), ...SITE_MACROS].join("\n"));
  for (const [name, definition] of Object.entries(site)) {
    const [body, args] = typeof definition === "string" ? [definition, 0] : definition;
    // MathJax's definitions are braced so that they can follow ^ and _, which expandMacros does itself.
    assert.deepEqual(loaded.get("\\" + name), { args, body: body.replace(/^\{(.*)\}$/, "$1") }, name);
  }
});

test("the site's other macros convert", () => {
  const source = [...notationMacros(items, {}), ...SITE_MACROS].join("\n");
  assert.equal(convert("\\norm{A\\invs x} \\leq \\abs{\\ip{x}{y}}, x \\in \\realsn", source), "‖A⁻¹x‖ ≤ |⟨x, y⟩|, x ∈ ℝⁿ");
  assert.equal(convert("\\closure{A \\cup B}", source), "A̅ ̅∪̅ ̅B̅");
});

test("every notation option gives definitions that can be read", () => {
  for (const item of items) for (const option of item.options) {
    const { errors, rest } = parseMacros(notationMacros(items, { [item.id]: option.id }).join("\n"));
    assert.deepEqual([errors, rest.trim()], [[], ""], `${item.id}: ${option.id}`);
  }
});

test("chosen options replace the defaults, and unknown ones are ignored", () => {
  const source = notationMacros(items, { nullspace: "N", transpose: "sfT", vector: "bsym", suchthat: "colon", trace: "gone" }).join("\n");
  assert.equal(convert("\\nullspace{A\\trans} \\ni \\vect{x}", source), "N(Aᵀ) ∋ 𝒙");
  assert.equal(convert("\\setdef{x \\suchthat x > 0}", source), "{x : x > 0}");
  assert.equal(convert("\\trace{A}", source), "tr A");
});

test("the converter's page embeds the notation data", () => {
  assert.match(readFileSync("collections/_pages/latex_unicode.html", "utf8"), /id="notation-data">\{\{ site\.data\.notation \| jsonify \}\}/);
});
