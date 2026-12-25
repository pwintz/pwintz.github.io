import PwintzLean.Dictionary.Definitions.Subset

/-!
# Proper subset

Lean statements for the dictionary's definition of a proper subset
(`collections/_definitions/proper_subset.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The elementary definition: everything in `A` is also in `B`, and `B` has at least one element
that `A` does not have. -/
def IsProperSubsetOf {α : Type} (A B : Set α) : Prop :=
  IsSubsetOf A B ∧ ∃ x ∈ B, x ∉ A

/-- Mathlib's `A ⊂ B` is the high school definition: `A ⊆ B` and `A ≠ B`. -/
theorem ssubset_iff_subset_and_ne {α : Type} (A B : Set α) :
    A ⊂ B ↔ A ⊆ B ∧ A ≠ B :=
  Set.ssubset_iff_subset_ne

/-- The elementary definition agrees with Mathlib's `A ⊂ B`. -/
theorem isProperSubsetOf_iff_ssubset {α : Type} (A B : Set α) :
    IsProperSubsetOf A B ↔ A ⊂ B := by
  unfold IsProperSubsetOf
  constructor
  · intro h
    obtain ⟨h_subset, x, hx_in_B, hx_not_in_A⟩ := h
    exact (Set.ssubset_iff_of_subset h_subset).mpr ⟨x, hx_in_B, hx_not_in_A⟩
  · intro h
    exact ⟨h.subset, Set.exists_of_ssubset h⟩

end Dictionary
