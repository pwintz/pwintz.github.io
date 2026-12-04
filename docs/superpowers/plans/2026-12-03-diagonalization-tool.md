# Diagonalization Practice Tool Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A new step-practice page, `/tools/diagonalization/`, with seven levels. Students build A = PDP⁻¹ and then use it to find Aᵏ or e^{At}. The page has a 2D picture for 2 × 2 problems and a 3D picture for 3 × 3 problems.

**Architecture:**
- The math lives in a pure module, `diagonalization/diag_math.ts`.
- The steps live in `diagonalization/practice_page.ts`, built on `common/step_practice.ts`.
- `step_practice.ts` gains two small features:
  - `accept` on `vec`/`mat` groups, for complex entries.
  - `refine`, so later steps use the student's own P and D.
- One visualizer module picks a 2D canvas or a 3D `Scene` by matrix size.
- The page HTML and the entry script copy the Determinants page's structure.

**Tech Stack:** TypeScript bundled by esbuild (`npm run build:ts`), `node:test` unit tests (`npm test`), Jekyll page, MathJax, `common/scene3d.ts`.

**Spec:** `docs/superpowers/specs/2026-12-03-diagonalization-tool-design.md`

## Global Constraints

- **Page and wiring:**
  - Page: `collections/_pages/diagonalization.html`, `permalink: /tools/diagonalization/`.
  - Front matter: `published: false`, `tool_categories: [Linear Algebra, Math]`, `full_width: true`, `date_added: 2026-12-03`.
  - Element-id prefix `dg-`; saved-data key `diagonalization`; pin key `diagonalization_pinned`.
- **Arithmetic:** exact fractions (`matrix/fraction.ts`) and exact complex numbers (`complex/complex_math.ts` `C`). Never use floats in answers or checks.
- **Entries:** every answer box takes a number: an integer, a fraction, or, on the complex level, `a+bi`. Never a formula.
- **Support levels:** `["Full", "Partial", "None"]`, the same descriptions as the Eigenvalues tool, and the same `given`/`final` conventions:
  - `given: 2` means routine: the page works the step at Full and Partial.
  - `final` means an answer entered at None.
- **Picture:** answers stay hidden until the steps are finished:
  - eigenvalues
  - eigenvector lines and planes
  - the factor animation
  - the Aᵏ points and e^{At} curve
- **Site rules for prose and TeX:**
  - notation macros (`\vect{x}`, `A\trans`, `\reals`)
  - `\setdef{}` for sets
  - no `*` in TeX
  - no inline `\frac` except 1/2
  - column vectors as `bmatrix`
  - no dots between numbers: 3(−2), not 3 · (−2)
  - no "any" or "respectively"
  - one sentence per line in Markdown/HTML source
- **Settings and graphs:**
  - a toolbar with side labels
  - a "?" `data-help` on each non-obvious setting, with option lists as `<dl>` via `<template>`
  - an Examples `<select>` with a prompt option
  - centered bold titles above graphs
  - Okabe–Ito colors
  - pinnable panels via `setupPanels("dg", …)`
- **Builds:** check-build with `bundle exec jekyll build --unpublished --destination <scratchpad>/site`, never into `_site`.
- **Commits:** don't commit. The user commits on request, directly to `main` with pathspecs.

## Review Focus

1. **A designed matrix that isn't diagonalizable.** For example, [1 1; 0 1], or a 3 × 3 with a defective repeated eigenvalue.
   `problemError` should say why and suggest the Eigenvalues tool. It should never build steps.
   The test is in Task 3.
2. **The student's P with columns in a different order, eigenvectors scaled by −1 or 1/2, or, for a repeated eigenvalue, a different basis of the eigenspace.**
   The later P⁻¹, AP, PD, and Dᵏ steps should accept answers computed from that P.
   The test is in Task 4.
3. **D entered in a different order than P's columns.**
   It should be marked wrong, with the message "Column j of P must be an eigenvector for the j-th diagonal entry of D".
   The test is in Task 4.
