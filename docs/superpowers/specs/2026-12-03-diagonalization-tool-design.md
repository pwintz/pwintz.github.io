# Diagonalization practice tool — design

Date: 2026-12-03.
Status: decisions made 2026-12-03 (complex level: option A; 3D picture for 3 × 3; any valid P accepted).

## Intent

A new study tool at `/tools/diagonalization/` for linear algebra students.
It picks up where the Eigenvalues and Eigenvectors tool stops.
That tool ends some problems at "Is A diagonalizable?".
This one has students build A = PDP⁻¹, check it, find P⁻¹, and then use the diagonalization.
Every problem ends with a payoff step: computing Aᵏ or e^{At}, depending on the level.

It matches the other step-practice tools (Determinants, Projections and Least Squares, Complex Numbers):

- random problems worked in checked steps
- Guided Learning levels with "Design your own problems"
- Full / Partial / None support
- a picture of the same problem, with its answers hidden until the steps are finished

## Goals

- Practice the whole diagonalization workflow:
  1. eigenvalues
  2. eigenvectors
  3. P and D
  4. P⁻¹
  5. the check AP = PD
  6. Aᵏ or e^{At}
- Show students why A = PDP⁻¹ is useful: powers and exponentials of A become powers and exponentials of numbers.
- Show what the factorization does geometrically: P⁻¹ switches to eigenvector coordinates, D stretches along the axes, and P switches back.
- Include complex eigenvalues as a level (decided: complex P and D, not the real rotation–scaling form).

## Non-goals

- Defective (non-diagonalizable) matrices as their own level.
  The Eigenvalues tool already practices "Is A diagonalizable?".
  Designed problems that aren't diagonalizable are rejected with an explanation.
- The real rotation–scaling form A = PCP⁻¹ with C = [a −b; b a].
- e^{At} for complex eigenvalues, because its entries need cos and sin.
- Orthogonal diagonalization A = QΛQᵀ of symmetric matrices.
- Jordan form.

## Anti-goals

- Making the Eigenvalues tool's problems again, with a different title.
  The steps after the eigenvectors (P, D, P⁻¹, AP = PD, Aᵏ, e^{At}) are the point.
- Answers that need typing formulas.
  Every box takes a number: an integer, a fraction, or (on the complex level) a + bi.
- A picture that gives away the eigenvalues or eigenvectors before the student finds them.

## Constraints

- Build on `common/step_practice.ts`, as the Determinants tool does.
  Structure:
  - `assets/ts/src/diagonalization.ts` — page entry: design form and examples.
  - `assets/ts/src/diagonalization/diag_math.ts` — problems, URL encoding, math.
  - `assets/ts/src/diagonalization/practice_page.ts` — steps and stages.
  - `assets/ts/src/diagonalization/visualizer.ts` — the picture.
- Page: `collections/_pages/diagonalization.html`.
  - Set `published: false`.
  - Set `tool_categories: [Linear Algebra, Math]` and `full_width: true`.
  - Element-id prefix `dg-`, saved-data key `diagonalization`.
- Reuse `eigen/eigen_math.ts` (`rationalEigen`, `charPoly`, `inverse`, `randomUnimodular`, `similar`-style generation) and `complex/complex_math.ts` (exact a + bi arithmetic).
  Export what's needed instead of copying it.
- Exact fractions everywhere; answers are checked exactly.
- Settings, help, and panels:
  - Pinnable panels from `common/panels.ts`.
  - A "?" help button on each setting.
  - Okabe–Ito colors and MathJax labels.
  - Site notation macros (`\vect`, `\trans`, …) in the TeX.
- Unit tests in `assets/ts/test/diagonalization.test.ts` (`npm test`).
- Add a section to `linear_algebra_practice.html` only when the page is published, so the listing never links to an unpublished page.

## Approaches considered (complex eigenvalues)

- **A. Complex diagonalization (chosen).**
  Students find λ = a ± bi and complex eigenvectors, write A = PDP⁻¹ with complex P and D, and end with Aᵏ for one specific k.
  Aᵏ is real because A is real, so the answer is a real matrix.
  It stays on topic and reuses the Complex Numbers tool's exact arithmetic.
  The cost: no e^{At} on this level.
- **B. Real rotation–scaling form** A = PCP⁻¹.
  This form gives a nice picture and allows e^{At} with cos and sin.
  It was rejected because C isn't diagonal, and the form is only standard in some textbooks.
