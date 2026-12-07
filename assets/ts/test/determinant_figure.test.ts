// The determinant figure: the determinant, minors, and cofactors of a typed matrix, worked out.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fromInts } from "../src/determinants/det_math";
import { cofactorBlock, cofactorOf, det2Lines, det3Lines, detBlocks, expansionBlock, minorBlock, parseMatrix, struckMatrixTex } from "../src/figures/determinant";
import { fraction } from "../src/matrix/fraction";

const A = fromInts([[1, 2, 3], [4, 5, 6], [7, 8, 10]]);

test("a 2 × 2 determinant as ad − bc", () => {
  assert.deepEqual(det2Lines(fromInts([[3, 1], [2, 4]])), ["= 3(4) - 1(2)", "= 12 - 2", "= 10"]);
  assert.deepEqual(det2Lines(fromInts([[1, -2], [1, 0]])), ["= 1(0) - (-2)(1)", "= 0 - (-2)", "= 2"]);
  // The diagonals in their colors.
  assert.equal(det2Lines(fromInts([[3, 1], [2, 4]]), (k, t) => `[${k}:${t}]`)[0], "= [0:3(4)] - [1:1(2)]");
});

test("a 3 × 3 determinant, expanded along the first row", () => {
  assert.deepEqual(det3Lines(A), [
    "= 1 \\det \\begin{bmatrix} 5 & 6 \\\\ 8 & 10 \\end{bmatrix} - 2 \\det \\begin{bmatrix} 4 & 6 \\\\ 7 & 10 \\end{bmatrix} + 3 \\det \\begin{bmatrix} 4 & 5 \\\\ 7 & 8 \\end{bmatrix}",
    "= 1[5(10) - 6(8)] - 2[4(10) - 6(7)] + 3[4(8) - 5(7)]",
    "= 1(2) - 2(-2) + 3(-3)",
    "= 2 + 4 - 9",
    "= -3",
  ]);
  // A negative entry of the first row goes in parentheses.
  assert.match(det3Lines(fromInts([[-1, 0, 0], [0, 1, 0], [0, 0, 1]]))[0], /^= \(-1\) \\det/);
});

test("minors and cofactors", () => {
  const B = "{\\color[RGB]{0,114,178}{", V = "{\\color[RGB]{213,94,0}{";
  const ij = (i: number, j: number) => `${B}${i}}}${V}${j}}}`;
  const m = minorBlock(A, 1, 2);
  assert.equal(m.left, `M_{${ij(2, 3)}}`);
  // First A with lines through row 2 and column 3, then the smaller matrix.
  assert.match(m.lines[0], /^= \\det \\begin\{bmatrix\} 1 & 2 & /);
  assert.deepEqual(m.lines.slice(1), ["= \\det \\begin{bmatrix} 1 & 2 \\\\ 7 & 8 \\end{bmatrix}", "= 1(8) - 2(7)", "= 8 - 14", "= -6"]);
  assert.deepEqual(cofactorBlock(A, 1, 2), { left: `C_{${ij(2, 3)}}`, lines: [`= (-1)^{${B}2}} + ${V}3}}} M_{${ij(2, 3)}}`, "= (-1)(-6)", "= 6"] });
  assert.deepEqual(cofactorOf(A, 0, 0), fraction(2));
  // The minor of a 2 × 2 matrix is an entry.
  const m2 = minorBlock(fromInts([[3, 1], [2, 4]]), 0, 1);
  assert.equal(m2.lines.length, 2);
  assert.equal(m2.lines[1], "= \\det \\begin{bmatrix} 2 \\end{bmatrix} = 2");
  // Expanding along any row gives the determinant.
  for (let i = 0; i < 3; i++) assert.equal(expansionBlock(A, i).lines.slice(-1)[0], "= -3");
  assert.deepEqual(expansionBlock(A, 1).lines.slice(0, 2), [
    `= a_{${B}2}}1} C_{${B}2}}1} + a_{${B}2}}2} C_{${B}2}}2} + a_{${B}2}}3} C_{${B}2}}3}`,
    `= ${B}4}}(4) + ${B}5}}(-11) + ${B}6}}(6)`,
  ]);
});

