import Mathlib

/-!
# A = {1, 2, 3} and B = {2, 3, 4}

Lean statements for the dictionary's example `collections/_examples/sets_123_and_234.md`.
-/

namespace Dictionary.Examples.Sets_123_And_234

theorem union_of_set_123_and_set_234 :
    ({1, 2, 3} : Set ℕ) ∪ {2, 3, 4} = {1, 2, 3, 4} := by
  ext x
  simp only [Set.mem_union, Set.mem_insert_iff, Set.mem_singleton_iff]
  omega

theorem intersection_of_set_123_and_set_234 :
    ({1, 2, 3} : Set ℕ) ∩ {2, 3, 4} = {2, 3} := by
  ext x
  simp only [Set.mem_inter_iff, Set.mem_insert_iff, Set.mem_singleton_iff]
  omega

end Dictionary.Examples.Sets_123_And_234
