import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Entry, I, complex, div, equals, formatEntry, fraction, isNegative, isUnit, mul, parseEntry, plainEntry,
} from "../src/matrix/complex_entry";
import { fraction as realFraction } from "../src/matrix/fraction";
import { analyze } from "../src/matrix/echelon";
import {
  Matrix, applyOp, decodeOp, encodeOp, isComplexMatrix, nextStep, opLabel, randomComplexProblem, randomProblem,
  parseMatrix, reduceFully, replaceExpression,
} from "../src/gaussian_elimination";

const z = (re: number, im: number) => complex(realFraction(re), realFraction(im));
const parsed = (text: string) => {
  const x = parseEntry(text);
  assert.ok(x, `"${text}" should parse`);
  return x;
};
const tests = { isZero: (x: Entry) => equals(x, fraction(0)), isOne: (x: Entry) => equals(x, fraction(1)), format: formatEntry };

// ⋘──────── Complex entries ────────⋙

test("real entries are written and parsed as fractions", () => {
  for (const [text, shown] of [["3", "3"], ["-2.5", "−5/2"], ["1/3", "1/3"], ["4/-6", "−2/3"], ["−7", "−7"], ["", "0"]]) {
    assert.equal(formatEntry(parsed(text)), shown, text);
  }
  for (const bad of ["abc", "1/0", "3/", "2..5", "(1", "1)"]) assert.equal(parseEntry(bad), null, bad);
});

test("complex entries are written like 1 − 3i/2", () => {
  assert.equal(formatEntry(I), "i");
  assert.equal(formatEntry(z(0, -1)), "−i");
  assert.equal(formatEntry(z(0, 3)), "3i");
  assert.equal(formatEntry(z(2, -1)), "2 − i");
  assert.equal(formatEntry(complex(realFraction(1, 2), realFraction(-3, 2))), "1/2 − 3i/2");
  assert.equal(formatEntry(complex(realFraction(0), realFraction(-1, 2))), "−i/2");
  assert.equal(plainEntry(complex(realFraction(1, 2), realFraction(-3, 2))), "1/2-3i/2");
});

test("complex entries parse, with implicit multiplication and parentheses", () => {
  const cases: [string, Entry][] = [
    ["i", I], ["-i", z(0, -1)], ["2-i", z(2, -1)], ["2 − 3i", z(2, -3)], ["3i/2", complex(realFraction(0), realFraction(3, 2))],
    ["1/2i", complex(realFraction(0), realFraction(1, 2))], ["(1+2i)/5", complex(realFraction(1, 5), realFraction(2, 5))],
    ["2(1-i)", z(2, -2)], ["i*i", z(-1, 0)], ["1/(1+i)", complex(realFraction(1, 2), realFraction(-1, 2))], ["0.5i", complex(realFraction(0), realFraction(1, 2))],
  ];
  for (const [text, value] of cases) assert.ok(equals(parsed(text), value), text);
});

test("plain text of an entry parses back to the entry", () => {
  for (let re = -3; re <= 3; re++) {
    for (let im = -3; im <= 3; im++) {
      for (const den of [1, 2, 5]) {
        const x = complex(realFraction(re, den), realFraction(im, den));
        assert.ok(equals(parsed(plainEntry(x)), x), plainEntry(x));
        assert.ok(equals(parsed(formatEntry(x)), x), formatEntry(x));
      }
    }
  }
});

test("complex arithmetic: division, signs, and units", () => {
  assert.ok(equals(div(fraction(1), I), z(0, -1)));
  assert.ok(equals(mul(div(z(3, 4), z(1, -2)), z(1, -2)), z(3, 4)));
  assert.ok(isNegative(z(-1, 1)) && isNegative(z(0, -2)) && !isNegative(z(1, -1)));
  assert.ok([fraction(1), fraction(-1), I, z(0, -1)].every(isUnit));
  assert.ok(![z(1, 1), fraction(2), complex(realFraction(1, 2))].some(isUnit));
});

test("analyze accepts complex entries", () => {
  const a = analyze([[z(0, 2), z(1, 0)], [z(0, 0), z(1, 1)]], tests);
  assert.equal(a.form, "REF");
  assert.match(a.violations[2][0].message, /row 1 is 2i, not 1/);
});

// ⋘──────── Row reducing complex matrices ────────⋙

test("row operations and their labels with complex multipliers", () => {
  const m: Matrix = [[I, z(1, 0)], [z(1, 1), z(2, 0)]];
  const op = { kind: "replace" as const, i: 1, j: 0, c: z(-1, 1) };
  const after = applyOp(m, op);
  // (1 + i) + (−1 + i)i = (1 + i) + (−i − 1) = 0, and 2 + (−1 + i)(1) = 1 + i.
  assert.ok(equals(after[1][0], fraction(0)) && equals(after[1][1], z(1, 1)));
  assert.equal(opLabel(op), "R<sub>2</sub> → R<sub>2</sub> − (1 − i)R<sub>1</sub>");
  assert.equal(opLabel({ kind: "scale", i: 0, c: z(0, -1) }), "R<sub>1</sub> → −iR<sub>1</sub>");
  assert.match(replaceExpression(z(1, 1), I, z(-1, 1)), /^1 \+ i .*\(1 − i\).*\(.*i.*\)$/);
  for (const o of [op, { kind: "scale" as const, i: 0, c: complex(realFraction(1, 2), realFraction(-1, 2)) }]) {
    const back = decodeOp(encodeOp(o))!;
    assert.equal(encodeOp(back), encodeOp(o));
  }
});

test("random complex problems are complex, small, not in REF, and reduce to RREF", () => {
  for (const [rows, cols] of [[2, 3], [3, 4]]) {
    for (let k = 0; k < 40; k++) {
      const m = randomComplexProblem(rows, cols, true);
      assert.equal(m.length, rows);
      assert.ok(m.every(row => row.length === cols));
      assert.ok(isComplexMatrix(m));
      assert.equal(analyze(m, tests).form, "neither");
      assert.ok(m.flat().every(x => x.re.den === 1n && x.im.den === 1n), "Gaussian integer entries");
      const rref = reduceFully(m, "RREF");
      assert.equal(analyze(rref, tests).form, "RREF");
      assert.equal(nextStep(rref, "RREF"), null);
    }
  }
});

test("real problems are unchanged: real entries and no complex hint", () => {
  const m = randomProblem(3, 4, true);
  assert.ok(!isComplexMatrix(m));
  assert.doesNotMatch(nextStep(m, "RREF")!.subgoal, /\bi\b/);
});

test("typed matrices can have complex entries, written without spaces", () => {
  const result = parseMatrix("1 i | 2-i\n(1+i)/2, 0 | 3i");
  assert.ok(typeof result !== "string");
  assert.ok(result.augmented && isComplexMatrix(result.m));
  assert.ok(equals(result.m[1][0], complex(realFraction(1, 2), realFraction(1, 2))));
  assert.match(parseMatrix("1 2+k") as string, /isn't a number/);
});
