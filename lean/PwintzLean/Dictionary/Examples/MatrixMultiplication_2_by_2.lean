import Mathlib

/-!
# Multiplication of 2 × 2 real matrices

Lean statements for the dictionary's example
`collections/_examples/matrix_multiplication_2_by_2.md`.
-/

namespace Dictionary.Examples.MatrixMultiplication_2_by_2

theorem matrix_multiplication_is_not_commutative :
    ¬ Std.Commutative (fun A B : Matrix (Fin 2) (Fin 2) ℝ ↦ A * B) := by
  intro h
  -- As in the example, the two products differ in their top-left entries, 2 and 1.
  have h_products : !![1, 1; 0, 1] * !![1, 0; 1, 1]
      = !![1, 0; 1, 1] * (!![1, 1; 0, 1] : Matrix (Fin 2) (Fin 2) ℝ) :=
    h.comm _ _
  have h_top_left := congrFun (congrFun h_products 0) 0
  norm_num [Matrix.mul_apply, Fin.sum_univ_two] at h_top_left

end Dictionary.Examples.MatrixMultiplication_2_by_2
