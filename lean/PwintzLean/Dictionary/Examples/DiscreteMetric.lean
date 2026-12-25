import PwintzLean.Dictionary.Definitions.Metric

/-!
# d(x, y) = 1 for x ≠ y, and d(x, x) = 0

Lean statements for the dictionary's example
`collections/_examples/d_x_y_eq_1_for_x_neq_y_and_d_x_x_eq_0.md`.
-/

namespace Dictionary.Examples.DiscreteMetric

open Dictionary NNReal

-- Whether two points are equal cannot be computed in general, so the definition is noncomputable.
open Classical in
/-- The discrete metric: the distance between two different points is 1. -/
noncomputable def discreteDistance {X : Type} : X × X → ℝ≥0
  | (x, y) => if x = y then 0 else 1

theorem discreteDistance_is_metric {X : Type} :
    IsMetric (discreteDistance : X × X → ℝ≥0) := by
  intro x y z
  refine ⟨?_, ?_, ?_⟩
  · by_cases h : x = y <;> simp [discreteDistance, h]
  · by_cases h : x = y
    · simp [discreteDistance, h]
    · simp [discreteDistance, h, Ne.symm h]
  · by_cases hxz : x = z
    · simp [discreteDistance, hxz]
    · by_cases hxy : x = y
      · subst hxy
        simp [discreteDistance, hxz]
      · simp [discreteDistance, hxz, hxy]

end Dictionary.Examples.DiscreteMetric
