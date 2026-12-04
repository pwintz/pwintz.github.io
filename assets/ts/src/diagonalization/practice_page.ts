// ╭───────────────────────────────────────────────────────────────╮
// │                   Practice: diagonalization                    │
// ╰───────────────────────────────────────────────────────────────╯
// Random problems worked in checked steps (common/step_practice.ts): find the eigenvalues and
// eigenvectors, write A = PDP⁻¹, find P⁻¹, check that AP = PD, and use the diagonalization to find
// Aᵏ, a formula for Aᵏ, or e^{At}. The math is in diag_math.ts.
//
// The student can choose P freely: the columns in any order, any nonzero multiple of each
// eigenvector, and any basis of an eigenspace. The steps after P and D (P⁻¹, AP and PD, Dᵏ) use the
// student's own P and D (`refine`). The last answers (Aᵏ and the matrices in the formulas) don't
// depend on the choice of P.
//
// Every entry is read as a complex number (on the real levels, only real numbers are typed), so one
// set of steps serves every level.

import { Stage } from "../common/practice";
import { Group, Step, StepPractice, Verdict, setupStepPractice } from "../common/step_practice";
import { Fraction, isZero, parseEntry, reduce } from "../matrix/fraction";
import { FMat, rref } from "../matrix/linalg";
import {
  C, CMat, cIsZero, cTex, ceq, cinverse, cmatEq, cmatMul, cmul, complexText, csub, cx, isComplexEntry, parseComplex, toC,
} from "../complex/complex_math";
import { charPoly, diagTermTex, fracTex, matTex, parenTex, polyTex, prodTex, shift, shiftName, shiftTex } from "../eigen/eigen_math";
import {
  Diagonalization, Kind, KINDS, Problem, URL_KEYS, checkPD, components, componentsFrom, decodeProblem, diagonalize, encodeProblem, kindSize,
  powerOf, randomProblem, usesExp,
} from "./diag_math";

const $ = (tex: string) => `\\(${tex}\\)`;
const $$ = (tex: string) => `\\[${tex}\\]`;

export const PIN_KEY = "diagonalization_pinned";

// ⋘──────── Stages of the practice path ────────⋙

export const STAGES: (Stage & { kind: Kind })[] = [
  { id: "given2", kind: "given2", title: "Eigenvalues given", note: "The eigenvalues and eigenvectors of a 2 × 2 matrix are given: write A = PDP⁻¹, check it, and use it to find a power of A." },
  { id: "full2", kind: "full2", title: "Diagonalize a 2 × 2 matrix", note: "Find the eigenvalues and eigenvectors yourself, write A = PDP⁻¹, and use it to find a power of A." },
  { id: "power2", kind: "power2", title: "A formula for Aᵏ", note: "Diagonalize a 2 × 2 matrix, then write Aᵏ for every k as λ₁ᵏ C₁ + λ₂ᵏ C₂." },
  { id: "exp2", kind: "exp2", title: "The matrix exponential", note: "Diagonalize a 2 × 2 matrix, then write e^{At} as e^{λ₁t} C₁ + e^{λ₂t} C₂." },
  { id: "complex2", kind: "complex2", title: "Complex eigenvalues", note: "Diagonalize a 2 × 2 matrix with complex eigenvalues a ± bi, using complex P and D, then find a power of A, which is real." },
  { id: "given3", kind: "given3", title: "3 × 3: eigenvalues given", note: "The eigenvalues and eigenvectors of a 3 × 3 matrix are given: write A = PDP⁻¹, check it, and use it to find a power of A." },
  { id: "diag3", kind: "diag3", title: "Diagonalize a 3 × 3 matrix", note: "Find a basis of each eigenspace of a 3 × 3 matrix, write A = PDP⁻¹, and use it to find e^{At}." },
];

// ⋘──────── Entries ────────⋙

const COMPLEX_HELP = "Enter numbers like <code>3</code>, <code>1/2</code>, <code>2i</code>, <code>-i</code>, <code>1-2i</code>, or <code>(1/2)i</code>.";

/** How the boxes read entries: real numbers, or a + bi on the complex level. */
interface Reader { complex: boolean }
const read = (r: Reader) => (text: string): C | null => {
  if (r.complex) return parseComplex(text);
  const x = parseEntry(text.trim() === "" ? "x" : text);
  return x === null ? null : { re: reduce(x), im: cx(0, 0).im };
};
const acceptOf = (r: Reader) => (r.complex ? { accept: isComplexEntry, acceptHelp: COMPLEX_HELP } : {});
const matGroup = (r: Reader, n: number, before: string): Group => ({ type: "mat", rows: n, cols: n, before, ...acceptOf(r) });
const vecGroup = (r: Reader, n: number, before: string): Group => ({ type: "vec", n, before, ...acceptOf(r) });
const scalarGroup = (r: Reader, before: string): Group => ({ type: "scalar", before, ...(r.complex ? { accept: isComplexEntry, acceptHelp: COMPLEX_HELP, wide: true } : {}) });

