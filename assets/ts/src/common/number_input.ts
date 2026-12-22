// ╭───────────────────────────────────────────────────────────────╮
// │              Text boxes that take only numbers                │
// ╰───────────────────────────────────────────────────────────────╯
// A text box for a number drops every character that can't be part of one as it is typed or
// pasted, keeping the caret where it was. The filters say which characters stay; signs include
// the typographic minus signs "−" and "–", and spaces stay so that "1 / 3" can be typed.

/** An integer: digits and signs. */
export const integerChars = (text: string) => text.replace(/[^0-9+\-−–\s]/g, "");
/** A real number, such as 3, −2.5, or 1/3: digits, a decimal point, a fraction slash, and signs. */
export const entryChars = (text: string) => text.replace(/[^0-9./+\-−–\s]/g, "");
/** A count or other whole number of at least zero: digits only. */
export const wholeNumberChars = (text: string) => text.replace(/[^0-9]/g, "");
/** A decimal number of at least zero, such as a percentage: digits and a decimal point. */
export const decimalChars = (text: string) => text.replace(/[^0-9.]/g, "");
/** A list of real numbers, separated by commas, semicolons, or spaces. */
export const numberListChars = (text: string) => text.replace(/[^0-9./+\-−–\s,;]/g, "");
/** A complex number, such as 2 − i or (1 + 2i)/5: a real number's characters, i or j, parentheses, and products. */
export const complexEntryChars = (text: string) => text.replace(/[^0-9./+\-−–\s()*·×ij]/g, "");

/**
 * Makes `input` drop each character that `chars` removes (by default, each one that can't be part
 * of a real number). Call it before adding the box's other "input" listeners, so that they see the
 * cleaned text.
 */
export function keepNumberChars(input: HTMLInputElement, chars: (text: string) => string = entryChars): void {
  input.addEventListener("input", () => {
    const text = input.value, kept = chars(text);
    if (kept === text) return;
    const caret = input.selectionStart ?? text.length;
    const before = chars(text.slice(0, caret)).length;
    input.value = kept;
    input.setSelectionRange(before, before);
  });
}
