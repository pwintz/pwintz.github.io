import Mathlib

/-!
# Open set

Lean statements for the dictionary's definition of an open set
(`collections/_definitions/open_set.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The elementary level: the open interval `(a, b)`, the numbers strictly between `a` and `b`. -/
def openInterval (a b : ℝ) : Set ℝ :=
  {x : ℝ | a < x ∧ x < b}

/-- Every open interval is open, by Mathlib's definition. -/
theorem openInterval_is_open (a b : ℝ) :
    IsOpen (openInterval a b) :=
  isOpen_Ioo

/-- The high school definition, for a set `U` in `ℝⁿ`: every point `x` of `U` has a ball of some
radius
`r > 0` around it that is contained in `U`. -/
def IsOpenInEuclideanSpace {n : ℕ}
    (U : Set (EuclideanSpace ℝ (Fin n))) : Prop :=
  ∀ x ∈ U, ∃ r : ℝ, r > 0 ∧
    {y : EuclideanSpace ℝ (Fin n) | dist y x < r} ⊆ U

/-- The undergraduate definition, for a set `U` in a metric space: every point `x` of `U` has an
open ball
`B(x, ε)` that is contained in `U`. -/
def IsOpenInMetricSpace {X : Type} [MetricSpace X] (U : Set X) :
    Prop :=
  ∀ x ∈ U, ∃ ε : ℝ, ε > 0 ∧ {y : X | dist y x < ε} ⊆ U

/-- The high school definition is the undergraduate definition for `ℝⁿ`, with the usual distance.
-/
theorem isOpenInEuclideanSpace_iff {n : ℕ}
    (U : Set (EuclideanSpace ℝ (Fin n))) :
    IsOpenInEuclideanSpace U ↔ IsOpenInMetricSpace U :=
  Iff.rfl

/-- Mathlib's `IsOpen U` is the graduate definition. In a metric space, whose topology comes from
its
distance, the undergraduate definition agrees with it. -/
theorem isOpenInMetricSpace_iff_isOpen {X : Type} [MetricSpace X]
    (U : Set X) :
    IsOpenInMetricSpace U ↔ IsOpen U := by
  rw [Metric.isOpen_iff]
  rfl

end Dictionary
