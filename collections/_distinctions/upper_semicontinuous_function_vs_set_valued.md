---
published: false
title: "Upper Semicontinuity: Functions vs. Set-Valued Maps"
kind: conflicting
areas: [analysis, set-valued-analysis]
summary: >
  "Upper semicontinuous" is defined both for real-valued functions and for [set-valued maps](/dictionary/definitions/set-valued-map), and in both senses the value at a point may jump up but not down.
  An [upper semicontinuous function](/dictionary/definitions/upper-semicontinuous) $f$ may have a value $f(x)$ larger than the nearby values, but nearby values cannot be much larger than $f(x)$.
  An [upper semicontinuous set-valued map](/dictionary/definitions/upper-semicontinuous-setvalued) $F$ may have a value $F(x)$ larger than the nearby values, but nearby values $F(y)$ must lie inside every [open set](/dictionary/definitions/open-set) around $F(x)$.
  Applying the set-valued definition to $x \mapsto \setdef{f(x)}$ gives continuity of $f$, not upper semicontinuity.
terms:
  - upper_semicontinuous
  - upper_semicontinuous_setvalued
examples_note: >-
  The step functions have one jump, at $0$.
  Each set-valued map in a row is built from one of the step functions.
examples:
  - example: step_function
  - example: step_function_0_for_x_leq_0
  - example: f_x_eq_set_0_for_x_lt_0_set_1_for_x_geq_0
    why: >-
      $F(x) = \setdef{f(x)}$, for the step function $f$ that is $1$ at $0$, is not upper semicontinuous, even though $f$ is an upper semicontinuous function.
      The set-valued definition puts the open set $U$ around $f(0)$ on both sides, so $f(y)$ must not drop far below $f(0)$ either.
  - example: f_x_eq_minus_infinity_0_for_x_lt_0_minus_infinity_1_for_x_geq_0
    why: >-
      $F(x) = (-\infty, f(x)]$ is upper semicontinuous because the step function $f$ is an upper semicontinuous function.
      The half-line $(-\infty, f(x)]$ grows when $f(x)$ grows, so jumping up has the same meaning for $f$ and for $F$.
  - example: f_x_eq_0_infinity_for_x_lt_0_1_infinity_for_x_geq_0
    why: >-
      $F(x) = [f(x), \infty)$ is not upper semicontinuous, even though the step function $f$ is an upper semicontinuous function.
      The half-line $[f(x), \infty)$ shrinks when $f(x)$ grows, so $F$ jumps down at $0$ where $f$ jumps up.
  - example: f_x_eq_0_infinity_for_x_leq_0_1_infinity_for_x_gt_0
    why: >-
      $F(x) = [g(x), \infty)$ is upper semicontinuous because the step function $g$ is a lower semicontinuous function, not an upper semicontinuous one.
see_also:
  - lower_semicontinuous_function_vs_set_valued
  - types_of_continuous_set-valued
  - types_of_continuous
---
## Notes

### Translating between the two senses

For a function $f : X \to \reals$ and a point $x$, the following are equivalent:

1. $f$ is an [upper semicontinuous function](/dictionary/definitions/upper-semicontinuous) at $x$,
2. the set-valued map $y \mapsto (-\infty, f(y)]$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$, and
3. the set-valued map $y \mapsto [f(y), \infty)$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.

The map $y \mapsto \setdef{f(y)}$ is upper semicontinuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.

### Avoiding the ambiguity

Economists (for example, Aliprantis and Border) write "upper hemicontinuous" for [set-valued maps](/dictionary/definitions/set-valued-map), so that "upper semicontinuous" refers only to functions.
