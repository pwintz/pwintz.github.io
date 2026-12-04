// The diagonalization practice page: the page's P and D, the check of a student's P and D, the
// parts of Aᵏ and e^{At}, random problems, the address encoding, and the steps.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Fraction, add, equals, mul } from "../src/matrix/fraction";
import { CMat, cNumbers, cadd, cinverse, cmatEq, cmatMul, cmul, complexText, cx, toC } from "../src/complex/complex_math";
import {
  EXAMPLES, F, KINDS, Problem, checkPD, components, componentsFrom, decodeProblem, diagonalize, encodeProblem, fromInts, powerOf, problemError, randomProblem, toNumber,
} from "../src/diagonalization/diag_math";
import { buildSteps } from "../src/diagonalization/practice_page";
import { refineStep } from "../src/common/step_practice";
import { expAt, gridRange, morph, movePoint, moveStage } from "../src/diagonalization/visualizer_math";
import { assertMatClose } from "./helpers";

function rng(seed: number): () => number {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}
const fracPow = (x: Fraction, k: number) => Array.from({ length: k }).reduce<Fraction>(acc => mul(acc, x), F(1));
const zeros = (n: number) => Array.from({ length: n }, () => Array.from({ length: n }, () => F(0)));
const matEq = (a: Fraction[][], b: Fraction[][]) => a.every((row, i) => row.every((x, j) => equals(x, b[i][j])));

test("diagonalize: the page's P and D", () => {
  assert.equal(diagonalize(fromInts([[2, 1], [4, 3]])), null);          // Irrational eigenvalues
  const A = fromInts([[4, -2], [1, 1]]);                                  // λ = 2, 3
  const e = diagonalize(A)!;
  assert.deepEqual(e.values.map(z => cNumbers(z)[0]), [2, 3]);
  assert.ok(cmatEq(cmatMul(toC(A), e.P), cmatMul(e.P, e.D)));
  // Each column: integers, no common factor, first nonzero entry positive.
  assert.deepEqual(e.P.map(r => r.map(z => cNumbers(z)[0])), [[1, 2], [1, 1]]);
  assert.equal(diagonalize(fromInts([[1, 1], [0, 1]])), null);          // Defective
  const c = diagonalize(fromInts([[1, -1], [1, 1]]))!;                    // λ = 1 ± i
  assert.deepEqual(c.values.map(cNumbers), [[1, 1], [1, -1]]);
  assert.ok(cmatEq(cmatMul(toC(fromInts([[1, -1], [1, 1]])), c.P), cmatMul(c.P, c.D)));
});

test("checkPD accepts other column orders, scalings, and bases; rejects mismatches", () => {
  const A = fromInts([[4, -2], [1, 1]]);
  const { P, D } = diagonalize(A)!;
  const swap = (M: CMat) => M.map(r => [r[1], r[0]]);
  const Dswap: CMat = [[D[1][1], D[0][1]], [D[1][0], D[0][0]]];
  assert.ok(checkPD(A, swap(P), Dswap).ok);
  assert.ok(checkPD(A, P.map(r => [cmul(r[0], cx(-1, 0)), cmul(r[1], cx(F(1, 2), 0))]), D).ok);
  const bad = checkPD(A, swap(P), D);
  assert.equal(bad.ok, false);
  assert.match(bad.message!, /Column 1 of P must be an eigenvector/);
  assert.deepEqual(bad.marks.slice(0, 4), [false, false, false, false]);
  assert.match(checkPD(A, P, [[D[0][0], cx(1, 0)], [cx(0, 0), D[1][1]]]).message!, /D must be diagonal/);
  assert.match(checkPD(A, P, [[D[0][0], cx(0, 0)], [cx(0, 0), D[0][0]]]).message!, /diagonal of D must be the eigenvalues/);
  assert.match(checkPD(A, [[P[0][0], P[0][0]], [P[1][0], P[1][0]]], [[D[0][0], cx(0, 0)], [cx(0, 0), D[0][0]]]).message!, /diagonal of D/);
  // Zero columns aren't eigenvectors.
  assert.match(checkPD(A, [[cx(0, 0), P[0][1]], [cx(0, 0), P[1][1]]], D).message!, /Column 1 of P/);
  // A repeated eigenvalue: another basis of the 2-dimensional eigenspace.
  const B = fromInts([[2, 0, 0], [0, 2, 0], [1, -1, 3]]);
  const b = diagonalize(B)!;
  assert.ok(checkPD(B, b.P, b.D).ok);
  const P2 = b.P.map(r => [cadd(r[0], r[1]), r[1], r[2]]);
  assert.ok(checkPD(B, P2, b.D).ok);
  // The same eigenvector twice: P isn't invertible.
  const P3 = b.P.map(r => [r[0], r[0], r[2]]);
  assert.match(checkPD(B, P3, b.D).message!, /linearly independent/);
});

