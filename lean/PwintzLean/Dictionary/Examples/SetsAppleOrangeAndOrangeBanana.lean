import Mathlib

/-!
# A = {apple, orange} and B = {orange, banana}

Lean statements for the dictionary's example
`collections/_examples/sets_apple_orange_and_orange_banana.md`.
-/

namespace Dictionary.Examples.SetsAppleOrangeAndOrangeBanana

/-- Three kinds of fruit. -/
inductive Fruit where
  | apple
  | orange
  | banana

open Fruit

theorem union_of_apple_orange_and_orange_banana :
    ({apple, orange} : Set Fruit) ∪ {orange, banana} =
      {apple, orange, banana} := by
  ext x
  cases x <;> simp

theorem intersection_of_apple_orange_and_orange_banana :
    ({apple, orange} : Set Fruit) ∩ {orange, banana} = {orange} := by
  ext x
  cases x <;> simp

end Dictionary.Examples.SetsAppleOrangeAndOrangeBanana
