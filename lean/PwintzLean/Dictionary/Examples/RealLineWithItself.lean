import Mathlib

/-!
# The real line combined with itself

Lean statements for the dictionary's example
`collections/_examples/the_real_line_reals_with_itself.md`.
-/

namespace Dictionary.Examples.RealLineWithItself

theorem union_of_reals_with_itself :
    (Set.univ : Set ℝ) ∪ Set.univ = Set.univ :=
  Set.union_self Set.univ

end Dictionary.Examples.RealLineWithItself
