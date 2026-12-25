import PwintzLean.Dictionary.Definitions.LimitOfFunction

/-!
# f(x) = sin(x) / x, at x = 0

Lean statements for the dictionary's example `collections/_examples/sin_x_over_x.md`.
-/

namespace Dictionary.Examples.SinXOverX

open Dictionary

-- Division of real numbers is not computable, so the definitions below are marked noncomputable.
noncomputable section

/-- The function sin(x) / x. In Lean, division by 0 gives 0, so its value at 0 is 0. -/
def sinXOverX (x : ℝ) : ℝ :=
  Real.sin (x) / x

theorem limit_of_sin_x_over_x_at_0 : HasLimitAt sinXOverX 1 0 := by
  rw [hasLimitAt_iff_tendsto]
  exact Real.tendsto_sin_div_nhdsNE_zero

theorem sin_x_over_x_is_not_continuous : ¬ Continuous sinXOverX := by
  intro h
  -- In Lean, sin(0) / 0 = 0 / 0 = 0, so the value at 0 is 0, but the limit at 0 is 1.
  have h_value : Filter.Tendsto sinXOverX (nhdsWithin 0 {0}ᶜ) (nhds (sinXOverX 0)) :=
    (h.tendsto 0).mono_left nhdsWithin_le_nhds
  have h_equal := tendsto_nhds_unique h_value Real.tendsto_sin_div_nhdsNE_zero
  norm_num [sinXOverX] at h_equal

theorem sin_x_over_x_is_continuous_where_x_ne_0 :
    ContinuousOn sinXOverX {x : ℝ | x ≠ 0} :=
  Real.continuous_sin.continuousOn.div continuous_id.continuousOn (fun _ hx => hx)

end

end Dictionary.Examples.SinXOverX