4. **Complex entries typed as `-i`, `i`, `2i`, `1 - 2i`, `1/2+3/2i`, `3`, or with spaces.**
   They should parse.
   `2+`, `i2`, `1+2j`, and `ii` should be rejected without counting as a wrong check.
   The test is in Task 1.
5. **Reloading a URL for a problem whose steps used the student's P (after a refresh).**
   The refined steps should be rebuilt from the saved entries, with the same answers.
   The test is in Task 2 (`refineStep` is pure and deterministic in its inputs).

---

### Task 1: Complex entries and complex matrix arithmetic

**Files:**
- Modify: `assets/ts/src/complex/complex_math.ts` (append)
- Test: `assets/ts/test/complex_numbers.test.ts` (append)

**Interfaces:**
- Produces:
  - `parseComplex(text: string): C | null`
  - `complexText(z: C): string`: the entry form, such as `"1-2i"`, `"-i"`, `"3"`, `"1/2+3/2i"`; the inverse of `parseComplex`.
  - `complexTex(z: C): string`: TeX, such as `1 - 2i`.
  - `type CMat = C[][]`
  - `toC(M: FMat): CMat`
  - `cmatMul(a: CMat, b: CMat): CMat`
  - `cinverse(M: CMat): CMat | null`: Gauss–Jordan over `C`; null if singular.
  - `cmatEq(a: CMat, b: CMat): boolean`
  - `isReal(M: CMat): boolean`

- [ ] **Step 1: Write the failing tests**

```ts
test("complex entries parse in the forms students type", () => {
  const ok: [string, [number, number]][] = [["i", [0, 1]], ["-i", [0, -1]], ["2i", [0, 2]], ["1 - 2i", [1, -2]],
    ["1/2+3/2i", [0.5, 1.5]], ["3", [3, 0]], [" -4 + i ", [-4, 1]], ["0.5-0.25i", [0.5, -0.25]]];
  for (const [text, [re, im]] of ok) assert.deepEqual(cNumbers(parseComplex(text)!), [re, im], text);
  for (const bad of ["", "2+", "i2", "1+2j", "ii", "1+2i+3"]) assert.equal(parseComplex(bad), null, bad);
  for (const z of [cx(1, -2), cx(0, -1), cx(3, 0), cx(F(1, 2), F(3, 2))]) assert.ok(ceq(parseComplex(complexText(z))!, z));
});

test("complex matrices: products and inverses", () => {
  const P: CMat = [[cx(1, 0), cx(1, 0)], [cx(0, 1), cx(0, -1)]];
  const Pi = cinverse(P)!;
  assert.ok(cmatEq(cmatMul(P, Pi), toC([[F(1), F(0)], [F(0), F(1)]])));
  assert.equal(cinverse([[cx(1, 1), cx(2, 2)], [cx(1, 0), cx(2, 0)]]), null);
});
```

- [ ] **Step 2: Run `npm test` and check that it fails**
  Expected: FAIL (`parseComplex` is not exported).
- [ ] **Step 3: Implement the functions above.**
  `parseComplex` matches `^([+-]?num)?\s*([+-]\s*num?\s*i)?$` (or a lone `[+-]?num?i`), where `num` is what `parseEntry` reads.
  It parses the parts with `parseEntry`.
- [ ] **Step 4: Run `npm test`.** Expected: PASS, with the existing tests still passing.

### Task 2: `step_practice.ts` — accepting entries in vectors and matrices, and refining steps from earlier entries

**Files:**
- Modify: `assets/ts/src/common/step_practice.ts`
  - the `Group` union
  - the `Step` interface
  - `buildGroup`
  - `check` (`readable`)
  - `renderSteps`, `update`, and `show`
- Test: `assets/ts/test/practice_steps.test.ts` (append)

