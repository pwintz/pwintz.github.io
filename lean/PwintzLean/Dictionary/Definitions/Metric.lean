import Mathlib

/-!
# Metric

Lean statements for the dictionary's definition of a metric (`collections/_definitions/metric.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

open NNReal

namespace Dictionary

/-- The high school definition, for a rule `d` that gives a real number `d (x, y)` for every two
points:
no distance is negative, the distance is zero only from a point to itself, the distance is the same
in both
directions, and no distance is longer than a detour through a third point. -/
def IsMetricWithRealValues {X : Type} (d : X × X → ℝ) : Prop :=
  ∀ x y z : X,
    d (x, y) ≥ 0 ∧
    (d (x, y) = 0 ↔ x = y) ∧
    d (x, y) = d (y, x) ∧
    d (x, z) ≤ d (x, y) + d (y, z)

/-- The undergraduate definition, for a function `d` whose values are in `[0, ∞)`. -/
def IsMetric {X : Type} (d : X × X → ℝ≥0) : Prop :=
  ∀ x y z : X,
    (d (x, y) = 0 ↔ x = y) ∧
    d (x, y) = d (y, x) ∧
    d (x, z) ≤ d (x, y) + d (y, z)

/-- The two levels agree: a function with values in `[0, ∞)` is a metric exactly if it satisfies
the four
conditions of the high school definition as a function with real values. -/
theorem isMetric_iff_isMetricWithRealValues {X : Type}
    (d : X × X → ℝ≥0) :
    IsMetric d ↔
      IsMetricWithRealValues (fun xy : X × X ↦ (d (xy) : ℝ)) := by
  simp only [IsMetric, IsMetricWithRealValues, NNReal.coe_nonneg, true_and, NNReal.coe_eq_zero,
    NNReal.coe_inj, ← NNReal.coe_add, NNReal.coe_le_coe]

/-- Mathlib's `MetricSpace X` gives `X` a distance `dist x y`. A function `d` is a metric exactly
if some
Mathlib metric space on `X` has the distance `d`. -/
theorem isMetric_iff_exists_metricSpace {X : Type}
    (d : X × X → ℝ≥0) :
    IsMetric d ↔
      ∃ m : MetricSpace X, ∀ x y : X, m.dist x y = d (x, y) := by
  constructor
  · intro h
    refine ⟨{ dist := fun x y ↦ d (x, y)
              dist_self := fun x ↦ by simp [((h x x x).1).mpr rfl]
              dist_comm := fun x y ↦ by simp [(h x y x).2.1]
              dist_triangle := fun x y z ↦ by
                simpa using (NNReal.coe_le_coe.mpr (h x y z).2.2)
              eq_of_dist_eq_zero := fun {x y} hxy ↦ ((h x y x).1).mp (by exact_mod_cast hxy) },
            fun x y ↦ rfl⟩
  · rintro ⟨m, hm⟩ x y z
    let := m
    have h_dist : ∀ a b : X, (d (a, b) : ℝ) = dist a b := fun a b ↦ (hm a b).symm
    refine ⟨?_, ?_, ?_⟩
    · rw [← NNReal.coe_eq_zero, h_dist, dist_eq_zero]
    · rw [← NNReal.coe_inj, h_dist, h_dist, dist_comm]
    · rw [← NNReal.coe_le_coe, NNReal.coe_add, h_dist, h_dist, h_dist]
      exact dist_triangle x y z

end Dictionary