test("components: Aᵏ = Σ λᵏ C", () => {
  for (const A of [fromInts([[4, -2], [1, 1]]), fromInts([[2, 0, 0], [0, 2, 0], [1, -1, 3]])]) {
    const parts = components(A);
    const sum = (k: number) => parts.reduce((S, { value, C }) => S.map((r, i) => r.map((x, j) => add(x, mul(fracPow(value, k), C[i][j])))), zeros(A.length));
    for (const k of [0, 1, 5]) assert.ok(matEq(sum(k), powerOf(A, k)), `k = ${k}`);
  }
  assert.equal(components(fromInts([[2, 0, 0], [0, 2, 0], [1, -1, 3]])).length, 2);
});

test("random problems are diagonalizable and within bounds, for every kind", () => {
  const r = rng(11);
  for (const kind of KINDS) {
    for (let t = 0; t < 40; t++) {
      const p = randomProblem(kind, r);
      assert.equal(problemError(p), null, `${kind}: ${encodeProblem(p)}`);
      assert.equal(p.A.length, kind.endsWith("3") ? 3 : 2);
      assert.ok(p.A.flat().every(x => Math.abs(toNumber(x)) <= (p.A.length === 2 ? 9 : 7)), encodeProblem(p));
      const usesK = ["given2", "full2", "complex2", "given3"].includes(kind);
      assert.equal(p.k !== undefined, usesK, kind);
      if (p.k !== undefined) assert.ok(powerOf(p.A, p.k).flat().every(x => Math.abs(toNumber(x)) <= 500), encodeProblem(p));
      assert.deepEqual(decodeProblem(encodeProblem(p)), p);
    }
  }
});