const cells = (M: CMat) => M.flat().map(complexText);
const toMat = (values: (C | null)[], n: number, offset = 0): CMat | null => {
  const part = values.slice(offset, offset + n * n);
  if (part.some(z => z === null)) return null;
  return Array.from({ length: n }, (_, i) => part.slice(i * n, (i + 1) * n) as C[]);
};
/** The student's P and D from the entries of the step that asks for them. */
function pdFrom(entries: string[], n: number): { P: CMat; D: CMat } | null {
  const values = entries.map(read({ complex: true }));
  const P = toMat(values, n), D = toMat(values, n, n * n);
  return P && D ? { P, D } : null;
}

/** Every box equals the expected entry; each box is marked. */
const exactC = (r: Reader, expected: C[], mistakes: { value: C[]; message: string }[] = [], fallback?: string) => (values: string[]): Verdict => {
  const got = values.map(read(r));
  const marks = got.map((z, i) => z !== null && ceq(z, expected[i]));
  const ok = marks.every(Boolean);
  if (ok) return { ok, marks };
  const mistake = mistakes.find(m => got.every((z, i) => z !== null && ceq(z, m.value[i])));
  return { ok, marks, message: mistake?.message ?? fallback };
};

// ⋘──────── TeX ────────⋙

const ctex = (z: C) => cTex(z, true);
const cmatTex = (M: CMat) => `\\begin{bmatrix} ${M.map(row => row.map(ctex).join(" & ")).join(" \\\\ ")} \\end{bmatrix}`;
const ccolTex = (v: C[]) => `\\begin{bmatrix} ${v.map(ctex).join(" \\\\ ")} \\end{bmatrix}`;
const cparen = (z: C) => {
  const t = ctex(z);
  return /^[0-9]+i?$|^i$/.test(t) ? t : `\\left(${t}\\right)`;
};
const sub = (k: number, count: number) => (count === 1 ? "" : `_${k + 1}`);
/** λᵏ written with the number: 3^k, (−2)^k, (1/2)^k. */
const powerTex = (x: Fraction) => `${parenTex(x)}^{k}`;
/** e^{λt}: e^{3t}, e^{-t}, e^{t}, e^{0t}. */
function expTex(x: Fraction): string {
  const f = reduce(x);
  const c = f.den === 1n ? (f.num === 1n ? "" : f.num === -1n ? "-" : `${f.num}`) : `(${fracTex(f)})`;
  return `e^{${c}t}`;
}
const diagOf = (D: CMat) => D.map((row, i) => row[i]);

// ⋘──────── Steps ────────⋙

const partial = (step: Step): Step => ({ ...step, given: 2 });
const final = (step: Step): Step => ({ ...step, final: true });

function charPolyStep(A: FMat): Step {
  const p = charPoly(A);  // [det, −tr, 1]
  const [[a, b], [c, d]] = A;
  const r: Reader = { complex: false };
  const values = [p[1], p[0]].map(x => ({ re: reduce(x), im: cx(0, 0).im }));
  return partial({
    title: "Find the characteristic polynomial",
    intro: `<p>Enter its coefficients; they can be negative or 0.</p>`,
    groups: [
      { type: "scalar", before: $("\\det(A - \\lambda I) = \\lambda^2 +"), after: $("\\lambda \\;+") },
      { type: "scalar" },
    ],
    answer: values.map(complexText),
    check: exactC(r, values),
    hints: [
      `Subtract ${$("\\lambda")} from the diagonal entries of ${$("A")}, then use ${$("\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc")} and expand.`,
      `The coefficient of ${$("\\lambda")} is ${$("-(a_{11} + a_{22})")}, minus the trace of ${$("A")}, and the constant term is ${$("\\det A")}.`,
    ],
    worked: $$(`\\det(A - \\lambda I) = \\det ${shiftTex(A)} = ${diagTermTex(a)}${diagTermTex(d)} - ${prodTex(b, c)} = ${polyTex(p)}`),
    prereqs: [],
  });
}

