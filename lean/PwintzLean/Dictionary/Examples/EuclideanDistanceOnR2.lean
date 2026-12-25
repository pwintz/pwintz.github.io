import PwintzLean.Dictionary.Definitions.Metric

/-!
# The Euclidean distance on ℝ²

Lean statements for the dictionary's example `collections/_examples/euclidean_distance_on_R2.md`.
-/

namespace Dictionary.Examples.EuclideanDistanceOnR2

open Dictionary

/-- The Euclidean distance between the points `(x₁, x₂)` and `(y₁, y₂)` of the plane. -/
noncomputable def euclideanDistance : (ℝ × ℝ) × (ℝ × ℝ) → ℝ
  | ((x₁, x₂), (y₁, y₂)) => √((x₁ - y₁) ^ 2 + (x₂ - y₂) ^ 2)

/-- The point `(a, b)` as a point of Mathlib's Euclidean plane. -/
noncomputable def toEuclideanPlane : ℝ × ℝ → EuclideanSpace ℝ (Fin 2)
  | (a, b) => !₂[a, b]

lemma euclideanDistance_eq_dist (p q : ℝ × ℝ) :
    euclideanDistance (p, q) = dist (toEuclideanPlane p) (toEuclideanPlane q) := by
  obtain ⟨x₁, x₂⟩ := p
  obtain ⟨y₁, y₂⟩ := q
  simp [euclideanDistance, toEuclideanPlane, EuclideanSpace.dist_eq, Fin.sum_univ_two,
    Real.dist_eq, sq_abs]

lemma toEuclideanPlane_injective : Function.Injective toEuclideanPlane := by
  rintro ⟨a, b⟩ ⟨c, d⟩ h
  have h₀ := congrArg (fun v : EuclideanSpace ℝ (Fin 2) ↦ v 0) h
  have h₁ := congrArg (fun v : EuclideanSpace ℝ (Fin 2) ↦ v 1) h
  simp only [Fin.isValue, toEuclideanPlane, Matrix.cons_val_zero, Matrix.cons_val_one,
    Matrix.cons_val_fin_one] at h₀ h₁
  rw [h₀, h₁]

theorem euclideanDistance_is_metric :
    IsMetricWithRealValues euclideanDistance := by
  intro x y z
  simp only [euclideanDistance_eq_dist]
  refine ⟨dist_nonneg, ?_, dist_comm _ _, dist_triangle _ _ _⟩
  rw [dist_eq_zero]
  exact toEuclideanPlane_injective.eq_iff

end Dictionary.Examples.EuclideanDistanceOnR2