test("problemError explains why a designed matrix can't be practiced", () => {
  assert.match(problemError({ kind: "full2", A: fromInts([[1, 1], [0, 1]]), k: 3 })!, /isn't diagonalizable/);
  assert.match(problemError({ kind: "full2", A: fromInts([[0, -1], [1, 0]]), k: 3 })!, /complex/);
  assert.match(problemError({ kind: "complex2", A: fromInts([[2, 0], [0, 3]]), k: 3 })!, /real/);
  assert.match(problemError({ kind: "full2", A: fromInts([[2, 1], [4, 3]]), k: 3 })!, /can't be typed/);
  assert.notEqual(problemError({ kind: "full2", A: fromInts([[4, -2], [1, 1]]) }), null);   // k missing
  assert.notEqual(problemError({ kind: "full2", A: fromInts([[4, -2], [1, 1]]), k: 13 }), null);
  assert.equal(problemError({ kind: "exp2", A: fromInts([[4, -2], [1, 1]]) }), null);
  assert.notEqual(problemError({ kind: "diag3", A: fromInts([[4, -2], [1, 1]]) }), null);   // Wrong size
  assert.match(problemError({ kind: "diag3", A: fromInts([[2, 1, 0], [0, 2, 0], [0, 0, 3]]) })!, /isn't diagonalizable/);
  assert.equal(decodeProblem("dk=full2&A=1,1;0,1&n=3"), null);
  assert.equal(decodeProblem("dk=nope&A=4,-2;1,1"), null);
  assert.deepEqual(decodeProblem("dk=exp2&A=4,-2;1,1"), { kind: "exp2", A: fromInts([[4, -2], [1, 1]]) });
});

// ⋘──────── The steps ────────⋙

test("every kind: the steps' own answers pass their checks, finals exist, prereqs come earlier", () => {
  const r = rng(5);
  for (const kind of KINDS) {
    for (let t = 0; t < 15; t++) {
      const p = randomProblem(kind, r);
      const steps = buildSteps(p);
      assert.ok(steps.some(s => s.final), kind);
      // At partial support (level 2), the student works some answers.
      assert.ok(steps.some(s => s.final && (s.given ?? 1) < 2), kind);
      steps.forEach((s, k) => {
        s.prereqs.forEach(q => assert.ok(q < k, `${kind} step ${k + 1}`));
        const resolved = refineStep(s, s.prereqs.map(q => steps[q].answer));
        assert.ok(resolved.check(resolved.answer).ok, `${kind} step ${k + 1}: ${encodeProblem(p)}`);
        assert.equal(resolved.answer.length, s.groups.reduce((n, g) => n + (g.type === "mat" ? g.rows * g.cols : g.type === "vec" ? g.n : 1), 0), `${kind} step ${k + 1}`);
      });
    }
  }
});

test("later steps follow the student's own P", () => {
  const p: Problem = { kind: "given2", A: fromInts([[4, -2], [1, 1]]), k: 3 };
  const steps = buildSteps(p);
  const { P, D } = diagonalize(p.A)!;
  // The student swaps the columns and scales the first by −1.
  const mine: CMat = [[cmul(P[0][1], cx(-1, 0)), P[0][0]], [cmul(P[1][1], cx(-1, 0)), P[1][0]]];
  const entries = [...mine.flat(), D[1][1], D[0][1], D[1][0], D[0][0]].map(complexText);
  assert.ok(steps[0].check(entries).ok);
  const inv = refineStep(steps[1], [entries]);
  const expected = cinverse(mine)!.flat().map(complexText);
  assert.deepEqual(inv.answer, expected);
  assert.ok(inv.check(expected).ok);
  assert.equal(steps[1].check(expected).ok, false);   // The unrefined step expects the page's P⁻¹
  // AP and PD, and Dᵏ, for the student's P and D.
  const apd = refineStep(steps[2], [entries]);
  const AP = cmatMul(toC(p.A), mine).flat().map(complexText);
  assert.deepEqual(apd.answer, [...AP, ...AP]);
  assert.deepEqual(refineStep(steps[3], [entries]).answer, ["27", "0", "0", "8"]);
  // Aᵏ doesn't depend on P.
  assert.deepEqual(refineStep(steps[4], [entries, expected, ["27", "0", "0", "8"]]).answer, steps[4].answer);
  // Entering P for P⁻¹ gets a specific message.
  assert.match(inv.check(mine.flat().map(complexText)).message ?? "", /This is .{0,3}P.{0,3}; .*undoes/);
});

test("complex level: eigenvalues and P accept a ± bi entries", () => {
  const steps = buildSteps({ kind: "complex2", A: fromInts([[1, -1], [1, 1]]), k: 4 });  // λ = 1 ± i
  const eig = steps.find(s => /eigenvalues/i.test(s.title))!;
  assert.ok(eig.check(["1+i", "1-i"]).ok && eig.check(["1-i", "1 + i"]).ok);
  assert.equal(eig.check(["1+i", "1+i"]).ok, false);
  assert.deepEqual(steps[steps.length - 1].answer, ["-4", "0", "0", "-4"]);
  const pd = steps.find(s => /P.*D/.test(s.title) && s.final)!;
  // P = [1 1; −i i] with D = diag(1 + i, 1 − i).
  assert.ok(pd.check(["1", "1", "-i", "i", "1+i", "0", "0", "1-i"]).ok);
});

test("the formula steps: Aᵏ = Σ λᵏ C and e^{At} = Σ e^{λt} C, whatever P the student chose", () => {
  const A = fromInts([[4, -2], [1, 1]]);
  const parts = components(A);
  const { P, D } = diagonalize(A)!;
  const swapped = componentsFrom(P.map(r => [r[1], r[0]]), [[D[1][1], D[0][1]], [D[1][0], D[0][0]]])!;
  swapped.forEach((c, i) => assert.ok(cmatEq(c.C, toC(parts[i].C))));
  for (const kind of ["power2", "exp2"] as const) {
    const steps = buildSteps({ kind, A });
    const last = steps[steps.length - 1];
    assert.ok(last.final);
    assert.deepEqual(last.answer, parts.flatMap(c => c.C.flat().map(x => complexText({ re: x, im: F(0) }))));
  }
  // Random formula problems have no zero eigenvalue (0ᵏ isn't a clean term).
  const r = rng(3);
  for (let t = 0; t < 30; t++) assert.ok(components(randomProblem("power2", r).A).every(c => c.value.num !== 0n));
});

// ⋘──────── The picture ────────⋙

test("the factor animation starts at I and ends at A, passing through P⁻¹ and DP⁻¹", () => {
  // A = [4 −2; 1 1], with columns (1, 1) for λ = 2 and (2, 1) for λ = 3.
  const P = [[1, 2], [1, 1]], D = [2, 3];
  const Pinv = [[-1, 2], [1, -1]];
  assertMatClose(morph(P, D, 0), [[1, 0], [0, 1]]);
  assertMatClose(morph(P, D, 1), Pinv);
  assertMatClose(morph(P, D, 2), [[-2, 4], [3, -3]]);
  assertMatClose(morph(P, D, 3), [[4, -2], [1, 1]]);
  // Outside [0, 3], the ends.
  assertMatClose(morph(P, D, -1), [[1, 0], [0, 1]]);
  assertMatClose(morph(P, D, 4), [[4, -2], [1, 1]]);
});

test("e^{At} from P and D", () => {
  const P = [[1, 2], [1, 1]], D = [2, 3];
  assertMatClose(expAt(P, D, 0), [[1, 0], [0, 1]]);
  // e^{At} = e^{2t} C₁ + e^{3t} C₂, with C₁ = [−1 2; −1 2] and C₂ = [2 −2; 1 −1].
  const t = 0.3, a = Math.exp(2 * t), b = Math.exp(3 * t);
  assertMatClose(expAt(P, D, t), [[-a + 2 * b, 2 * a - 2 * b], [-a + b, 2 * a - b]], 1e-12);
});

test("the Examples menu's problems can all be practiced", () => {
  for (const [name, p] of Object.entries(EXAMPLES)) {
    assert.equal(problemError(p), null, name);
    assert.ok(buildSteps(p).length > 0, name);
  }
});

test("the timeline: which move a time is in, and which named point it is nearest", () => {
  // Moves: 0 = P⁻¹ (from 0 to 1), 1 = D (1 to 2), 2 = P (2 to 3).
  assert.deepEqual([0, 0.5, 0.99, 1, 1.5, 2, 2.7, 3].map(moveStage), [0, 0, 0, 1, 1, 2, 2, 2]);
  // The point the current move is heading to: 0 = x (only at the start), 1 = P⁻¹x, 2 = DP⁻¹x, 3 = PDP⁻¹x = Ax.
  assert.deepEqual([0, 0.01, 0.5, 1, 1.2, 2, 2.6, 3].map(movePoint), [0, 1, 1, 1, 2, 2, 3, 3]);
  assert.equal(moveStage(-1), 0);
  assert.equal(movePoint(5), 3);
});

test("gridRange: grid lines reach every edge of the view", () => {
  // The grid's coordinates (c₁, c₂) map to the plane by MP; the lines are c₁ = k and c₂ = k.
  assert.deepEqual(gridRange([[1, 0], [0, 1]], [-3.5, -2.2], [3.5, 2.2]), [[-4, 4], [-3, 3]]);
  assert.deepEqual(gridRange([[2, 0], [0, 2]], [-3.5, -2.2], [3.5, 2.2]), [[-2, 2], [-2, 2]]);
  // A sheared grid, P = [1 2; 1 1]: every corner of the view lies within the ranges.
  const MP = [[1, 2], [1, 1]];
  const r = gridRange(MP, [-5, -5], [5, 5])!;
  const Minv = [[-1, 2], [1, -1]];
  for (const corner of [[-5, -5], [5, -5], [5, 5], [-5, 5]]) {
    const c = Minv.map(row => row[0] * corner[0] + row[1] * corner[1]);
    c.forEach((v, i) => assert.ok(r[i][0] <= v && v <= r[i][1], `corner ${corner}: ${v} in ${r[i]}`));
  }
  // A singular map (the grid collapses onto a line) has no range.
  assert.equal(gridRange([[1, 2], [2, 4]], [-5, -5], [5, 5]), null);
});
