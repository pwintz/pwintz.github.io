import Mathlib
import PwintzLean.Dictionary.Definitions.Metric

/-!
# Metric space

Lean statements for the dictionary's definition of a metric space
(`collections/_definitions/metric_space.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

open NNReal

namespace Dictionary

/-- The undergraduate definition: a set `X` together with a metric `d` on `X`. -/
structure SetWithMetric where
  X : Type
  d : X × X → ℝ≥0
  d_is_metric : IsMetric d

/-- In Mathlib's `MetricSpace X`, the distance `nnDist x y`, with values in `[0, ∞)`, is a metric.
-/
theorem distance_of_metricSpace_is_metric {X : Type}
    [MetricSpace X] :
    IsMetric (fun ((x, y) : X × X) ↦ nnDist x y) := by
  intro x y z
  exact ⟨nnDist_eq_zero, nnDist_comm x y, nnDist_triangle x y z⟩

/-- Every set with a metric is a Mathlib metric space with the same distance. -/
theorem setWithMetric_is_metricSpace (M : SetWithMetric) :
    ∃ m : MetricSpace M.X, ∀ x y : M.X, m.dist x y = M.d (x, y) :=
  (isMetric_iff_exists_metricSpace M.d).mp M.d_is_metric

end Dictionary
