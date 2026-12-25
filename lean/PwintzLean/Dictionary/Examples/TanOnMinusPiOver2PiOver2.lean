import PwintzLean.Dictionary.Definitions.Continuous

/-!
# x ↦ tan x on (−π/2, π/2)

Lean statements for the dictionary's example
`collections/_examples/x_to_tan_x_on_minus_pi_2_pi_2.md`.
-/

namespace Dictionary.Examples.TanOnMinusPiOver2PiOver2

open Dictionary Real

theorem tan_on_minus_pi_over_2_pi_over_2_is_continuous :
    IsContinuousBetweenMetricSpaces
      (fun x : {t : ℝ // -(π / 2) < t ∧ t < π / 2} ↦ tan (x)) := by
  rw [isContinuousBetweenMetricSpaces_iff_continuous]
  -- tan x = sin x / cos x, and cos x > 0 on (-π/2, π/2).
  simp only [tan_eq_sin_div_cos]
  exact (continuous_sin.comp continuous_subtypeVal).div
    (continuous_cos.comp continuous_subtypeVal)
    (fun x => (cos_pos_of_mem_Ioo x.property).ne')

end Dictionary.Examples.TanOnMinusPiOver2PiOver2