/** The eigenvalues, in any order, each as many times as it is a root. */
function eigenvaluesStep(p: Problem, d: Diagonalization, r: Reader, prereqs: number[]): Step {
  const values = d.values;
  const n = values.length;
  const roots = d.spaces.map(s => s.value);
  let worked: string;
  if (d.complex) {
    const t = reduce(add2(values[0].re, values[1].re));
    worked = `<p>The roots of ${$(polyTex(charPoly(p.A)))} come from the quadratic formula, with a negative discriminant, so they are complex conjugates:</p>`
      + $$(`\\lambda = ${ctex(values[0])}, \\qquad \\lambda = ${ctex(values[1])}.`)
      + `<p>Their sum is ${$(fracTex(t))}, the trace of ${$("A")}, as it should be.</p>`;
  } else {
    worked = `<p>The roots of the characteristic polynomial are ${roots.map(z => $(ctex(z))).join(" and ")}${n > roots.length ? ", with a repeated root" : ""}, so the eigenvalues of ${$("A")} are ${values.map((z, k) => $(`\\lambda${sub(k, n)} = ${ctex(z)}`)).join(", ")}.</p>`;
  }
  return final({
    title: "Find the eigenvalues",
    intro: `<p>List them in whichever order you like${n > roots.length ? ", a repeated eigenvalue as many times as it is a root" : ""}.</p>`,
    groups: values.map((_, k) => scalarGroup(r, $(`\\lambda${sub(k, n)} =`))),
    answer: values.map(complexText),
    check(entries) {
      const got = entries.map(read(r));
      const left = [...values];
      const marks = got.map(z => {
        if (!z) return false;
        const i = left.findIndex(e => ceq(e, z));
        if (i < 0) return false;
        left.splice(i, 1);
        return true;
      });
      const ok = marks.every(Boolean);
      return { ok, marks, message: ok ? undefined : "Each eigenvalue is a root of the characteristic polynomial. List each one as many times as it is a root." };
    },
    hints: d.complex
      ? [`Use the quadratic formula on ${$("\\lambda^2 + b\\lambda + c = 0")}. The discriminant is negative, so the roots are ${$("a \\pm bi")}.`,
        `The square root of a negative number is imaginary: ${$("\\sqrt{-16} = 4i")}.`]
      : n === 2
        ? [`The eigenvalues are the roots of the characteristic polynomial. Factor it, or use the quadratic formula.`]
        : [`The characteristic polynomial is factored in the problem: each factor ${$("(\\lambda - c)")} gives the root ${$("c")}.`],
    worked,
    prereqs,
  });
}
const add2 = (x: Fraction, y: Fraction) => reduce({ num: x.num * y.den + y.num * x.den, den: x.den * y.den });

/** An eigenvector for each eigenvalue of a 2 × 2 matrix (distinct eigenvalues), any nonzero multiple. */
function eigenvectorsStep(A: FMat, d: Diagonalization, r: Reader, prereqs: number[]): Step {
  const n = 2;
  const AC = toC(A);
  const names = d.values.map((_, k) => `\\vect{v}_{${k + 1}}`);
  const shiftC = (z: C): CMat => AC.map((row, i) => row.map((x, j) => (i === j ? csub(x, z) : x)));
  const workedFor = (k: number) => {
    const z = d.values[k], v = d.spaces[k].basis[0];
    if (!d.complex) {
      const M = shift(A, z.re);
      return `<p>For ${$(`\\lambda_${k + 1} = ${ctex(z)}`)}, row reduce ${$(shiftName(z.re))}: ${$$(`${matTex(M)} \\sim ${matTex(rref(M).r)}.`)} Setting the free variable to a convenient value gives ${$(`${names[k]} = ${ccolTex(v)}`)}.</p>`;
    }
    return `<p>For ${$(`\\lambda_${k + 1} = ${ctex(z)}`)}, the rows of ${$(`A - \\lambda_${k + 1} I = ${cmatTex(shiftC(z))}`)} are multiples of each other (over the complex numbers), so one row is enough. A vector perpendicular to the row ${$("(p, q)")} is ${$("(q, -p)")}, up to a multiple: ${$(`${names[k]} = ${ccolTex(v)}`)}.</p>`;
  };
  return {
    title: "Find an eigenvector for each eigenvalue",
    intro: `<p>Every nonzero multiple of an eigenvector is right.</p>`,
    groups: d.values.map((z, k) => vecGroup(r, n, $(`${names[k]} =`))),
    answer: d.spaces.flatMap(s => s.basis[0].map(complexText)),
    check(entries) {
      const got = entries.map(read(r));
      const marks: boolean[] = [];
      let message: string | undefined;
      d.values.forEach((z, k) => {
        const v = got.slice(k * n, (k + 1) * n);
        const ok = v.every(x => x !== null) && !v.every(x => cIsZero(x!))
          && cmatMul(shiftC(z), (v as C[]).map(x => [x])).every(row => cIsZero(row[0]));
        marks.push(...v.map(() => ok));
        if (!ok && !message) {
          message = v.every(x => x !== null && cIsZero(x)) ? `${$(names[k])} is the zero vector, which is never an eigenvector.`
            : `${$(names[k])} isn't an eigenvector for ${$(ctex(z))}: ${$(`(A - ${cparen(z)}I)${names[k]}`)} must be ${$("\\vect{0}")}.`;
        }
      });
      return { ok: marks.every(Boolean), marks, message };
    },
    hints: [
      `For each eigenvalue ${$("\\lambda")}, solve ${$("(A - \\lambda I)\\vect{x} = \\vect{0}")}. Every nonzero solution is an eigenvector.`,
      d.complex
        ? `For a ${$("2 \\times 2")} matrix, ${$("A - \\lambda I")} has rank 1, so its first row ${$("(p, q)")} is enough: ${$("(q, -p)")} solves it.`
        : `Row reduce ${$("A - \\lambda I")}, set the free variable to 1, and solve for the other.`,
    ],
    worked: d.values.map((_, k) => workedFor(k)).join(""),
    prereqs,
  };
}

