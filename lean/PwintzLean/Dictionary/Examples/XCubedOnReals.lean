import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ x³ from the real numbers to the real numbers

Lean statements for the dictionary's example
`collections/_examples/x_to_x_cubed_from_reals_to_reals.md`.
-/

namespace Dictionary.Examples.XCubedOnReals

open Dictionary

theorem cube_is_continuous :
    IsContinuousBetweenMetricSpaces (fun x : ℝ ↦ x ^ 3) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  exact continuous_pow 3

end Dictionary.Examples.XCubedOnReals
