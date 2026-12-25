import Mathlib

/-!
# Intersection of sets

Lean statements for the dictionary's definition of the intersection of sets
(`collections/_definitions/set_intersection.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The high school definition: the elements that are in both `A` and `B`. -/
def intersectionOfSets {α : Type} (A B : Set α) : Set α :=
  {x : α | x ∈ A ∧ x ∈ B}

/-- Mathlib's `A ∩ B` is the undergraduate definition. -/
theorem inter_eq_set_of_x_in_A_and_x_in_B {α : Type}
    (A B : Set α) :
    A ∩ B = {x : α | x ∈ A ∧ x ∈ B} :=
  rfl

/-- The high school definition agrees with Mathlib's `A ∩ B`. -/
theorem intersectionOfSets_eq_inter {α : Type} (A B : Set α) :
    intersectionOfSets A B = A ∩ B :=
  rfl

end Dictionary
