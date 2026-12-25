import Mathlib

/-!
# {1, 2} and {1, 2}

Lean statements for the dictionary's example `collections/_examples/set_1_2_and_set_1_2.md`.
-/

namespace Dictionary.Examples.Set_1_2_AndSet_1_2

theorem set_1_2_subset_set_1_2 : ({1, 2} : Set ℕ) ⊆ {1, 2} :=
  Set.Subset.refl _

theorem set_1_2_not_ssubset_set_1_2 :
    ¬ (({1, 2} : Set ℕ) ⊂ {1, 2}) :=
  ssubset_irrefl _

end Dictionary.Examples.Set_1_2_AndSet_1_2