/** The dimension of each eigenspace of a 3 × 3 matrix (routine: count free variables). */
function dimensionsStep(A: FMat, d: Diagonalization, prereqs: number[]): Step {
  const dims = d.spaces.map(s => s.basis.length);
  const r: Reader = { complex: false };
  const expected = dims.map(k => cx(k, 0));
  return partial({
    title: "Find the dimension of each eigenspace",
    groups: d.spaces.map(s => ({ type: "scalar" as const, before: $(`\\dim(\\nullspaceOf{${shiftName(s.value.re)}}) =`) })),
    answer: expected.map(complexText),
    check: exactC(r, expected, [], "Count the free variables when each matrix A − λI is row reduced."),
    hints: [
      `The eigenspace for ${$("\\lambda")} is the null space of ${$("A - \\lambda I")}. Its dimension is the number of free variables in ${$("(A - \\lambda I)\\vect{x} = \\vect{0}")}.`,
    ],
    worked: d.spaces.map(s => {
      const M = shift(A, s.value.re);
      return `${$$(`${shiftName(s.value.re)} = ${matTex(M)} \\sim ${matTex(rref(M).r)}`)}<p>This has ${s.basis.length === 1 ? "1 free variable" : `${s.basis.length} free variables`}, so the eigenspace for ${$(ctex(s.value))} has dimension ${s.basis.length}.</p>`;
    }).join("") + `<p>The dimensions add up to ${$(`${dims.join(" + ")} = 3`)}, so ${$("A")} has 3 linearly independent eigenvectors and is diagonalizable.</p>`,
    prereqs,
  });
}

/** A basis of each eigenspace of a 3 × 3 matrix. */
function basesStep(A: FMat, d: Diagonalization, prereqs: number[]): Step {
  const r: Reader = { complex: false };
  const groups: Group[] = [];
  const names: string[] = [];
  d.spaces.forEach(s => s.basis.forEach(() => {
    names.push(`\\vect{v}_{${names.length + 1}}`);
    groups.push(vecGroup(r, 3, $(`${names[names.length - 1]} =`)));
  }));
  return final({
    title: "Find a basis of each eigenspace",
    intro: `<p>${d.spaces.map((s, i) => `${s.basis.length === 1 ? `Enter one vector` : `Enter ${s.basis.length} vectors`} for ${$(`\\lambda = ${ctex(s.value)}`)}`).join(", then ")}. Every basis of each eigenspace is right.</p>`,
    groups,
    answer: d.spaces.flatMap(s => s.basis.flatMap(v => v.map(complexText))),
    check(entries) {
      const got = entries.map(read(r));
      const marks: boolean[] = [];
      let message: string | undefined;
      let start = 0;
      for (const s of d.spaces) {
        const k = s.basis.length;
        const M = shift(A, s.value.re);
        const vs: FMat = [];
        for (let j = 0; j < k; j++) {
          const v = got.slice((start + j) * 3, (start + j + 1) * 3);
          const real = v.every(x => x !== null && isZero(x.im)) ? v.map(x => x!.re) : null;
          const ok = real !== null && !real.every(isZero) && cmatMul(toC(M), toC(real.map(x => [x]))).every(row => cIsZero(row[0]));
          marks.push(...v.map(() => ok));
          if (real) vs.push(real);
          if (!ok && !message) message = `${$(names[start + j])} isn't in the eigenspace for ${$(ctex(s.value))}: it must be a nonzero solution of ${$(`(${shiftName(s.value.re)})\\vect{x} = \\vect{0}`)}.`;
        }
        if (!message && k > 1 && rref(vs).pivots.length < k) {
          for (let j = 0; j < k * 3; j++) marks[start * 3 + j] = false;
          message = `The vectors for ${$(ctex(s.value))} are in its eigenspace, but they are linearly dependent, so they aren't a basis.`;
        }
        start += k;
      }
      return { ok: message === undefined, marks, message };
    },
    hints: [
      `For each eigenvalue ${$("\\lambda")}, row reduce ${$("A - \\lambda I")} and write the solutions of ${$("(A - \\lambda I)\\vect{x} = \\vect{0}")} in parametric form: one vector for each free variable.`,
    ],
    worked: d.spaces.map((s, i) => {
      const M = shift(A, s.value.re);
      return `<p>For ${$(`\\lambda = ${ctex(s.value)}`)}: ${$$(`${shiftName(s.value.re)} = ${matTex(M)} \\sim ${matTex(rref(M).r)}`)} Setting each free variable to 1 (and the others to 0) gives ${s.basis.map(v => $(ccolTex(v))).join(" and ")}.</p>`;
    }).join(""),
    prereqs,
  });
}

