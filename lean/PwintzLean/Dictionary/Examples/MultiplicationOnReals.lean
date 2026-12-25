import PwintzLean.Dictionary.Definitions.Commutative

/-!
# Multiplication on the real numbers

Lean statements for the dictionary's example `collections/_examples/multiplication_on_reals.md`.
-/

namespace Dictionary.Examples.MultiplicationOnReals

open Dictionary

theorem multiplication_is_commutative :
    IsCommutativeOperationOnReals (fun a b : ℝ ↦ a * b) :=
  fun a b => mul_comm a b

end Dictionary.Examples.MultiplicationOnReals