test("a matrix with lines through a row and a column", () => {
  const t = struckMatrixTex(fromInts([[3, 1], [2, 4]]), 0, 1);
  const cells = t.replace(/^\\begin\{bmatrix\} | \\end\{bmatrix\}$/g, "").split(/ \\\\ | & /);
  assert.equal(cells.length, 4);
  // Row 1 in blue with a line across; column 2 in vermillion with a line down; both lines through the entry 1, in ink.
  assert.match(cells[0], /^\{\\color\[RGB\]\{0,114,178\}\{\\vphantom\{3\}\\enclose\{horizontalstrike\}\{\\rule\[-0\.1em\]\{0pt\}\{1em\}\\smash\{3\}\\mkern18mu\}\\mkern-18mu\}\}$/);
  assert.match(cells[1], /^\{\\color\[RGB\]\{213,94,0\}\{\\smash\{\\enclose\{verticalstrike\}.*horizontalstrike.*\{\\color\[RGB\]\{47,53,66\}\{1\}\}/);
  assert.equal(cells[2], "2");
  assert.match(cells[3], /^\{\\color\[RGB\]\{213,94,0\}\{\\smash\{\\enclose\{verticalstrike\}\{\\rule\[-0em\]\{0pt\}\{0\.95em\}4\}\}\}\}$/);
});

test("missing entries are question marks", () => {
  const { A: M, bad, empty } = parseMatrix([["1", "2", "3"], ["4", "", "6"], ["7", "8", "10"]]);
  assert.equal(bad, null);
  assert.equal(empty, true);
  // The minor without the missing entry is worked out; the one with it is "?" from the smaller matrix on.
  assert.equal(minorBlock(M, 1, 1).lines.slice(-1)[0], "= -11");
  assert.deepEqual(minorBlock(M, 0, 0).lines.slice(1), ["= \\det \\begin{bmatrix} \\mathord{?} & 6 \\\\ 8 & 10 \\end{bmatrix}", "= \\mathord{?}(10) - 6(8)", "= \\mathord{?} - 48", "= \\mathord{?}"]);
  assert.deepEqual(cofactorBlock(M, 0, 1).lines.slice(1), ["= (-1)(-2)", "= 2"]);
  assert.deepEqual(cofactorBlock(M, 0, 0).lines.slice(1), ["= 1(\\mathord{?})", "= \\mathord{?}"]);
  assert.deepEqual(det2Lines([[fraction(3), null], [fraction(2), fraction(4)]]), ["= 3(4) - \\mathord{?}(2)", "= 12 - \\mathord{?}", "= \\mathord{?}"]);
  assert.deepEqual(det3Lines(M).slice(2), ["= 1(\\mathord{?}) - 2(-2) + 3(\\mathord{?})", "= \\mathord{?} + 4 + \\mathord{?}", "= \\mathord{?}"]);
  // The expansion along row 2: its entry 5 is missing.
  const e = expansionBlock(M, 1).lines;
  assert.equal(e[2], "= 16 + \\mathord{?} + 36");
  assert.equal(e[3], "= \\mathord{?}");
});

test("typed entries", () => {
  assert.deepEqual(parseMatrix([["1", "1/2"], ["-3", "0.25"]]), { A: [[fraction(1), fraction(1, 2)], [fraction(-3), fraction(1, 4)]], bad: null, empty: false });
  assert.deepEqual(parseMatrix([["1", ""], ["2", "3"]]), { A: [[fraction(1), null], [fraction(2), fraction(3)]], bad: null, empty: true });
  assert.deepEqual(parseMatrix([["1", "2"], ["x", "y"]]), { A: [[fraction(1), fraction(2)], [null, null]], bad: [1, 0], empty: false });
});

test("headings on the blocks when there are several", () => {
  const titles = (mode: "det" | "minor" | "cofactor", expand = false) => detBlocks(A, mode, 1, 2, expand).map(b => b.title);
  assert.deepEqual(titles("det"), [undefined]);
  assert.deepEqual(titles("minor"), [undefined]);
  assert.deepEqual(titles("cofactor"), ["Minor", "Cofactor"]);
  assert.deepEqual(titles("cofactor", true), ["Minor", "Cofactor", "Determinant"]);
});