- **C. Both.**
  This option was rejected as an extra level to build, for little gain now.

## Levels (Guided Learning stages)

| # | id | Title | Matrix | Final step |
|---|----|-------|--------|------------|
| 1 | `given2` | Eigenvalues given | 2 × 2, distinct integer λ, given with eigenvectors | Aᵏ for a specific k |
| 2 | `full2` | Diagonalize a 2 × 2 matrix | 2 × 2, distinct integer λ | Aᵏ for a specific k |
| 3 | `power2` | A formula for Aᵏ | 2 × 2 | Aᵏ = λ₁ᵏ C₁ + λ₂ᵏ C₂ (enter C₁, C₂) |
| 4 | `exp2` | The matrix exponential | 2 × 2 | e^{At} = e^{λ₁t} C₁ + e^{λ₂t} C₂ |
| 5 | `complex2` | Complex eigenvalues | 2 × 2, λ = a ± bi, a and b integers | Aᵏ for a specific k (a real matrix) |
| 6 | `given3` | 3 × 3: eigenvalues given | 3 × 3, given with eigenvectors (a basis of each eigenspace); sometimes a repeated eigenvalue with a 2-dimensional eigenspace | Aᵏ for a specific k |
| 7 | `diag3` | Diagonalize a 3 × 3 matrix | 3 × 3, characteristic polynomial given; sometimes a repeated eigenvalue with a 2-dimensional eigenspace | e^{At} by distinct eigenvalue |

Levels 1 and 6 give the eigenvalues and eigenvectors, so their main steps are forming P and D, finding P⁻¹, and the payoff.
Levels 2 and 7 mirror them, with the student finding the eigenvalues and eigenvectors first.
Level 7 gives the characteristic polynomial, already factored or easy to factor, because factoring a cubic isn't the point here.

For the "specific k" levels, k is 3 to 6.
The problem generator keeps the entries of Aᵏ small: |entries| ≤ about 500.

### Formulas without typing formulas

For a formula, the student enters the matrices that multiply each power or exponential:

- Aᵏ = λ₁ᵏ C₁ + λ₂ᵏ C₂
- e^{At} = e^{λ₁t} C₁ + e^{λ₂t} C₂, where C_j = P E_jj P⁻¹

The page shows the scalar factors, such as "e^{At} = e^{3t} [□ □; □ □] + e^{−t} [□ □; □ □]".
The student fills in two (or, for 3 × 3, one per distinct eigenvalue) matrices of numbers.
This uses the existing `mat` groups.

## Steps (level 2, as the template)

| Step | Asks for | Worked by the page at |
|------|----------|-----------------------|
| 1 | Characteristic polynomial | Full, Partial |
| 2 | Eigenvalues | Full |
| 3 | An eigenvector for each eigenvalue | Full |
| 4 | P and D | Full |
| 5 | P⁻¹ | Full, Partial |
| 6 | Check: AP and PD, then "Is AP = PD?" (Yes/No) | Full, Partial |
| 7 | Dᵏ (or e^{Dt}) | Full, Partial |
| 8 | Aᵏ = P Dᵏ P⁻¹ (or the formula / e^{At}) — the final answer | Full |

With no support, the student enters only the answers (`final`): eigenvalues, P and D, and the final step.
The rest is shown worked once the answers are finished.

The other levels drop or give steps as their title says:

- Level 1 gives the eigenvalues and eigenvectors.
- Level 6 gives the eigenvalues and eigenvectors, as level 1 does.
- Level 7 gives the characteristic polynomial and asks for a basis of each eigenspace.

## The picture

For a 2 × 2 problem, the picture is the plane, showing the problem's A, built like the Eigenvalues tool's canvas.
For a 3 × 3 problem, it is a 3D scene (see "The 3D picture" below).

**Before the steps are finished**, it shows:

- a draggable vector **x** (blue)
- A**x** (orange)
- the grid image (optional)

It doesn't show eigenvalue labels, eigenvector lines, or values.

**Once the steps are finished**, these unlock:

- **Factor animation.**
  A "Play" button steps **x** through P⁻¹**x** → DP⁻¹**x** → PDP⁻¹**x** = A**x**.
  The eigenvector grid (lines parallel to the columns of P) morphs to the standard grid, stretches along the axes, and morphs back.
  A small caption names the current stage.
