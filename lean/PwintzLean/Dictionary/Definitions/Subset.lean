import Mathlib

/-!
# Subset

Lean statements for the dictionary's definition of a subset (`collections/_definitions/subset.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The elementary definition: everything in `A` is also in `B`. -/
def IsSubsetOf {α : Type} (A B : Set α) : Prop :=
  ∀ x ∈ A, x ∈ B

/-- Mathlib's `A ⊆ B` is the high school definition, and it agrees with the elementary one. -/
theorem isSubsetOf_iff_subset {α : Type} (A B : Set α) :
    IsSubsetOf A B ↔ A ⊆ B :=
  Iff.rfl

end Dictionary
