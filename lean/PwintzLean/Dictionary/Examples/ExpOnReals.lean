import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ eˣ on the real numbers

Lean statements for the dictionary's example `collections/_examples/x_to_e_x_on_reals.md`.
-/

namespace Dictionary.Examples.ExpOnReals

open Dictionary

theorem exp_is_continuous :
    IsContinuousRealFunction (fun x : ℝ ↦ Real.exp (x)) := by
  rw [isContinuousRealFunction_iff, isContinuousBetweenMetricSpaces_iff_continuous]
  exact Real.continuous_exp

end Dictionary.Examples.ExpOnReals