- **The payoff.**
  - On the Aᵏ levels, the iterates **x**, A**x**, …, Aᵏ**x** are drawn as dots joined by a thin path.
  - On the e^{At} levels, the curve e^{At}**x** for t in [−T, T] is drawn.
  - Dragging **x** updates either one.
- **Eigenvector lines**, labeled with their eigenvalues.

On the complex level, the factor animation and eigenvector lines aren't available, because there are no real eigenvector directions.
The picture still shows **x** and A**x**, and after finishing, the iterates spiraling.
A note explains why there is no factor animation.

### The 3D picture (levels 6 and 7, and designed 3 × 3 problems)

Built on `common/scene3d.ts` (`Scene`, `Rotator`, `EasedBox`), as the Determinants and Discrete-Time Linear Systems pages are.
Dragging empty space turns the view; dragging the tip of **x** moves it, in the way the Discrete-Time Linear Systems page handles a 3D vector.

**Before the steps are finished**, it shows **x** (blue) and A**x** (orange), with axes, and no values.

**Once the steps are finished**, these unlock:

- **Factor animation.**
  A full skewed grid would be too cluttered in 3D.
  Instead, the parallelepiped spanned by the columns of P straightens into the unit cube (P⁻¹), stretches into a box with sides given by D (D), and turns back (P).
  **x** moves along with it, as in 2D.
- **Eigenspaces.**
  Each eigenspace is drawn as a line through the origin, or, for a repeated eigenvalue with a 2-dimensional eigenspace, as a shaded plane, labeled with its eigenvalue.
  The plane shows that every vector in it is stretched by the same amount.
- **The payoff.**
  On level 6, the iterates **x**, A**x**, …, Aᵏ**x**, as dots joined by a thin path.
  On level 7, the curve e^{At}**x** for t in [−T, T].
  Dragging **x** updates either one.

## Design your own problems

- A "Problem" menu with the seven kinds, an editable A (2 × 2 or 3 × 3 per kind), and a "k" box for the Aᵏ kinds.
- An Examples menu.
- `problemError` rejects, with a reason:
  - matrices that aren't diagonalizable
  - matrices with eigenvalues that can't be typed (irrational, or complex with irrational parts)
  - complex eigenvalues on a real-eigenvalue kind, and the reverse
- The problem is saved in the URL, as on the other tools.

## Answer checking

- **Eigenvalues:** any order.
- **Eigenvectors:** any nonzero multiple.
- **P and D:** any valid pair is accepted.
  - D is diagonal with the eigenvalues, each the right number of times.
  - Each column of P is a nonzero eigenvector for the matching diagonal entry of D.
  - P is invertible.
- **P⁻¹, AP, PD, and Dᵏ (or e^{Dt}):** checked against the student's own P and D from step 4 (decided).
  The student's free choice of column order and eigenvector scaling carries through the rest of the problem.
  This needs a small extension to `step_practice.ts`: a step's `check`, `answer`, `hints`, and `worked` can depend on the accepted entries of earlier steps.
  The mechanism is the builder's call.
  One option is an optional `refine(earlier: string[][]) => Partial<Step>`, applied when the step's prerequisites become right.
  When P and D are shown rather than found, the page's own P and D are used.
  The final answers (Aᵏ, C₁, C₂, …) don't depend on the choice of P.
- **Eigenvectors and P:** for levels 6 and 7 with a repeated eigenvalue, P's two columns for that eigenvalue can be any basis of its eigenspace.
- **Complex entries:** typed in one box as `a+bi`, such as `1-2i`, `3i`, or `-i`, with fractions allowed.
  This needs a complex-entry parser and an `accept` option on `vec` and `mat` groups (today only `scalar` groups have `accept`).
- **Hints:**
  - Two or three per step, from what to do to how.
  - Common mistakes get a message, as in the Eigenvalues tool:
    - P's columns in a different order than D's entries
    - P⁻¹ swapped with P
    - computing Aᵏ entrywise

## Left to the builder

- Exact wording of titles, hints, and worked solutions.
  Follow the site's writing rules: one sentence per line in source, no "any"/"respectively", and so on.
- Problem-generator details, within the bounds above.
- Animation timing and the curve range T.
- The Examples list.

## Decisions

- Complex eigenvalues: complex P and D, ending with Aᵏ (option A).
- 3 × 3 problems get a 3D picture.
- Any valid P (and matching D) is accepted, and the later steps use it.
- The 3 × 3 problems are split into two levels: eigenvalues and eigenvectors given (6), then the whole process (7).