**Interfaces:**
- Produces:
  - **`Group`:** the `vec` and `mat` variants gain `accept?: (value: string) => boolean; acceptHelp?: string`.
    Their boxes get `inputMode = "text"` when `accept` is set.
    `check`'s `readable` uses `accept` for every group type.
  - **`Step`** gains `refine?: (earlier: string[][]) => Partial<Pick<Step, "intro" | "answer" | "check" | "hints" | "worked">>`.
    - `earlier[i]` holds the entries of `prereqs[i]`: the student's entries if that step's status is `"right"`, or else that step's `answer` (given, shown, or by hand).
  - **`export function refineStep(base: Step, earlier: string[][]): Step`:** returns `base` when there is no `refine`, and `{ ...base, ...base.refine(earlier) }` otherwise.
  - **Wiring:**
    - Keep `baseSteps` from `o.buildSteps(p)`.
    - In `update()`, for each unlocked step with `refine`, rebuild `steps[s] = refineStep(baseSteps[s], earlierOf(s))` when the joined `earlier` text changed.
    - If that step is `given(s)`, refill its boxes with the new answer.
    - Apply refinement in prerequisite order (steps are already ordered), so a refined step can feed a later one.
    - `renderSteps` runs the same pass before filling given steps.

- [ ] **Step 1: Write the failing tests**

```ts
test("refineStep: later steps use the entries of the steps they depend on", () => {
  const base: Step = { title: "t", groups: [{ type: "scalar" }], answer: ["0"], check: () => ({ ok: false }), hints: [], worked: "", prereqs: [0],
    refine: ([[x]]) => ({ answer: [`${Number(x) * 2}`], check: v => ({ ok: v[0] === `${Number(x) * 2}` }) }) };
  const r = refineStep(base, [["3"]]);
  assert.deepEqual(r.answer, ["6"]);
  assert.ok(r.check(["6"]).ok);
  const plain: Step = { ...base, refine: undefined };
  assert.equal(refineStep(plain, [["3"]]), plain);   // Without refine, the same object
});
```

- [ ] **Step 2: Run `npm test` and check that it fails** (`refineStep` is not exported).
- [ ] **Step 3: Implement `refineStep`, the `accept` option on `vec`/`mat`, and the wiring described above.**
- [ ] **Step 4: Run `npm test`.** Expected: PASS. The eigen, projection, determinants, and complex tests are unchanged.
- [ ] **Step 5: Check by hand that the existing pages are unchanged.**
  1. Run `npm run build:ts`.
  2. Serve per the browser-testing memory.
  3. On `/tools/determinants/` and `/tools/projection_least_squares/`, work one problem at Partial: Check, Hint, and Show all behave as before.

### Task 3: `diag_math.ts` — problems, diagonalizations, checks, and the address

**Files:**
- Create: `assets/ts/src/diagonalization/diag_math.ts`
- Modify: `assets/ts/src/eigen/eigen_math.ts`, to export `similar` and `diag`. They are already used internally; export them, don't copy them.
- Test: `assets/ts/test/diagonalization.test.ts`

**Interfaces:**
- Consumes:
  - from `eigen_math`: `rationalEigen`, `charPoly`, `inverse`, `randomUnimodular`, `similar`, `diag`, `eigen2`, `fromInts`, `F`, `matTex`, `fracTex`
  - from Task 1: the complex functions
  - from `linalg`: `clearDenominators`
