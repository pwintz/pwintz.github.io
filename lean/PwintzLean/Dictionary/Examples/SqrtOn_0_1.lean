import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ √x on [0, 1]

Lean statements for the dictionary's example `collections/_examples/x_to_sqrt_x_on_0_1.md`.
-/

namespace Dictionary.Examples.SqrtOn_0_1

open Dictionary

theorem sqrt_on_0_1_is_continuous :
    IsContinuousBetweenMetricSpaces
      (fun x : {t : ℝ // 0 ≤ t ∧ t ≤ 1} ↦ √(x : ℝ)) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  exact Real.continuous_sqrt.comp continuous_subtypeVal

end Dictionary.Examples.SqrtOn_0_1
