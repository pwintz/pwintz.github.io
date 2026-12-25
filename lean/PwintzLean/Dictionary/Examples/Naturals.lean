import PwintzLean.Dictionary.Definitions.Bounded

/-!
# The natural numbers

Lean statements for the dictionary's example `collections/_examples/naturals.md`.
-/

namespace Dictionary.Examples.Naturals

open Dictionary

theorem naturals_are_not_bounded :
    ¬ IsBoundedSetOfReals {x : ℝ | ∃ n : ℕ, x = n} := by
  rintro ⟨M, hM⟩
  -- Some natural number n is greater than M.
  obtain ⟨n, hn⟩ := exists_nat_gt M
  have h_le := hM n ⟨n, rfl⟩
  rw [Nat.abs_cast] at h_le
  linarith

end Dictionary.Examples.Naturals
