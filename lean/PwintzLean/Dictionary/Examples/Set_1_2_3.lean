import PwintzLean.Dictionary.Definitions.Bounded

/-!
# {1, 2, 3}

Lean statements for the dictionary's example `collections/_examples/set_1_2_3.md`.
-/

namespace Dictionary.Examples.Set_1_2_3

open Dictionary

theorem set_1_2_3_is_bounded :
    IsBoundedSetOfReals ({1, 2, 3} : Set ℝ) := by
  refine ⟨3, fun x hx => ?_⟩
  simp only [Set.mem_insert_iff, Set.mem_singleton_iff] at hx
  rcases hx with rfl | rfl | rfl <;> norm_num

end Dictionary.Examples.Set_1_2_3
