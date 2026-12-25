import PwintzLean.Dictionary.Definitions.Bounded

/-!
# The sequence 1, 1/2, 1/3, …

Lean statements for the dictionary's example `collections/_examples/sequence_one_over_n.md`.
-/

namespace Dictionary.Examples.SequenceOneOverN

open Dictionary

theorem terms_of_one_over_n_are_bounded :
    IsBoundedSetOfNumbers {x : ℝ | ∃ n : ℕ, n ≥ 1 ∧ x = 1 / n} := by
  refine ⟨2, fun x hx => ?_⟩
  obtain ⟨n, hn, rfl⟩ := hx
  have h_n : (1 : ℝ) ≤ n := by exact_mod_cast hn
  rw [abs_of_pos (by positivity)]
  calc 1 / (n : ℝ) ≤ 1 := by rw [div_le_one (by linarith)]; exact h_n
    _ < 2 := by norm_num

end Dictionary.Examples.SequenceOneOverN
