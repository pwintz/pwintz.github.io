import Mathlib

/-!
# The empty set and {1, 2}

Lean statements for the dictionary's example `collections/_examples/empty_set_and_set_1_2.md`.
-/

namespace Dictionary.Examples.EmptySetAndSet_1_2

theorem emptySet_subset_set_1_2 : (∅ : Set ℕ) ⊆ {1, 2} :=
  Set.empty_subset _

theorem emptySet_ssubset_set_1_2 : (∅ : Set ℕ) ⊂ {1, 2} :=
  Set.empty_ssubset.mpr (Set.insert_nonempty 1 {2})

end Dictionary.Examples.EmptySetAndSet_1_2
