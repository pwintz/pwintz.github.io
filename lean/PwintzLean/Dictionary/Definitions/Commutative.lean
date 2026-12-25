import Mathlib

/-!
# Commutative operation

Lean statements for the dictionary's definition of a commutative operation
(`collections/_definitions/commutative.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The elementary definition, for a way of combining two real numbers: the order of the numbers
does not matter. -/
def IsCommutativeOperationOnReals (op : ℝ → ℝ → ℝ) : Prop :=
  ∀ a b : ℝ, op a b = op b a

/-- `Std.Commutative op` is the undergraduate definition, for a binary operation `op` on a type
`S`. -/
theorem std_commutative_iff_forall {S : Type} (op : S → S → S) :
    Std.Commutative op ↔ ∀ a b : S, op a b = op b a :=
  ⟨fun h => h.comm, fun h => ⟨h⟩⟩

/-- The elementary definition is the undergraduate definition for `S = ℝ`. -/
theorem isCommutativeOperationOnReals_iff (op : ℝ → ℝ → ℝ) :
    IsCommutativeOperationOnReals op ↔ Std.Commutative op :=
  (std_commutative_iff_forall op).symm

end Dictionary