- Produces:
  - **Kinds:**
    - `type Kind = "given2" | "full2" | "power2" | "exp2" | "complex2" | "given3" | "diag3"`
    - `KINDS: readonly Kind[]`, in that order
  - **`interface Problem { kind: Kind; A: FMat; k?: number }`**
    - `k` is required for `given2`, `full2`, `complex2`, and `given3`.
  - **`interface Diagonalization { P: CMat; D: CMat; values: C[]; spaces: { value: C; basis: CMat /* columns */ }[] }`**
    - Real problems have `im = 0`.
  - **`diagonalize(A: FMat): Diagonalization | null`**
    - It returns null when A isn't diagonalizable over ℚ or ℚ(i) with typeable entries.
    - The page's P:
      - eigenvalues in increasing order (complex: a − bi before a + bi)
      - each basis vector scaled to integer entries with no common factor, first nonzero entry positive
      - for a complex 2 × 2 A = [a b; c d], v = (b, λ − a), or (λ − d, c) when b = 0
  - **`interface PDVerdict { ok: boolean; message?: string; marks: (boolean | null)[] }`**
    - marks are over P's n² entries, then D's n²
  - **`checkPD(A: FMat, P: CMat, D: CMat): PDVerdict`**
    - D must be diagonal (off-diagonal boxes marked).
    - D's diagonal must be the eigenvalues with multiplicity.
    - Each column of P must be nonzero with A·col = D_jj·col (column marked).
    - P must be invertible.
    - Messages:
      - "D must be diagonal"
      - "The diagonal of D must be the eigenvalues of A, each as many times as it is a root of the characteristic polynomial"
      - "Column j of P must be an eigenvector for the j-th diagonal entry of D"
      - "The columns of P must be linearly independent, so P is invertible"
  - **`powerOf(A: FMat, k: number): FMat`**
  - **`components(A: FMat): { value: Fraction; C: FMat }[]`**
    - One per distinct eigenvalue, increasing.
    - `C = P E P⁻¹`, where E selects that eigenvalue's columns.
    - The C's sum to I, and Σ value·C = A.
  - **`randomProblem(kind: Kind, rng?: () => number): Problem`.** The bounds:
    - **2 × 2 real kinds:**
      - distinct integer λ in [−3, 4], with λ = 0 allowed at most once
      - A = P D P⁻¹ with P unimodular, `|A| ≤ 9`, not triangular
    - **`k`:** chosen from 3–6 (2–5 for `complex2`, 2–4 for `given3`) so that every `|Aᵏ entry| ≤ 500`
    - **`complex2`:** a in [−2, 2], b in [1, 2]; A similar to [a −b; b a] with `|A| ≤ 9`
    - **3 × 3:**
      - either 3 distinct λ in [−2, 3], or λ, λ, μ with D = diag(λ, λ, μ)
      - diagonalizable by construction; `|A| ≤ 7`; at least 4 nonzero off-diagonal entries
      - the repeated case about 40% of the time
  - **`problemError(p: Problem): string | null`.** The size per kind is 2 for `*2` and 3 for `*3`. The reasons:
    - "This matrix isn't diagonalizable: it has fewer than n independent eigenvectors. Practice deciding that on the Eigenvalues and Eigenvectors page."
    - eigenvalues that can't be typed (irrational, or complex with irrational parts)
    - complex eigenvalues on a real kind, or real ones on `complex2`
    - `k` missing or not in 1–12 for kinds that use it
  - **`encodeProblem(p: Problem): string`**
    - for example, `"dk=full2&A=2,1;4,3&n=4"`
    - `URL_KEYS = ["dk", "A", "n"] as const`
  - **`decodeProblem(query: string): Problem | null`**
    - returns null for an unknown kind, a bad matrix, or a `problemError`

- [ ] **Step 1: Write the failing tests**

