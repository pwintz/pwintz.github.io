import PwintzLean.Dictionary.Definitions.LimitOfFunction

/-!
# The step function

Lean statements for the dictionary's example `collections/_examples/step_function.md`.
-/

namespace Dictionary.Examples.StepFunction

open Dictionary

-- Comparing real numbers is not computable, so the definitions below are marked noncomputable.
noncomputable section

/-- The step function: 0 for x < 0 and 1 for x ≥ 0. -/
def stepFunction (x : ℝ) : ℝ :=
  if x < 0 then 0 else 1

theorem step_function_has_no_limit_at_0 :
    ¬ ∃ L : ℝ, HasLimitAt stepFunction L 0 := by
  rintro ⟨L, h⟩
  -- Points on the left of 0 have the value 0, and points on the right have the value 1,
  -- so L would be within 1/2 of both 0 and 1.
  obtain ⟨δ, hδ, h_close⟩ := h (1 / 2) (by norm_num)
  have h_left := h_close (-(δ / 2)) ⟨by rw [sub_zero, abs_neg, abs_of_pos (by linarith)]; linarith,
    by rw [sub_zero, abs_neg, abs_of_pos (by linarith)]; linarith⟩
  have h_right := h_close (δ / 2) ⟨by rw [sub_zero, abs_of_pos (by linarith)]; linarith,
    by rw [sub_zero, abs_of_pos (by linarith)]; linarith⟩
  have h_neg : -(δ / 2) < 0 := by linarith
  have h_pos : ¬ (δ / 2 < 0) := by linarith
  simp only [stepFunction, h_neg, ite_true, h_pos, ite_false] at h_left h_right
  rw [abs_lt] at h_left h_right
  linarith [h_left.1, h_left.2, h_right.1, h_right.2]

theorem step_function_is_not_continuous :
    ¬ Continuous stepFunction := by
  intro h
  rw [Metric.continuous_iff] at h
  -- Near 0, the function takes the value 0 on the left of 0, but its value at 0 is 1.
  obtain ⟨δ, hδ, h_close⟩ := h 0 (1 / 2) (by norm_num)
  have h_left : dist (-(δ / 2)) 0 < δ := by
    rw [Real.dist_eq, abs_of_neg (by linarith)]
    linarith
  have h_values := h_close (-(δ / 2)) h_left
  have h_neg : -(δ / 2) < 0 := by linarith
  simp only [stepFunction, h_neg, ite_true, lt_irrefl, ite_false] at h_values
  norm_num [Real.dist_eq] at h_values

end

end Dictionary.Examples.StepFunction