/** P and D: any valid pair. */
function pdStep(A: FMat, d: Diagonalization, r: Reader, prereqs: number[]): Step {
  const n = A.length;
  return final({
    title: `Write ${$("P")} and ${$("D")}`,
    intro: `<p>Put eigenvectors in the columns of ${$("P")} and their eigenvalues on the diagonal of ${$("D")}, in the same order. Every order of the columns is right, and so is every nonzero multiple of each eigenvector.</p>`,
    groups: [matGroup(r, n, $("P =")), matGroup(r, n, $("D ="))],
    answer: [...cells(d.P), ...cells(d.D)],
    check(entries) {
      const values = entries.map(read(r));
      const P = toMat(values, n), D = toMat(values, n, n * n);
      if (!P || !D) return { ok: false };
      return checkPD(A, P, D);
    },
    hints: [
      `Column ${$("j")} of ${$("P")} is an eigenvector, and the ${$("j")}th diagonal entry of ${$("D")} is its eigenvalue. Every other entry of ${$("D")} is 0.`,
      `For example, ${$(`P = ${cmatTex(d.P)}`)} works with ${$(`D = ${cmatTex(d.D)}`)}.`,
    ],
    worked: $$(`P = ${cmatTex(d.P)}, \\qquad D = ${cmatTex(d.D)}`)
      + `<p>Each column of ${$("P")} is an eigenvector for the diagonal entry of ${$("D")} in the same column, so ${$("AP = PD")}. Other orders and other multiples of the eigenvectors are right too, as long as ${$("P")} and ${$("D")} match.</p>`,
    prereqs,
  });
}

/** Refines a step from the student's P and D (the first of the earlier entries). */
const fromPD = (n: number, make: (P: CMat, D: CMat) => ReturnType<NonNullable<Step["refine"]>>) =>
  (earlier: string[][]) => {
    const pd = pdFrom(earlier[0] ?? [], n);
    return pd ? make(pd.P, pd.D) : {};
  };

function inverseParts(P: CMat, r: Reader): Pick<Step, "answer" | "check" | "worked" | "hints"> {
  const n = P.length;
  const Pinv = cinverse(P)!;
  let worked: string;
  if (n === 2) {
    const [[a, b], [c, e]] = P;
    const det = csub(cmul(a, e), cmul(b, c));
    worked = $$(`P^{-1} = \\frac{1}{\\det P} \\begin{bmatrix} ${ctex(e)} & ${ctex(negC(b))} \\\\ ${ctex(negC(c))} & ${ctex(a)} \\end{bmatrix}, \\qquad \\det P = ${cparen(a)}${cparen(e)} - ${cparen(b)}${cparen(c)} = ${ctex(det)},`)
      + $$(`P^{-1} = ${cmatTex(Pinv)}.`);
  } else {
    worked = `<p>Row reduce ${$("\\left[\\, P \\mid I \\,\\right]")} to ${$("\\left[\\, I \\mid P^{-1} \\,\\right]")}:</p>${$$(`P^{-1} = ${cmatTex(Pinv)}.`)}`;
  }
  return {
    answer: cells(Pinv),
    check: exactC(r, Pinv.flat(), [{ value: P.flat(), message: `This is ${$("P")}; ${$("P^{-1}")} undoes ${$("P")}, so ${$("P P^{-1} = I")}.` }],
      `Check your answer: ${$("P P^{-1}")} must be ${$("I")}.`),
    hints: n === 2
      ? [`For a ${$("2 \\times 2")} matrix, ${$$(`\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}.`)}`]
      : [`Row reduce ${$("\\left[\\, P \\mid I \\,\\right]")}: when the left half is ${$("I")}, the right half is ${$("P^{-1}")}.`],
    worked,
  };
}
const negC = (z: C): C => csub(cx(0, 0), z);

function inverseStep(d: Diagonalization, r: Reader, prereqs: number[]): Step {
  const n = d.P.length;
  return partial({
    title: `Find ${$("P^{-1}")}`,
    groups: [matGroup(r, n, $("P^{-1} ="))],
    ...inverseParts(d.P, r),
    prereqs,
    refine: fromPD(n, P => (cinverse(P) ? inverseParts(P, r) : {})),
  });
}

function checkParts(A: FMat, P: CMat, D: CMat, r: Reader): Pick<Step, "answer" | "check" | "worked"> {
  const AP = cmatMul(toC(A), P), PD = cmatMul(P, D);
  return {
    answer: [...cells(AP), ...cells(PD)],
    check: exactC(r, [...AP.flat(), ...PD.flat()]),
    worked: $$(`AP = ${cmatTex(AP)} = PD`)
      + `<p>Column ${$("j")} of ${$("AP")} is ${$("A")} times column ${$("j")} of ${$("P")}, and column ${$("j")} of ${$("PD")} is the ${$("j")}th diagonal entry of ${$("D")} times column ${$("j")} of ${$("P")}. They are equal because each column of ${$("P")} is an eigenvector. Multiplying ${$("AP = PD")} on the right by ${$("P^{-1}")} gives ${$("A = PDP^{-1}")}.</p>`,
  };
}