```ts
test("diagonalize: the page's P and D", () => {
  const d = diagonalize(fromInts([[2, 1], [4, 3]]));         // irrational eigenvalues
  assert.equal(d, null);
  const e = diagonalize(fromInts([[4, -2], [1, 1]]))!;        // λ = 2, 3
  assert.deepEqual(e.values.map(z => cNumbers(z)[0]), [2, 3]);
  assert.ok(cmatEq(cmatMul(toC(fromInts([[4, -2], [1, 1]])), e.P), cmatMul(e.P, e.D)));
  assert.equal(diagonalize(fromInts([[1, 1], [0, 1]])), null); // defective
});

test("checkPD accepts other column orders, scalings, and bases; rejects mismatches", () => {
  const A = fromInts([[4, -2], [1, 1]]);
  const { P, D } = diagonalize(A)!;
  const swap = (M: CMat) => M.map(r => [r[1], r[0]]);
  assert.ok(checkPD(A, swap(P), [[D[1][1], D[0][1]], [D[1][0], D[0][0]]]).ok);
  assert.ok(checkPD(A, P.map(r => [cmul(r[0], cx(-1, 0)), cmul(r[1], cx(F(1, 2), 0))]), D).ok);
  const bad = checkPD(A, swap(P), D);
  assert.equal(bad.ok, false);
  assert.match(bad.message!, /Column 1 of P must be an eigenvector/);
  // A repeated eigenvalue: another basis of the 2-dimensional eigenspace.
  const B = fromInts([[2, 0, 0], [0, 2, 0], [1, -1, 3]]);
  const b = diagonalize(B)!;
  const P2 = b.P.map(r => [cadd(r[0], r[1]), r[1], r[2]]);
  assert.ok(checkPD(B, P2, b.D).ok);
});

test("components: Aᵏ = Σ λᵏ C", () => {
  const A = fromInts([[4, -2], [1, 1]]);
  const parts = components(A);
  const sum = (k: number) => parts.reduce((S, { value, C }) => S.map((r, i) => r.map((x, j) => add(x, mul(fracPow(value, k), C[i][j])))), zeros(2));
  for (const k of [0, 1, 5]) assert.ok(matEq(sum(k), powerOf(A, k)));
});

test("random problems are diagonalizable and within bounds, for every kind", () => {
  const r = rng(11);
  for (const kind of KINDS) for (let t = 0; t < 40; t++) {
    const p = randomProblem(kind, r);
    assert.equal(problemError(p), null, `${kind}: ${encodeProblem(p)}`);
    assert.ok(p.A.flat().every(x => Math.abs(toNumber(x)) <= (p.A.length === 2 ? 9 : 7)));
    if (p.k !== undefined) assert.ok(powerOf(p.A, p.k).flat().every(x => Math.abs(toNumber(x)) <= 500));
    assert.deepEqual(decodeProblem(encodeProblem(p)), p);
  }
});

test("problemError explains why a designed matrix can't be practiced", () => {
  assert.match(problemError({ kind: "full2", A: fromInts([[1, 1], [0, 1]]), k: 3 })!, /isn't diagonalizable/);
  assert.match(problemError({ kind: "full2", A: fromInts([[0, -1], [1, 0]]), k: 3 })!, /complex/);
  assert.match(problemError({ kind: "complex2", A: fromInts([[2, 0], [0, 3]]), k: 3 })!, /real/);
  assert.notEqual(problemError({ kind: "full2", A: fromInts([[4, -2], [1, 1]]) }), null);   // k missing
  assert.equal(problemError({ kind: "exp2", A: fromInts([[4, -2], [1, 1]]) }), null);
});
```

  Here `rng` is the seeded generator copied from `determinants.test.ts`, and `fracPow`/`zeros` are small local helpers in the test.
