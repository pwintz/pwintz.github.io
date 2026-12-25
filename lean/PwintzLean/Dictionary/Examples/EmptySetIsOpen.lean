import PwintzLean.Dictionary.Definitions.OpenSet

/-!
# The empty set

Lean statements for the dictionary's example `collections/_examples/empty_set_example.md`.
-/

namespace Dictionary.Examples.EmptySetIsOpen

open Dictionary

theorem empty_set_is_open :
    IsOpenInMetricSpace (∅ : Set ℝ) := by
  intro x hx
  exact absurd hx (Set.notMem_empty x)

end Dictionary.Examples.EmptySetIsOpen