function checkStep(A: FMat, d: Diagonalization, r: Reader, prereqs: number[]): Step {
  const n = A.length;
  return partial({
    title: `Check that ${$("AP = PD")}`,
    groups: [matGroup(r, n, $("AP =")), matGroup(r, n, $("PD ="))],
    ...checkParts(A, d.P, d.D, r),
    hints: [
      `Multiply the matrices. Column ${$("j")} of ${$("AP")} is ${$("A")} times column ${$("j")} of ${$("P")}.`,
      `${$("PD")} multiplies each column of ${$("P")} by the diagonal entry of ${$("D")} in that column.`,
    ],
    prereqs,
    refine: fromPD(n, (P, D) => checkParts(A, P, D, r)),
  });
}

function powerDParts(D: CMat, k: number, r: Reader): Pick<Step, "answer" | "check" | "worked"> {
  const Dk = D.map((row, i) => row.map((z, j) => (i === j ? cpowN(z, k) : cx(0, 0))));
  return {
    answer: cells(Dk),
    check: exactC(r, Dk.flat(), [], `Raise each diagonal entry of ${$("D")} to the power ${k}; the entries off the diagonal stay 0.`),
    worked: $$(`D^{${k}} = \\begin{bmatrix} ${D.map((row, i) => row.map((z, j) => (i === j ? `${cparen(z)}^{${k}}` : "0")).join(" & ")).join(" \\\\ ")} \\end{bmatrix} = ${cmatTex(Dk)}`),
  };
}
function cpowN(z: C, k: number): C {
  let w = cx(1, 0);
  for (let i = 0; i < k; i++) w = cmul(w, z);
  return w;
}

function powerDStep(d: Diagonalization, k: number, r: Reader, prereqs: number[]): Step {
  const n = d.P.length;
  return partial({
    title: `Find ${$(`D^{${k}}`)}`,
    groups: [matGroup(r, n, $(`D^{${k}} =`))],
    ...powerDParts(d.D, k, r),
    hints: [`A power of a diagonal matrix is diagonal: raise each diagonal entry to the power ${k}.`],
    prereqs,
    refine: fromPD(n, (_P, D) => powerDParts(D, k, r)),
  });
}

function powerAWorked(A: FMat, P: CMat, D: CMat, k: number): string {
  const Pinv = cinverse(P);
  if (!Pinv) return "";
  const Dk = D.map((row, i) => row.map((z, j) => (i === j ? cpowN(z, k) : cx(0, 0))));
  const Ak = cmatMul(cmatMul(P, Dk), Pinv);
  return $$(`A^{${k}} = P D^{${k}} P^{-1} = ${cmatTex(P)} ${cmatTex(Dk)} ${cmatTex(Pinv)} = ${cmatTex(Ak)}`)
    + `<p>In ${$(`A^{${k}} = (PDP^{-1})(PDP^{-1})\\cdots(PDP^{-1})`)}, each ${$("P^{-1}P")} in the middle is ${$("I")}, so only ${$(`P D^{${k}} P^{-1}`)} is left.</p>`;
}

function powerAStep(A: FMat, d: Diagonalization, k: number, r: Reader, prereqs: number[]): Step {
  const n = A.length;
  const Ak = toC(powerOf(A, k));
  const entrywise = toC(A.map(row => row.map(x => reduce({ num: x.num ** BigInt(k), den: x.den ** BigInt(k) }))));
  return final({
    title: `Find ${$(`A^{${k}} = P D^{${k}} P^{-1}`)}`,
    groups: [matGroup(r, n, $(`A^{${k}} =`))],
    answer: cells(Ak),
    check: exactC(r, Ak.flat(), cmatEq(entrywise, Ak) ? [] : [{
      value: entrywise.flat(),
      message: `${$(`A^{${k}}`)} isn't found entry by entry. Use ${$(`A^{${k}} = P D^{${k}} P^{-1}`)}.`,
    }], `Multiply ${$("P")}, ${$(`D^{${k}}`)}, and ${$("P^{-1}")}, in that order.`),
    hints: [
      `${$(`A^{${k}} = P D^{${k}} P^{-1}`)}: multiply ${$(`P D^{${k}}`)} first (it scales the columns of ${$("P")}), then multiply by ${$("P^{-1}")}.`,
      ...(d.complex ? [`The entries of ${$("P")} and ${$("D")} are complex, but ${$(`A^{${k}}`)} is real because ${$("A")} is.`] : []),
    ],
    worked: powerAWorked(A, d.P, d.D, k),
    prereqs,
    refine: fromPD(n, (P, D) => ({ worked: powerAWorked(A, P, D, k) })),
  });
}

