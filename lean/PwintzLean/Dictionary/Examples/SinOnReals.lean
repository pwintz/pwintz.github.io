import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ sin x on the real numbers

Lean statements for the dictionary's example `collections/_examples/x_to_sin_x.md`.
-/

namespace Dictionary.Examples.SinOnReals

open Dictionary

theorem sin_is_continuous :
    IsContinuousRealFunction (fun x : ℝ ↦ Real.sin (x)) := by
  rw [isContinuousRealFunction_iff, isContinuousBetweenMetricSpaces_iff_continuous]
  exact Real.continuous_sin

end Dictionary.Examples.SinOnReals
