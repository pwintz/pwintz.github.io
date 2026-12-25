import PwintzLean.Dictionary.Definitions.Metric

/-!
# d(x, y) = x − y on the real numbers

Lean statements for the dictionary's example
`collections/_examples/signed_difference_as_distance.md`.
-/

namespace Dictionary.Examples.SignedDifferenceAsDistance

open Dictionary

theorem signed_difference_is_not_metric :
    ¬ IsMetricWithRealValues (fun ((x, y) : ℝ × ℝ) ↦ x - y) := by
  intro h
  -- The "distance" from 0 to 1 is 0 - 1 = -1, which is negative.
  have h_nonneg := (h 0 1 0).1
  norm_num at h_nonneg

end Dictionary.Examples.SignedDifferenceAsDistance
