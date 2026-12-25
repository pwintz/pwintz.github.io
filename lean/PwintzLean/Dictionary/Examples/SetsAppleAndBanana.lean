import Mathlib

/-!
# A = {apple} and B = {banana}

Lean statements for the dictionary's example `collections/_examples/sets_apple_and_banana.md`.
-/

namespace Dictionary.Examples.SetsAppleAndBanana

/-- Three kinds of fruit. -/
inductive Fruit where
  | apple
  | orange
  | banana

open Fruit

theorem union_of_set_apple_and_set_banana :
    ({apple} : Set Fruit) ∪ {banana} = {apple, banana} := by
  ext x
  cases x <;> simp

end Dictionary.Examples.SetsAppleAndBanana
