import PwintzLean.Dictionary.Definitions.Continuous

/-!
# The step function: 0 for x ≤ 0 and 1 for x > 0

Lean statements for the dictionary's example `collections/_examples/step_function_0_for_x_leq_0.md`.
-/

namespace Dictionary.Examples.StepFunctionZeroAtZero

open Dictionary

-- Comparing real numbers is not computable, so the definition is marked noncomputable.
/-- The step function g: 0 for x ≤ 0, and 1 for x > 0. -/
noncomputable def stepFunctionZeroAtZero (x : ℝ) : ℝ :=
  if x ≤ 0 then 0 else 1

theorem stepFunctionZeroAtZero_is_not_continuous :
    ¬ IsContinuousBetweenMetricSpaces stepFunctionZeroAtZero := by
  intro h
  -- Near 0, g takes the value 1 on the right of 0, but g (0) = 0.
  obtain ⟨δ, hδ, h_close⟩ := h 0 (1 / 2) (by norm_num)
  have h_near : dist 0 (δ / 2) < δ := by
    rw [Real.dist_eq, zero_sub, abs_neg, abs_of_pos (by linarith)]
    linarith
  have h_values := h_close (δ / 2) h_near
  have h_pos : ¬ (δ / 2 ≤ 0) := by linarith
  simp only [stepFunctionZeroAtZero, le_refl, ite_true, h_pos, ite_false] at h_values
  norm_num [Real.dist_eq] at h_values

end Dictionary.Examples.StepFunctionZeroAtZero
