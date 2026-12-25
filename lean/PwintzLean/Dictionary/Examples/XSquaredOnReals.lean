import Mathlib

/-!
# f(x) = x² on the real numbers

Lean statements for the dictionary's example `collections/_examples/x_sq_on_reals.md`.
-/

namespace Dictionary.Examples.XSquaredOnReals

theorem square_is_continuous : Continuous (fun x : ℝ ↦ x ^ 2) :=
  continuous_pow 2

end Dictionary.Examples.XSquaredOnReals
