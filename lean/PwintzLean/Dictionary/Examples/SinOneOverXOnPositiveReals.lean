import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ sin(1/x) on (0, ∞)

Lean statements for the dictionary's example `collections/_examples/x_to_sin_1_x_on_0_infinity.md`.
-/

namespace Dictionary.Examples.SinOneOverXOnPositiveReals

open Dictionary

theorem sin_one_over_x_on_positive_reals_is_continuous :
    IsContinuousBetweenMetricSpaces
      (fun x : {t : ℝ // 0 < t} ↦ Real.sin (1 / (x : ℝ))) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  -- x ↦ 1/x is continuous where x ≠ 0, and sin is continuous.
  exact Real.continuous_sin.comp
    (continuous_const.div continuous_subtypeVal (fun x => x.property.ne'))

end Dictionary.Examples.SinOneOverXOnPositiveReals
