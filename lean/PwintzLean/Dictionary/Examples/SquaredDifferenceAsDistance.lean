import PwintzLean.Dictionary.Definitions.MetricSpace

/-!
# d(x, y) = (x − y)² on the real numbers

Lean statements for the dictionary's example
`collections/_examples/squared_difference_as_distance.md`.
-/

namespace Dictionary.Examples.SquaredDifferenceAsDistance

open Dictionary

theorem squared_difference_is_not_metric :
    ¬ IsMetricWithRealValues
        (fun ((x, y) : ℝ × ℝ) ↦ (x - y) ^ 2) := by
  intro h
  -- d(0, 2) = 4, but d(0, 1) + d(1, 2) = 1 + 1 = 2.
  have h_triangle := (h 0 1 2).2.2.2
  norm_num at h_triangle

theorem reals_with_squared_difference_is_not_metricSpace :
    ¬ ∃ m : MetricSpace ℝ, ∀ x y : ℝ, m.dist x y = (x - y) ^ 2 := by
  rintro ⟨m, h_dist⟩
  have h_triangle := @dist_triangle ℝ m.toPseudoMetricSpace 0 1 2
  rw [h_dist, h_dist, h_dist] at h_triangle
  norm_num at h_triangle

end Dictionary.Examples.SquaredDifferenceAsDistance
