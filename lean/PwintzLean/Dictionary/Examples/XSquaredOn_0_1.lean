import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ x² on [0, 1]

Lean statements for the dictionary's example `collections/_examples/x_to_x_squared_on_0_1.md`.
-/

namespace Dictionary.Examples.XSquaredOn_0_1

open Dictionary

theorem square_on_0_1_is_continuous :
    IsContinuousBetweenMetricSpaces
      (fun x : {t : ℝ // 0 ≤ t ∧ t ≤ 1} ↦ (x : ℝ) ^ 2) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  exact continuous_subtypeVal.pow 2

end Dictionary.Examples.XSquaredOn_0_1
