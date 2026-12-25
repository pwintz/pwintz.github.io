import PwintzLean.Dictionary.Definitions.OpenSet

/-!
# The set of real numbers

Lean statements for the dictionary's example `collections/_examples/reals.md`.
-/

namespace Dictionary.Examples.Reals

open Dictionary

theorem reals_is_open :
    IsOpenInMetricSpace (Set.univ : Set ℝ) :=
  fun _ _ => ⟨1, one_pos, Set.subset_univ _⟩

end Dictionary.Examples.Reals
