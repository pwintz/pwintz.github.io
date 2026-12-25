import Mathlib

/-!
# A = {1, 2} and B = {3, 4}

Lean statements for the dictionary's example `collections/_examples/sets_12_and_34.md`.
-/

namespace Dictionary.Examples.Sets_12_And_34

theorem union_of_set_12_and_set_34 :
    ({1, 2} : Set ℕ) ∪ {3, 4} = {1, 2, 3, 4} := by
  ext x
  simp only [Set.mem_union, Set.mem_insert_iff, Set.mem_singleton_iff]
  omega

theorem intersection_of_set_12_and_set_34_is_empty :
    ({1, 2} : Set ℕ) ∩ {3, 4} = ∅ := by
  ext x
  simp only [Set.mem_inter_iff, Set.mem_insert_iff, Set.mem_singleton_iff,
    Set.mem_empty_iff_false, iff_false]
  omega

end Dictionary.Examples.Sets_12_And_34
