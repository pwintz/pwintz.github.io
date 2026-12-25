import Mathlib

/-!
# Union of sets

Lean statements for the dictionary's definition of the union of sets
(`collections/_definitions/set_union.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The high school definition: the elements that are in `A`, in `B`, or in both. -/
def unionOfSets {α : Type} (A B : Set α) : Set α :=
  {x : α | x ∈ A ∨ x ∈ B}

/-- Mathlib's `A ∪ B` is the undergraduate definition. -/
theorem union_eq_set_of_x_in_A_or_x_in_B {α : Type}
    (A B : Set α) :
    A ∪ B = {x : α | x ∈ A ∨ x ∈ B} :=
  rfl

/-- The high school definition agrees with Mathlib's `A ∪ B`. -/
theorem unionOfSets_eq_union {α : Type} (A B : Set α) :
    unionOfSets A B = A ∪ B :=
  rfl

/-- The union of a family of sets `A (i)`, one for each `i` in `I`: the elements that are in `A
(i)` for
some `i`. -/
def unionOfFamily {α I : Type} (A : I → Set α) : Set α :=
  {x : α | ∃ i : I, x ∈ A (i)}

/-- Mathlib's union of a family, `⋃ i : I, A (i)`, agrees with `unionOfFamily`. -/
theorem unionOfFamily_eq_iUnion {α I : Type} (A : I → Set α) :
    unionOfFamily A = ⋃ i : I, A (i) := by
  ext x
  simp [unionOfFamily]

/-- The union of two sets is the union of the family with one set for `true` and one for `false`.
-/
theorem union_eq_unionOfFamily_of_two_sets {α : Type}
    (A B : Set α) :
    A ∪ B = unionOfFamily (fun i : Bool ↦ if i then A else B) := by
  ext x
  simp [unionOfFamily, Bool.exists_bool, or_comm]

end Dictionary
