// ╭───────────────────────────────────────────────────────────────╮
// │     The decimal expansion of a fraction, by long division      │
// ╰───────────────────────────────────────────────────────────────╯
// No drawing (worked.ts): the reader types a fraction p/q of integers in two boxes, one over the other, and the figure
// divides by long division: a table with a row for each step (the number divided, the digit, and the remainder), until
// the remainder is 0, so that the decimal ends, or until a remainder comes up a second time, so that the digits from
// its first time on repeat forever. The repeating rows are tinted, and the result is written with a bar over the
// repeating digits, such as 1/7 = 0.142857 with a bar over 142857.
//
// Params:
//   p, q:      the fraction at the start (default 1 and 7).
//   max_q:     the largest denominator the figure takes (default 999).

import { integerChars, keepNumberChars } from "../common/number_input";
import { OKABE_ITO } from "../common/scene3d";
import { mathHTML } from "../common/mathjax";
import { Widget, texColor } from "./widget";
import { fillTex, setHTML, workedBox } from "./worked";

export interface Step {
  /** The number divided by q in this step: the numerator, or then 10 times the last remainder. */
  dividend: bigint;
  digit: bigint;
  remainder: bigint;
}

export interface Expansion {
  negative: boolean;
  /** The first step gives the integer part, and the others give the digits after the decimal point. */
  steps: Step[];
  /** The index of the first step whose digits repeat, or null when the decimal ends. */
  repeatFrom: number | null;
}

/** The long division of |p| by q (q > 0), stopping at a remainder of 0 or at the first remainder that repeats. */
export function longDivision(p: bigint, q: bigint): Expansion {
  const negative = p < 0n;
  const a = negative ? -p : p;
  const steps: Step[] = [{ dividend: a, digit: a / q, remainder: a % q }];
  // The step after which each remainder first came up: the steps after a repeated remainder repeat.
  const seen = new Map<bigint, number>();
  let r = a % q;
  while (r !== 0n && !seen.has(r)) {
    seen.set(r, steps.length);
    const dividend = 10n * r;
    steps.push({ dividend, digit: dividend / q, remainder: dividend % q });
    r = dividend % q;
  }
  return { negative: negative && (a !== 0n), steps, repeatFrom: r === 0n ? null : seen.get(r)! };
}

/** The decimal in TeX, such as "0.\overline{142857}" or "-0.375", with at most `maxDigits` digits after the point. */
export function decimalTex(e: Expansion, maxDigits = 40): string {
  const [first, ...rest] = e.steps;
  const digits = rest.map(s => String(s.digit));
  const sign = e.negative ? "-" : "";
  if (digits.length === 0) return `${sign}${first.digit}`;
  const cut = (ds: string[]) => (ds.length > maxDigits ? `${ds.slice(0, maxDigits).join("")}\\ldots` : ds.join(""));
  if (e.repeatFrom === null) return `${sign}${first.digit}.${cut(digits)}`;
  const start = e.repeatFrom - 1;
  return `${sign}${first.digit}.${cut(digits.slice(0, start))}\\overline{${cut(digits.slice(start))}}`;
}

/** What is wrong with the typed numerator and denominator (HTML), or null. */
export function fractionProblem(pText: string, qText: string, maxQ: number): string | null {
  if (!/^\s*[-−]?\d+\s*$/.test(pText)) return "Type an integer for the numerator <i>p</i>.";
  if (!/^\s*\d+\s*$/.test(qText)) return "Type a positive integer for the denominator <i>q</i>.";
  const q = Number(qText);
  if (q === 0) return "The denominator <i>q</i> can't be 0, because division by 0 is undefined.";
  if (q > maxQ) return `This figure divides by denominators up to ${maxQ}.`;
  return null;
}

// ⋘──────── The figure ────────⋙

const DIGIT_COLOR = OKABE_ITO.blue;
/** The most rows of the table: after them, the table says how many more digits repeat. */
const MAX_ROWS = 14;

export const decimalExpansion: Widget = env => {
  const params = env.params;
  const maxQ = Number(params.max_q ?? 999);
  const { box, head, body, note } = workedBox(env);
  box.classList.add("dict-figure__worked--table");
  const field = (label: string, value: unknown, color: string) => {
    const input = document.createElement("input");
    Object.assign(input, { type: "text", inputMode: "numeric", autocomplete: "off", value: String(value) });
    input.className = "dict-figure__field";
    input.style.setProperty("--number-color", color);
    input.setAttribute("aria-label", label);
    keepNumberChars(input, integerChars);
    input.addEventListener("input", render);
    return input;
  };
  const pField = field("The numerator p", params.p ?? 1, OKABE_ITO.orange);
  const qField = field("The denominator q", params.q ?? 7, OKABE_ITO.skyBlue);
  // p over q, with a fraction bar between them.
  const stack = document.createElement("span");
  stack.className = "dict-figure__fraction-input";
  stack.append(pField, qField);
  head.append(stack);

  function render() {
    fillTex(head, render);
    const problem = fractionProblem(pField.value, qField.value, maxQ);
    if (problem) {
      setHTML(body, "");
      setHTML(note, problem);
      return;
    }
    const p = BigInt(pField.value.replace("−", "-").trim()), q = BigInt(qField.value.trim());
    const e = longDivision(p, q);
    const tex = (t: string) => mathHTML(t, render);
    const rows = e.steps.slice(0, MAX_ROWS).map((s, i) => {
      const repeating = e.repeatFrom !== null && i >= e.repeatFrom;
      const what = i === 0 ? "the integer part" : `digit ${i}`;
      return `<tr${repeating ? ' class="is-repeating"' : ""}><td>${tex(`${s.dividend} \\div ${q}`)}</td><td>${tex(texColor(DIGIT_COLOR, String(s.digit)))}</td><td>${tex(String(s.remainder))}</td><td class="dict-figure__muted">${what}</td></tr>`;
    }).join("");
    const more = e.steps.length > MAX_ROWS ? `<tr><td colspan="4" class="dict-figure__muted">… and ${e.steps.length - MAX_ROWS} more steps</td></tr>` : "";
    const table = `<div class="dict-figure__table-scroll"><table class="dict-figure__division-table"><thead><tr><th scope="col">Divide</th><th scope="col">Digit</th><th scope="col">Remainder</th><th scope="col"></th></tr></thead><tbody>${rows}${more}</tbody></table></div>`;
    const fraction = `${p < 0n ? "-" : ""}\\frac{${p < 0n ? -p : p}}{${q}}`;
    const result = `<p class="dict-figure__result">${tex(`\\displaystyle ${fraction} = ${decimalTex(e)}`)}</p>`;
    setHTML(body, table + result);
    const last = e.steps[e.steps.length - 1];
    let why: string;
    if (e.repeatFrom === null) why = `The remainder is ${tex("0")}, so the division ends, and so does the decimal.`;
    else {
      const period = e.steps.length - e.repeatFrom;
      why = `The remainder ${tex(String(last.remainder))} came up before, in the row of ${e.repeatFrom === 1 ? "the integer part" : `digit ${e.repeatFrom - 1}`}, so the rows after that one repeat forever, and so ${period === 1 ? "does the digit" : `do the ${period} digits`} under the bar.`;
    }
    setHTML(note, why);
  }
  render();
  return () => {};
};
