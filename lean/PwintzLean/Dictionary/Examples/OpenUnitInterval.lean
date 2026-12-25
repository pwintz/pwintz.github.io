import PwintzLean.Dictionary.Definitions.Bounded
import PwintzLean.Dictionary.Definitions.OpenSet

/-!
# The open interval (0, 1)

Lean statements for the dictionary's example `collections/_examples/open_unit_interval.md`.
-/

namespace Dictionary.Examples.OpenUnitInterval

open Dictionary

theorem open_unit_interval_is_open :
    IsOpenInMetricSpace {x : ℝ | 0 < x ∧ x < 1} := by
  rw [isOpenInMetricSpace_iff_isOpen]
  exact openInterval_is_open 0 1

theorem open_unit_interval_is_bounded :
    IsBoundedSetOfReals {x : ℝ | 0 < x ∧ x < 1} := by
  refine ⟨1, fun x hx => ?_⟩
  rw [abs_of_pos hx.1]
  exact hx.2.le

end Dictionary.Examples.OpenUnitInterval
