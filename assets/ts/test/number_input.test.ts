// The filters of the text boxes that take only numbers.
import { test } from "node:test";
import assert from "node:assert/strict";
import { complexEntryChars, decimalChars, entryChars, integerChars, numberListChars, wholeNumberChars } from "../src/common/number_input";

test("entryChars keeps only the characters of a real number", () => {
  assert.equal(entryChars("a"), "");
  assert.equal(entryChars("1a2"), "12");
  assert.equal(entryChars("-2.5"), "-2.5");
  assert.equal(entryChars("−1/3"), "−1/3");
  assert.equal(entryChars(" +4 / 5 "), " +4 / 5 ");
  assert.equal(entryChars("x=3e2!"), "32");
  assert.equal(entryChars("1, 2"), "1 2");
});

test("integerChars drops decimal points and fraction slashes", () => {
  assert.equal(integerChars("-12"), "-12");
  assert.equal(integerChars("1.5/2a"), "152");
});

test("numberListChars keeps separators", () => {
  assert.equal(numberListChars("1, 2.5; −1/3 x"), "1, 2.5; −1/3 ");
});

test("complexEntryChars keeps i, j, parentheses, and products", () => {
  assert.equal(complexEntryChars("(1+2i)/5"), "(1+2i)/5");
  assert.equal(complexEntryChars("3j·2×1*k"), "3j·2×1*");
  assert.equal(complexEntryChars("abc"), "");
});

test("wholeNumberChars keeps only digits", () => {
  assert.equal(wholeNumberChars("12"), "12");
  assert.equal(wholeNumberChars("-1.5 e3"), "153");
});

test("decimalChars keeps digits and decimal points", () => {
  assert.equal(decimalChars("62.5"), "62.5");
  assert.equal(decimalChars("−7.5 %"), "7.5");
});
