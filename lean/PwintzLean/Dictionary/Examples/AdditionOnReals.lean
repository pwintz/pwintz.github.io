import Mathlib

/-!
# Addition on the real numbers

Lean statements for the dictionary's example `collections/_examples/addition_on_reals.md`.
-/

namespace Dictionary.Examples.AdditionOnReals

theorem addition_is_commutative :
    Std.Commutative (fun a b : ℝ ↦ a + b) :=
  ⟨fun a b => add_comm a b⟩

end Dictionary.Examples.AdditionOnReals
