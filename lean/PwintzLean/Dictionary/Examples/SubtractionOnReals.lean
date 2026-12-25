import Mathlib

/-!
# Subtraction on the real numbers

Lean statements for the dictionary's example `collections/_examples/subtraction_on_reals.md`.
-/

namespace Dictionary.Examples.SubtractionOnReals

theorem subtraction_is_not_commutative :
    ¬ Std.Commutative (fun a b : ℝ ↦ a - b) := by
  intro h
  -- As in the example: 5 - 3 = 2, but 3 - 5 = -2.
  have h_5_3 : (5 : ℝ) - 3 = 3 - 5 := h.comm 5 3
  norm_num at h_5_3

end Dictionary.Examples.SubtractionOnReals
