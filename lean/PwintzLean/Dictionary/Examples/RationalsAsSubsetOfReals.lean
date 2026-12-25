import PwintzLean.Dictionary.Definitions.OpenSet

/-!
# The rational numbers, as a subset of the real numbers

Lean statements for the dictionary's example
`collections/_examples/rationals_as_a_subset_of_reals.md`.
-/

namespace Dictionary.Examples.RationalsAsSubsetOfReals

open Dictionary

theorem rationals_are_not_open :
    ¬ IsOpenInMetricSpace {x : ℝ | ∃ q : ℚ, x = q} := by
  intro h
  -- Every interval around 0 contains an irrational number r.
  obtain ⟨ε, hε, h_ball⟩ := h 0 ⟨0, by simp⟩
  obtain ⟨r, h_irrational, h_left, h_right⟩ := exists_irrational_btwn (neg_lt_self hε)
  have h_in : r ∈ {y : ℝ | dist y 0 < ε} := by
    rw [Set.mem_ofPred_eq, Real.dist_eq, sub_zero, abs_lt]
    exact ⟨h_left, h_right⟩
  obtain ⟨q, hq⟩ := h_ball h_in
  exact h_irrational ⟨q, hq.symm⟩

end Dictionary.Examples.RationalsAsSubsetOfReals
