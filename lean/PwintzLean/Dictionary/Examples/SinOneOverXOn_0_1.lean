import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ sin(1/x) on (0, 1]

Lean statements for the dictionary's example `collections/_examples/x_to_sin_1_x_on_0_1.md`.
-/

namespace Dictionary.Examples.SinOneOverXOn_0_1

open Dictionary

theorem sin_one_over_x_on_0_1_is_continuous :
    IsContinuousBetweenMetricSpaces
      (fun x : {t : ℝ // 0 < t ∧ t ≤ 1} ↦
        Real.sin (1 / (x : ℝ))) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  -- x ↦ 1/x is continuous where x ≠ 0, and sin is continuous.
  exact Real.continuous_sin.comp
    (continuous_const.div continuous_subtypeVal (fun x => x.property.1.ne'))

end Dictionary.Examples.SinOneOverXOn_0_1
