import PwintzLean.Dictionary.Definitions.Bounded
import PwintzLean.Dictionary.Definitions.OpenSet

/-!
# The closed interval [0, 1]

Lean statements for the dictionary's example `collections/_examples/closed_unit_interval.md`.
-/

namespace Dictionary.Examples.ClosedUnitInterval

open Dictionary

theorem closed_unit_interval_is_bounded :
    IsBoundedSetOfReals {x : ℝ | 0 ≤ x ∧ x ≤ 1} := by
  refine ⟨1, fun x hx => ?_⟩
  rw [abs_of_nonneg hx.1]
  exact hx.2

theorem closed_unit_interval_is_not_open :
    ¬ IsOpenInMetricSpace {x : ℝ | 0 ≤ x ∧ x ≤ 1} := by
  intro h
  -- Every interval around 0 contains the negative number -ε/2.
  obtain ⟨ε, hε, h_ball⟩ := h 0 ⟨le_refl 0, zero_le_one⟩
  have h_in : -(ε / 2) ∈ {y : ℝ | dist y 0 < ε} := by
    rw [Set.mem_ofPred_eq, Real.dist_eq, sub_zero, abs_neg, abs_of_pos (by linarith)]
    linarith
  have h_nonneg := (h_ball h_in).1
  linarith

end Dictionary.Examples.ClosedUnitInterval