function formulaWorked(P: CMat, D: CMat, exp: boolean): string {
  const parts = componentsFrom(P, D);
  if (!parts) return "";
  const f = (z: C) => (exp ? expTex(z.re) : powerTex(z.re));
  const n = P.length;
  return `<p>${$(exp ? "e^{At} = P e^{Dt} P^{-1}" : "A^k = P D^k P^{-1}")}. Split ${$(exp ? "e^{Dt}" : "D^k")} into one diagonal matrix for each eigenvalue: ${$(exp ? "e^{\\lambda t} E" : "\\lambda^k E")}, where ${$("E")} has 1 in the places of that eigenvalue and 0 elsewhere. Then ${$(exp ? "e^{At}" : "A^k")} is a sum of terms ${$(exp ? "e^{\\lambda t} P E P^{-1}" : "\\lambda^k P E P^{-1}")}:</p>`
    + parts.map(c => {
      const E = D.map((row, i) => row.map((_, j) => cx(i === j && ceq(D[i][i], c.value) ? 1 : 0, 0)));
      return $$(`${f(c.value)}: \\quad P ${cmatTex(E)} P^{-1} = ${cmatTex(c.C)}`);
    }).join("")
    + $$(`${exp ? "e^{At}" : "A^k"} = ${parts.map(c => `${f(c.value)} ${cmatTex(c.C)}`).join(" + ")}`)
    + (n === 2 ? `<p>Each matrix is a column of ${$("P")} times the matching row of ${$("P^{-1}")}.</p>` : "")
    + `<p>These matrices are the same for every choice of ${$("P")}.${exp ? ` At ${$("t = 0")}, they add up to ${$("e^{0} = I")}.` : ` At ${$("k = 0")}, they add up to ${$("A^0 = I")}.`}</p>`;
}

function formulaStep(A: FMat, d: Diagonalization, exp: boolean, prereqs: number[]): Step {
  const n = A.length;
  const parts = components(A);
  const r: Reader = { complex: false };
  const f = (x: Fraction) => (exp ? expTex(x) : powerTex(x));
  return final({
    title: exp ? `Write ${$("e^{At}")}` : `Write ${$("A^k")} for every ${$("k")}`,
    intro: `<p>${exp ? `${$("e^{At} = P e^{Dt} P^{-1}")}, where ${$("e^{Dt}")} has ${$("e^{\\lambda t}")} on its diagonal.` : `${$("A^k = P D^k P^{-1}")}, where ${$("D^k")} has ${$("\\lambda^k")} on its diagonal.`} Enter the matrix that multiplies each ${exp ? $("e^{\\lambda t}") : $("\\lambda^k")}.</p>`,
    groups: parts.map((c, i) => ({ type: "mat" as const, rows: n, cols: n, before: $(`${i > 0 ? "+\\;" : `${exp ? "e^{At}" : "A^k"} = `}${f(c.value)}`) })),
    answer: parts.flatMap(c => toC(c.C).flat().map(complexText)),
    check: exactC(r, parts.flatMap(c => toC(c.C).flat()), [], `Each matrix is ${$("P E P^{-1}")}, where ${$("E")} has 1 on the diagonal where ${$("D")} has that eigenvalue, and 0 elsewhere. Together, the matrices add up to ${$("I")}.`),
    hints: [
      `Write ${$(exp ? "e^{Dt}" : "D^k")} as a sum: ${$(exp ? "e^{Dt}" : "D^k")} ${$("=")} ${parts.map(c => `${$(f(c.value))} ${$("E")}`).join(" + ")}, where each ${$("E")} is diagonal with 1 where ${$("D")} has that eigenvalue. Then multiply each term by ${$("P")} on the left and ${$("P^{-1}")} on the right.`,
      n === 2 ? `For a ${$("2 \\times 2")} matrix with two eigenvalues, the matrix for ${$("\\lambda_j")} is column ${$("j")} of ${$("P")} times row ${$("j")} of ${$("P^{-1}")}.` : `Check: the matrices add up to ${$("I")}.`,
    ],
    worked: formulaWorked(d.P, d.D, exp),
    prereqs,
    refine: fromPD(n, (P, D) => ({ worked: formulaWorked(P, D, exp) })),
  });
}

// ⋘──────── Problems ────────⋙

export function buildSteps(p: Problem): Step[] {
  const A = p.A;
  const d = diagonalize(A);
  if (!d) return [];
  const r: Reader = { complex: d.complex };
  const k = p.k ?? 1;
  switch (p.kind) {
    case "given2":
    case "given3":
      return [
        pdStep(A, d, r, []),
        inverseStep(d, r, [0]),
        checkStep(A, d, r, [0]),
        powerDStep(d, k, r, [0]),
        powerAStep(A, d, k, r, [0, 1, 3]),
      ];
    case "full2":
    case "complex2":
      return [
        charPolyStep(A),
        eigenvaluesStep(p, d, r, [0]),
        eigenvectorsStep(A, d, r, [1]),
        pdStep(A, d, r, [2]),
        inverseStep(d, r, [3]),
        checkStep(A, d, r, [3]),
        powerDStep(d, k, r, [3]),
        powerAStep(A, d, k, r, [3, 4, 6]),
      ];
    case "power2":
    case "exp2":
      return [
        charPolyStep(A),
        eigenvaluesStep(p, d, r, [0]),
        eigenvectorsStep(A, d, r, [1]),
        pdStep(A, d, r, [2]),
        inverseStep(d, r, [3]),
        checkStep(A, d, r, [3]),
        formulaStep(A, d, usesExp(p.kind), [3, 4]),
      ];
    case "diag3":
      return [
        eigenvaluesStep(p, d, r, []),
        dimensionsStep(A, d, [0]),
        basesStep(A, d, [1]),
        pdStep(A, d, r, [2]),
        inverseStep(d, r, [3]),
        checkStep(A, d, r, [3]),
        formulaStep(A, d, true, [3, 4]),
      ];
  }
}

