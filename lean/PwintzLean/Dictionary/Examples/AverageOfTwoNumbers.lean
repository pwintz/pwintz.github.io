import PwintzLean.Dictionary.Definitions.Commutative

/-!
# The average of two real numbers

Lean statements for the dictionary's example `collections/_examples/average_of_two_numbers.md`.
-/

namespace Dictionary.Examples.AverageOfTwoNumbers

open Dictionary

/-- The average `a ∗ b = (a + b)/2` of two real numbers. -/
noncomputable def average (a b : ℝ) : ℝ :=
  (a + b) / 2

theorem average_is_commutative :
    IsCommutativeOperationOnReals average := by
  intro a b
  simp only [average, add_comm]

end Dictionary.Examples.AverageOfTwoNumbers