- [ ] **Step 2: Run `npm test` and check that it fails** (the module doesn't exist).
- [ ] **Step 3: Implement `diag_math.ts`.**
  - The real path uses `rationalEigen` (bases) and `clearDenominators`.
  - The complex path is 2 × 2 only, using `eigen2`.
  - `checkPD` works over `C` for both paths.
  - Matching eigenvalue multiplicities in `checkPD`: count each distinct eigenvalue on D's diagonal against its algebraic multiplicity.
- [ ] **Step 4: Run `npm test`.** Expected: PASS.

### Task 4: `practice_page.ts` — stages, statements, and steps

**Files:**
- Create: `assets/ts/src/diagonalization/practice_page.ts`
- Test: `assets/ts/test/diagonalization.test.ts` (append)

**Interfaces:**
- Consumes:
  - Task 2: `Step`, `Group`, `refineStep`, `setupStepPractice`, `exact`, `parseAll`
  - Task 3: everything listed there
  - Task 1: `parseComplex`, `complexText`, `complexTex`
- Produces:
  - **`STAGES`**, in `KINDS` order, with these titles:
    1. "Eigenvalues given"
    2. "Diagonalize a 2 × 2 matrix"
    3. "A formula for Aᵏ"
    4. "The matrix exponential"
    5. "Complex eigenvalues"
    6. "3 × 3: eigenvalues given"
    7. "Diagonalize a 3 × 3 matrix"

    Each `note` says what the student does, in one sentence (spec "Levels").
  - `PIN_KEY = "diagonalization_pinned"`
  - `statementHtml(p: Problem): string`
    - The given kinds list the eigenvalues and eigenvector bases.
    - `diag3` shows the characteristic polynomial in factored form.
    - The `k` kinds name k.
  - `buildSteps(p: Problem): Step[]`
  - `setupPracticePage(hooks: { onLoad, onStatus }): StepPractice<Problem>`, configured as in `determinants/practice_page.ts`, with `prefix: "dg"`, `key: "diagonalization"`, and `urlKeys: URL_KEYS`.

**Steps by kind.** In the `Given` column, "2" means routine (the page works it at Full and Partial) and "1" means the default (the page works it at Full only). `final` marks an answer entered at None. `refine` marks steps that use the student's P and D.

| kind | steps (title — groups — given — final — refine) |
|------|-----------------------------------------------|
| `given2`, `given3` | 1 Write P and D — mat n×n "P =", mat n×n "D =" — 1 — final. 2 Find P⁻¹ — mat — 2 — refine from 1. 3 Check that AP = PD — mat "AP =", mat "PD =" — 2 — refine from 1. 4 Find Dᵏ — mat — 2 — refine from 1. 5 Find Aᵏ = P Dᵏ P⁻¹ — mat — 1 — final (answer = `powerOf`, independent of P; `worked` refines to show the product with the student's P). |
| `full2` | 1 Characteristic polynomial: λ² + □λ + □ (`given: 2`). 2 Eigenvalues: 2 scalar boxes, any order (final). 3 An eigenvector for each eigenvalue: one vec per eigenvalue, accepting nonzero multiples. 4–8: the `given2` steps 1–5, with prereqs shifted. |
| `power2` | `full2` steps 1–6, then 7 "Write Aᵏ as λ₁ᵏ C₁ + λ₂ᵏ C₂": the groups are mat `before: (λ₁)^k`, mat `before: + (λ₂)^k` (final). The λs are from `components`, increasing. No Dᵏ step. |
| `exp2` | Like `power2`, with "Write e^{At}" and `before: e^{λ₁ t}`. |
| `complex2` | Like `full2`, with every group taking complex entries (`accept: s => parseComplex(s) !== null`, `acceptHelp` naming `1-2i`, `3i`, `-i`, and `wide: true` on scalars). The final Aᵏ is real, but its boxes accept complex entries too, so that `3+0i` reads. |
| `diag3` | 1 Eigenvalues: 3 boxes with multiplicity (final). 2 Dimension of each eigenspace (`given: 2`). 3 A basis of each eigenspace: vecs, accepting any basis (final). 4 P and D (final). 5 P⁻¹ (refine). 6 AP and PD (refine). 7 e^{At} by distinct eigenvalue (final). |

  Hints follow spec "Answer checking", with two or three per step. These checks get specific messages:
  - P and D: `checkPD`'s message.
  - P⁻¹: if the student entered P itself, say "This is P; P⁻¹ undoes P".
  - Aᵏ: if the student entered A with each entry raised to the power k, say "Aᵏ isn't found entry by entry: use Aᵏ = P Dᵏ P⁻¹".

- [ ] **Step 1: Write the failing tests**

```ts
test("every kind: the steps' own answers pass their checks, finals exist, prereqs come earlier", () => {
  const r = rng(5);
  for (const kind of KINDS) for (let t = 0; t < 15; t++) {
    const steps = buildSteps(randomProblem(kind, r));
    assert.ok(steps.some(s => s.final), kind);
    steps.forEach((s, k) => {
      s.prereqs.forEach(q => assert.ok(q < k, `${kind} step ${k + 1}`));
      const resolved = refineStep(s, s.prereqs.map(q => steps[q].answer));
      assert.ok(resolved.check(resolved.answer).ok, `${kind} step ${k + 1}`);
    });
  }
});

test("later steps follow the student's own P", () => {
  const p: Problem = { kind: "given2", A: fromInts([[4, -2], [1, 1]]), k: 3 };
  const steps = buildSteps(p);
  const { P, D } = diagonalize(p.A)!;
  // The student swaps the columns and scales the first by −1.
  const mine = [[cmul(P[0][1], cx(-1, 0)), P[0][0]], [cmul(P[1][1], cx(-1, 0)), P[1][0]]];
  const entries = [...mine.flat(), D[1][1], D[0][1], D[1][0], D[0][0]].map(complexText);
  assert.ok(steps[0].check(entries).ok);
  const inv = refineStep(steps[1], [entries]);
  const expected = cinverse(mine)!.flat().map(complexText);
  assert.deepEqual(inv.answer, expected);
  assert.equal(steps[1].check(expected).ok, false);   // The unrefined step expects the page's P⁻¹
  assert.deepEqual(refineStep(steps[4], [entries]).answer, steps[4].answer); // Aᵏ doesn't depend on P
});

test("complex level: eigenvalues and P accept a ± bi entries", () => {
  const steps = buildSteps({ kind: "complex2", A: fromInts([[1, -1], [1, 1]]), k: 4 });  // λ = 1 ± i
  const eig = steps.find(s => /eigenvalues/i.test(s.title))!;
  assert.ok(eig.check(["1+i", "1-i"]).ok && eig.check(["1-i", "1 + i"]).ok);
  assert.deepEqual(steps[steps.length - 1].answer, ["-4", "0", "0", "-4"]);
});
```

- [ ] **Step 2: Run `npm test` and check that it fails.**
- [ ] **Step 3: Implement `practice_page.ts`.** Take `determinants/practice_page.ts` as the model for structure and helpers.
- [ ] **Step 4: Run `npm test`.** Expected: PASS.

### Task 5: The picture — 2D canvas and 3D scene

**Files:**
- Create: `assets/ts/src/diagonalization/visualizer.ts`

**Interfaces:**
- Consumes: Task 3 (`Problem`, `diagonalize`, `powerOf`, `components`); `common/scene3d.ts` (`Scene`, `Rotator`, `EasedBox`, `OKABE_ITO`, `SPAN_COLOR`, `redrawOnMathLabels`).
- Produces: `setupVisualizer(): { show(p: Problem | null): void; setFinished(finished: boolean): void }`.
  - It reads the `#dg-canvas`, `#dg-play`, `#dg-stage-caption`, `#dg-readout`, and `#dg-noplot` elements from Task 6.

**Behavior** (spec "The picture"):
- **2 × 2:** copy the canvas and drag handling from `eigen/visualizer.ts`.
  - **x:** `OKABE_ITO.blue`. **Ax:** `OKABE_ITO.orange`.
  - **Eigenvector lines:** bluish green and reddish purple, labeled λ. Shown only when finished.
  - **Play:** animates over 3 × 1.2 s, ending at A**x**:
    1. P⁻¹: the eigenvector grid morphs to the standard grid.
    2. D: stretches along the axes.
    3. P: morphs back.
  - **`#dg-stage-caption`** shows `P^{-1}\vect{x}`, `DP^{-1}\vect{x}`, and `A\vect{x}` with MathJax.
  - **Payoff:** dots for **x** … Aᵏ**x** joined by a thin path, or e^{At}**x** for t in [−T, T].
    - Choose T so the curve stays within 4× the view.
- **Complex level:**
  - no Play and no eigen lines; Play is hidden with a note
  - after finishing, it shows the spiral of iterates
- **3 × 3:** copy the scene and the 3D drag of **x** from `discrete_linear_system.ts`.
  - **Play:** the parallelepiped spanned by P's columns morphs to the unit cube, then to the D box, then back.
  - **Eigenspaces:** lines, plus a shaded plane (`SPAN_COLOR`) for a 2-dimensional eigenspace.
  - **Payoff:** Aᵏ points (`given3`) or the e^{At}**x** curve (`diag3`).
- **Until `setFinished(true)`:** only **x** and A**x** are drawn, and the readout gives no numbers.

- [ ] **Step 1: Implement `setupVisualizer`.**
  If the morph interpolation is factored out as pure `morph(P: number[][], D: number[], s: number): number[][]` (s in [0, 3]; returns the linear map at time s), add a test:

```ts
test("the factor animation starts at I and ends at A", () => {
  const A = [[4, -2], [1, 1]];
  // Columns (1, 1) for λ = 2 and (2, 1) for λ = 3.
  assertMatClose(morph([[1, 2], [1, 1]], [2, 3], 0), [[1, 0], [0, 1]]);
  assertMatClose(morph([[1, 2], [1, 1]], [2, 3], 3), A);
});
```

- [ ] **Step 2: Run `npm test`.** Expected: PASS.

### Task 6: The page, the entry script, and checking in a browser

**Files:**
- Create: `collections/_pages/diagonalization.html`, copying the structure of `determinants.html`:
  - `{% include practice-styles.html %}` and `{% include step-practice-styles.html %}`, with a `.dg` stylesheet copied from the `.dt` one (renamed)
  - the intro paragraph and the related-definitions line (terms `diagonalization|eigenvalue|eigenvector|eigenspace|matrix exponential`)
  - the notation note and Instructions `<details>`
  - Practice panel: `#dg-practice` and `#dg-custom-controls`, with the `#dg-kind` menu (seven kinds), `#dg-size-field` hidden (size follows kind), `#dg-design`, a `k` box `#dg-design-k`, `#dg-design-error`, and `#dg-example`
  - Problem panel
  - Plot panel: `#dg-canvas`, `#dg-play`, `#dg-stage-caption`, `#dg-readout`, `#dg-noplot`
  - the solution head and `#dg-steps`, `#dg-done…`, `#dg-progress`
  - `<template id="dg-help-support">` and `<template id="dg-help-kind">` as `<dl>`
  - `#dg-help-popup`
- Create: `assets/ts/src/diagonalization.ts`, copying `determinants.ts`:
  - Examples:
    - `[4 −2; 1 1]`
    - `[2 0; 0 3]`
    - `[0 1; −2 3]`
    - complex `[1 −1; 1 1]`
    - 3 × 3 distinct
    - 3 × 3 with a repeated eigenvalue
  - Design form → `problemError` → `practice.show`
  - Wiring: `onLoad` → `visualizer.show`, `onStatus` → `visualizer.setFinished`
  - `setupHelp("dg")`
  - `setupPanels("dg", …)`

- [ ] **Step 1: Write the page and the entry script.**
- [ ] **Step 2: Run `npm run build:ts && npm test`.** Expected: the build succeeds and all tests pass.
- [ ] **Step 3: Run `bundle exec jekyll build --unpublished --destination <scratchpad>/site`.** Expected: done, with no Liquid errors.
- [ ] **Step 4: Check in a browser** (headless Chrome over CDP, per the browser-testing memory).
  Take screenshots at 1200px and 400px width.
  - [ ] Each of the seven levels loads a problem.
  - [ ] Full support shows a worked example.
  - [ ] At None support, entering the page's answers finishes the problem and unlocks the picture.
  - [ ] Swapping P's columns in `given2` is accepted, and Show on P⁻¹ then fills in the swapped P's inverse.
  - [ ] The complex level accepts `1-i`.
  - [ ] The 3 × 3 scene turns by dragging.
  - [ ] Designing [1 1; 0 1] shows the "isn't diagonalizable" message.
- [ ] **Step 5: Stop only the test server you started (by its PID), and report the screenshots' paths to the user.**
