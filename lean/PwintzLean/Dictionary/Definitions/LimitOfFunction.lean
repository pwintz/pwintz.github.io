import Mathlib

/-!
# Limit of a function

Lean statements for the dictionary's definition of the limit of a function
(`collections/_definitions/limit_of_function.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The undergraduate definition: `L` is the limit of `f (x)` as `x` approaches `a`. -/
def HasLimitAt (f : ℝ → ℝ) (L : ℝ) (a : ℝ) : Prop :=
  ∀ ε : ℝ, ε > 0 → ∃ δ : ℝ, δ > 0 ∧
    ∀ x : ℝ, 0 < |x - a| ∧ |x - a| < δ → |f (x) - L| < ε

/-- The undergraduate definition agrees with Mathlib's limits, which are stated with filters. -/
theorem hasLimitAt_iff_tendsto (f : ℝ → ℝ) (L : ℝ) (a : ℝ) :
    HasLimitAt f L a ↔
      Filter.Tendsto f (nhdsWithin a {x : ℝ | x ≠ a}) (nhds L) := by
  rw [Metric.tendsto_nhdsWithin_nhds]
  simp only [HasLimitAt, Real.dist_eq, Set.mem_ofPred_eq]
  constructor
  · intro h ε hε
    obtain ⟨δ, hδ, h_close⟩ := h ε hε
    refine ⟨δ, hδ, fun x hx_ne hx_near => h_close x ⟨?_, hx_near⟩⟩
    exact abs_pos.mpr (sub_ne_zero.mpr hx_ne)
  · intro h ε hε
    obtain ⟨δ, hδ, h_close⟩ := h ε hε
    refine ⟨δ, hδ, fun x hx => h_close ?_ hx.2⟩
    exact sub_ne_zero.mp (abs_pos.mp hx.1)

end Dictionary
