import Mathlib

/-!
# 1 and {1, 2}

Lean statements for the dictionary's example `collections/_examples/1_and_set_1_2.md`.
-/

namespace Dictionary.Examples.Number_1_AndSet_1_2

theorem one_mem_set_1_2 : 1 ∈ ({1, 2} : Set ℕ) :=
  Set.mem_insert 1 {2}

end Dictionary.Examples.Number_1_AndSet_1_2