/** −(λ − 2)²(λ − 3) and the like, from the eigenvalues (the leading coefficient of det(A − λI) is (−1)ⁿ). */
function factoredTex(d: Diagonalization, n: number): string {
  const factor = (x: Fraction) => (isZero(x) ? "\\lambda" : x.num < 0n ? `(\\lambda + ${fracTex({ num: -x.num, den: x.den })})` : `(\\lambda - ${fracTex(x)})`);
  return `${n % 2 === 1 ? "-" : ""}${d.spaces.map(s => `${factor(s.value.re)}${s.basis.length > 1 ? `^{${s.basis.length}}` : ""}`).join("")}`;
}

export function statementHtml(p: Problem): string {
  const A = `A = ${matTex(p.A)}`;
  const d = diagonalize(p.A);
  if (!d) return `<p>The matrix ${$$(A)} isn't diagonalizable.</p>`;
  const n = kindSize(p.kind);
  const power = $(`A^{${p.k}}`);
  switch (p.kind) {
    case "given2":
    case "given3": {
      const list = d.spaces.map(s => `${$(`\\lambda = ${ctex(s.value)}`)}, with ${s.basis.length === 1 ? `eigenvector ${$(ccolTex(s.basis[0]))}` : `eigenspace basis ${s.basis.map(v => $(ccolTex(v))).join(", ")}`}`);
      return `<p>The matrix ${$$(`${A}`)} has the eigenvalues ${list.join(n === 2 ? " and " : "; ")}.</p>
        <p>Diagonalize ${$("A")}: write ${$("A = PDP^{-1}")} and check it. Then use the diagonalization to find ${power}.</p>`;
    }
    case "full2":
      return `<p>Diagonalize ${$$(`${A}:`)} find its eigenvalues and eigenvectors, write ${$("A = PDP^{-1}")}, and check it. Then use the diagonalization to find ${power}.</p>`;
    case "power2":
      return `<p>Diagonalize ${$$(`${A},`)} then use the diagonalization to write ${$("A^k")} for every integer ${$("k \\ge 0")}.</p>`;
    case "exp2":
      return `<p>Diagonalize ${$$(`${A},`)} then use the diagonalization to find the matrix exponential ${$("e^{At}")}.</p>`;
    case "complex2":
      return `<p>The matrix ${$$(A)} has complex eigenvalues. Diagonalize it over the complex numbers, with complex ${$("P")} and ${$("D")}, then use the diagonalization to find ${power}.</p>`;
    case "diag3":
      return `<p>The matrix ${$$(A)} has the characteristic polynomial ${$$(`\\det(A - \\lambda I) = ${factoredTex(d, 3)}.`)} Diagonalize ${$("A")}, then use the diagonalization to find ${$("e^{At}")}.</p>`;
  }
}

// ⋘──────── The page ────────⋙

type Hooks = Required<Pick<Parameters<typeof setupStepPractice<Problem, Kind>>[0], "onLoad" | "onStatus">>;

export function setupPracticePage(hooks: Hooks): StepPractice<Problem> {
  return setupStepPractice<Problem, Kind>({
    prefix: "dg",
    key: "diagonalization",
    stages: STAGES,
    kinds: KINDS,
    helpText: "Guided Learning is a series of levels, from easy to hard: 2 × 2 matrices with the eigenvalues given, then found, formulas for powers and the matrix exponential, complex eigenvalues, and 3 × 3 matrices. Each level gives a new random problem of its kind each time. After two problems at a level with no hints, the page suggests the next level. To choose the kind of problem or type your own matrix, choose “Design your own problems” instead.",
    urlKeys: URL_KEYS,
    randomProblem: kind => randomProblem(kind),
    encode: encodeProblem,
    decode: decodeProblem,
    statementHtml,
    buildSteps,
    levels: {
      names: ["Full", "Partial", "None"],
      descriptions: ["The page works every step: a worked example", "The page does the routine calculations; you do the main steps", "Solve the whole problem by hand, then enter the answers"],
      helpText: "#dg-help-support",
    },
    onLoad: hooks.onLoad,
    onStatus: hooks.onStatus,
  });
}
