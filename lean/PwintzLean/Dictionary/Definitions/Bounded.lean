import Mathlib

/-!
# Bounded

Lean statements for the dictionary's definition of a bounded set, sequence, or function
(`collections/_definitions/bounded.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The elementary definition: some number `M` is larger than the size `|x|` of every number `x` in
`S`. -/
def IsBoundedSetOfNumbers (S : Set ℝ) : Prop :=
  ∃ M : ℝ, ∀ x ∈ S, |x| < M

/-- The high school definition: some number `M` is at least the size `|x|` of every number `x` in
`S`. -/
def IsBoundedSetOfReals (S : Set ℝ) : Prop :=
  ∃ M : ℝ, ∀ x ∈ S, |x| ≤ M

/-- The elementary definition and the high school definition give the same bounded sets. -/
theorem isBoundedSetOfNumbers_iff_isBoundedSetOfReals
    (S : Set ℝ) :
    IsBoundedSetOfNumbers S ↔ IsBoundedSetOfReals S := by
  constructor
  · rintro ⟨M, h⟩
    exact ⟨M, fun x hx ↦ (h x hx).le⟩
  · rintro ⟨M, h⟩
    exact ⟨M + 1, fun x hx ↦ by linarith [h x hx]⟩

/-- The undergraduate definition, for a set `S` in a metric space: `S` is contained in the ball of
some
radius `r` around some center `c`. -/
def IsBoundedSubset {X : Type} [MetricSpace X] (S : Set X) :
    Prop :=
  ∃ c : X, ∃ r : ℝ, S ⊆ {x : X | dist x c < r}

/-- The undergraduate definition, for a function `f` from a set `D` to a metric space: the set of
values of
`f` is bounded. A sequence is a function with `D = ℕ`. -/
def IsBoundedFunction {D X : Type} [MetricSpace X] (f : D → X) :
    Prop :=
  IsBoundedSubset {y : X | ∃ t : D, f (t) = y}

/-- The high school definition is the undergraduate definition for sets of real numbers, with the
distance
`dist x y = |x - y|`. -/
theorem isBoundedSetOfReals_iff_isBoundedSubset (S : Set ℝ) :
    IsBoundedSetOfReals S ↔ IsBoundedSubset S := by
  constructor
  · rintro ⟨M, h⟩
    refine ⟨0, M + 1, fun x hx ↦ ?_⟩
    have h_x := h x hx
    have h_dist : dist x 0 < M + 1 := by
      rw [Real.dist_eq, sub_zero]
      linarith
    exact h_dist
  · rintro ⟨c, r, h⟩
    refine ⟨r + |c|, fun x hx ↦ ?_⟩
    have h_x : |x - c| < r := by simpa [Real.dist_eq] using h hx
    have h_triangle : |x| ≤ |x - c| + |c| := by
      simpa using abs_add_le (x - c) c
    linarith

/-- In a metric space with at least one point, the undergraduate definition agrees with Mathlib's
`Bornology.IsBounded S`. -/
theorem isBoundedSubset_iff_isBounded {X : Type}
    [MetricSpace X] [Nonempty X] (S : Set X) :
    IsBoundedSubset S ↔ Bornology.IsBounded S := by
  constructor
  · rintro ⟨c, r, h⟩
    exact (Metric.isBounded_iff_subset_ball c).mpr ⟨r, h⟩
  · intro h
    obtain ⟨r, h_ball⟩ := (Metric.isBounded_iff_subset_ball (Classical.arbitrary X)).mp h
    exact ⟨Classical.arbitrary X, r, h_ball⟩

/-- In a metric space with no points, there are no balls, so the empty set is not contained in a
ball.
Mathlib counts the empty set as bounded in every metric space. -/
theorem empty_set_of_empty_space_is_not_isBoundedSubset
    {X : Type} [MetricSpace X] [IsEmpty X] :
    ¬ IsBoundedSubset (∅ : Set X) ∧
      Bornology.IsBounded (∅ : Set X) := by
  refine ⟨?_, Bornology.isBounded_empty⟩
  rintro ⟨c, r, h⟩
  exact IsEmpty.false c

end Dictionary
