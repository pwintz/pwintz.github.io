# Lean for the Dictionary of Fine Distinctions

This folder is a Lean 4 project, with Mathlib, that states the dictionary's definitions and proves the verdicts and values of its examples.
Pages show the statements in a Lean section (see "Lean" in `collections/README.md`); the proofs stay here.
Jekyll does not read this folder (it is in `exclude` in `_config.yml`).

## Building

Install Lean with [elan](https://github.com/leanprover/elan), which reads the version from `lean-toolchain`.
Then, in this folder:

```bash
lake exe cache get   # Download Mathlib's compiled files (once, and after changing the Mathlib version).
lake build --wfail   # Check every file. Warnings count as errors.
```

From the repository's root, `npm run build:lean` runs the second command.
In VS Code, install the "Lean 4" extension and open a `.lean` file to see the goals and errors as you type.

## Layout

- `PwintzLean/Dictionary/Definitions/<Term>.lean`: a definition's levels, e.g., `Subset.lean` for `collections/_definitions/subset.md`, in `namespace Dictionary`.
- `PwintzLean/Dictionary/Examples/<Example>.lean`: an example's verdicts and values, e.g., `StepFunction.lean` for `collections/_examples/step_function.md`, in `namespace Dictionary.Examples.<Example>`.
- `PwintzLean.lean` imports every file, so that `lake build` checks all of them.
  Add a new file there; the site's build warns about a file that a page uses but `PwintzLean.lean` does not import.

Start each file with a docstring (`/-! ... -/`) that names the dictionary file it is for.

## How pages show the code

`_plugins/dictionary_lean.rb` copies each statement that a page names out of the file: a `def` in full, and a `theorem` up to the `:=` that starts its proof.
For that, write each declaration at the top level of the file (not indented), indent its continuation lines, and put a blank line after it.
Keep each line of a statement to at most 66 characters, so that it fits the page's column without scrolling; proofs may use Mathlib's 100.
A docstring (`/-- ... -/`) above a declaration is not shown.

## Writing statements that read like the math

A reader checks that a statement says what the text says, so the statements must be easy to read.
Proofs may be as terse as needed.

- Write statements as the math is written, without shorthand that hides the meaning, such as `Set.Icc a b`, `.Nonempty`, `Monotone`, `p.1`, or `(· ≤ ·)`.
  Write `A ∧ B → C`, not `A → B → C`.
- Make the type of every bound variable clear where it is introduced: `∃ δ : ℝ, δ > 0 ∧ …`.
  `∀ x ∈ A, …` is fine, since the type of `x` is clear from `A`.
- Give each declaration its arguments, with `Type` (not `Type*`), instead of using `variable`.
- Parenthesize the argument of a function of one variable: `f (x)`, `Real.sin (x)`.
- Give numbers their types when Lean cannot infer the intended one: in `fun x : ℝ ↦ if x < 0 then 0 else 1`, Lean reads `0` and `1` as natural numbers, so write `(0 : ℝ)`, or define the function with its type (`def stepFunction (x : ℝ) : ℝ := …`).
- Split a definition with several cases into named parts.
- Name a declaration so that its name reads as a sentence, with the arguments in the order the name mentions them (`IsSubsetOf A B`), and avoid names that mean something else in the literature or in Mathlib.
- When a page's definition is also in Mathlib, use Mathlib's, and prove that each simpler level agrees with it (`isSubsetOf_iff_subset`).
- No `sorry`: the site's build warns about it.
