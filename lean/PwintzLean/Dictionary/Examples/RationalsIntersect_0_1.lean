import PwintzLean.Dictionary.Definitions.Bounded

/-!
# The rational numbers in [0, 1]

Lean statements for the dictionary's example `collections/_examples/rationals_intersect_0_1.md`.
-/

namespace Dictionary.Examples.RationalsIntersect_0_1

open Dictionary

theorem rationals_in_0_1_are_bounded :
    IsBoundedSetOfReals
      {x : ℝ | (∃ q : ℚ, x = q) ∧ 0 ≤ x ∧ x ≤ 1} := by
  refine ⟨1, fun x hx => ?_⟩
  rw [abs_of_nonneg hx.2.1]
  exact hx.2.2

end Dictionary.Examples.RationalsIntersect_0_1
