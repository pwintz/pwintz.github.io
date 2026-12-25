import PwintzLean.Dictionary.Definitions.Bounded

/-!
# The sequence 1, 2, 3, …

Lean statements for the dictionary's example `collections/_examples/the_sequence_1_2_3_etc.md`.
-/

namespace Dictionary.Examples.Sequence_1_2_3_Etc

open Dictionary

theorem terms_of_1_2_3_etc_are_not_bounded :
    ¬ IsBoundedSetOfNumbers {x : ℝ | ∃ n : ℕ, n ≥ 1 ∧ x = n} := by
  rintro ⟨M, hM⟩
  -- Some natural number n ≥ 1 is greater than M.
  obtain ⟨n, hn⟩ := exists_nat_gt M
  have h_lt := hM (n + 1 : ℕ) ⟨n + 1, by omega, rfl⟩
  rw [Nat.abs_cast] at h_lt
  push_cast at h_lt
  linarith

end Dictionary.Examples.Sequence_1_2_3_Etc
