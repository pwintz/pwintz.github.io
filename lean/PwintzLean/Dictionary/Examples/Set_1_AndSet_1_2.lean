import Mathlib

/-!
# {1} and {1, 2}

Lean statements for the dictionary's example `collections/_examples/set_1_and_set_1_2.md`.
-/

namespace Dictionary.Examples.Set_1_AndSet_1_2

theorem set_1_subset_set_1_2 : ({1} : Set ℕ) ⊆ {1, 2} := by
  intro x hx
  rw [Set.mem_singleton_iff] at hx
  rw [hx]
  exact Set.mem_insert 1 {2}

theorem set_1_ssubset_set_1_2 : ({1} : Set ℕ) ⊂ {1, 2} := by
  rw [Set.ssubset_iff_of_subset set_1_subset_set_1_2]
  exact ⟨2, by simp, by simp⟩

end Dictionary.Examples.Set_1_AndSet_1_2
