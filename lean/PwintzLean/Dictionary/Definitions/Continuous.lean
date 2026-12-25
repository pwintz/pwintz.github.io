import PwintzLean.Dictionary.Definitions.LimitOfFunction

/-!
# Continuous function

Lean statements for the dictionary's definition of a continuous function
(`collections/_definitions/continuous.md`).
The page shows each statement without its proof, followed by why it matches the text of a level.
-/

namespace Dictionary

/-- The high school definition, for a function from `ℝ` to `ℝ`: for every `a`, the limit of `f (x)`
as `x` approaches `a` is `f (a)`. -/
def IsContinuousRealFunction (f : ℝ → ℝ) : Prop :=
  ∀ a : ℝ, HasLimitAt f (f (a)) a

/-- The undergraduate definition, for a function between metric spaces. -/
def IsContinuousBetweenMetricSpaces {X Y : Type} [MetricSpace X]
    [MetricSpace Y] (f : X → Y) : Prop :=
  ∀ x : X, ∀ ε : ℝ, ε > 0 → ∃ δ : ℝ, δ > 0 ∧
    ∀ y : X, dist x y < δ → dist (f (x)) (f (y)) < ε

/-- The high school definition is the undergraduate definition for `X = Y = ℝ`. -/
theorem isContinuousRealFunction_iff (f : ℝ → ℝ) :
    IsContinuousRealFunction f ↔ IsContinuousBetweenMetricSpaces f := by
  simp only [IsContinuousRealFunction, IsContinuousBetweenMetricSpaces, HasLimitAt, Real.dist_eq]
  constructor
  · intro h x ε hε
    obtain ⟨δ, hδ, h_close⟩ := h x ε hε
    refine ⟨δ, hδ, fun y hy => ?_⟩
    by_cases hyx : y = x
    · simpa [hyx] using hε
    · rw [abs_sub_comm] at hy
      have h_y := h_close y ⟨abs_pos.mpr (sub_ne_zero.mpr hyx), hy⟩
      rwa [abs_sub_comm] at h_y
  · intro h a ε hε
    obtain ⟨δ, hδ, h_close⟩ := h a ε hε
    refine ⟨δ, hδ, fun x hx => ?_⟩
    have h_x := h_close x (by rw [abs_sub_comm]; exact hx.2)
    rwa [abs_sub_comm] at h_x

/-- Mathlib's `Continuous f` is the graduate definition: the preimage of every open set is open. -/
theorem continuous_iff_preimage_of_open_is_open {X Y : Type}
    [TopologicalSpace X] [TopologicalSpace Y] (f : X → Y) :
    Continuous f ↔
      ∀ V : Set Y, IsOpen V → IsOpen {x : X | f (x) ∈ V} :=
  continuous_def

/-- The undergraduate definition agrees with Mathlib's `Continuous f` for metric spaces. -/
theorem isContinuousBetweenMetricSpaces_iff_continuous
    {X Y : Type} [MetricSpace X] [MetricSpace Y] (f : X → Y) :
    IsContinuousBetweenMetricSpaces f ↔ Continuous f := by
  rw [Metric.continuous_iff]
  constructor
  · intro h b ε hε
    obtain ⟨δ, hδ, h_close⟩ := h b ε hε
    exact ⟨δ, hδ, fun a ha => by rw [dist_comm]; exact h_close a (by rwa [dist_comm])⟩
  · intro h x ε hε
    obtain ⟨δ, hδ, h_close⟩ := h x ε hε
    exact ⟨δ, hδ, fun y hy => by rw [dist_comm]; exact h_close y (by rwa [dist_comm])⟩

end Dictionary
