---
published: false
title: "Lower Semicontinuity: Functions vs. Set-Valued Maps"
kind: conflicting
areas: [analysis, set-valued-analysis]
summary: >
  "Lower semicontinuous" is defined both for real-valued functions and for [set-valued maps](/dictionary/definitions/set-valued-map), and in both senses the value at a point may jump down but not up.
  A [lower semicontinuous function](/dictionary/definitions/lower-semicontinuous) $f$ may have a value $f(x)$ smaller than the nearby values, but nearby values cannot be much smaller than $f(x)$.
  A [lower semicontinuous set-valued map](/dictionary/definitions/lower-semicontinuous-setvalued) $F$ may have a value $F(x)$ smaller than the nearby values, but nearby values $F(y)$ must intersect every [open set](/dictionary/definitions/open-set) that intersects $F(x)$.
  Applying the set-valued definition to $x \mapsto \setdef{f(x)}$ gives continuity of $f$, not lower semicontinuity.
terms:
  - lower_semicontinuous
  - lower_semicontinuous_setvalued
examples_note: >-
  The step functions have one jump, at $0$.
  Each set-valued map in a row is built from one of the step functions.
examples:
  - example: step_function_0_for_x_leq_0
  - example: step_function
  - example: f_x_eq_set_0_for_x_leq_0_set_1_for_x_gt_0
    why: >-
      $F(x) = \setdef{g(x)}$, for the step function $g$ that is $0$ at $0$, is not lower semicontinuous, even though $g$ is a lower semicontinuous function.
      The set-valued definition asks $F(y)$ to come near every point of $F(0)$, so $g(y)$ must not jump far above $g(0)$ either.
  - example: f_x_eq_0_infinity_for_x_lt_0_1_infinity_for_x_geq_0
    why: >-
      $F(x) = [f(x), \infty)$ is lower semicontinuous because the step function $f$ is an upper semicontinuous function, not a lower semicontinuous one.
      The half-line $[f(x), \infty)$ shrinks when $f(x)$ grows, so $F$ jumps down at $0$ where $f$ jumps up.
  - example: f_x_eq_0_infinity_for_x_leq_0_1_infinity_for_x_gt_0
    why: >-
      $F(x) = [g(x), \infty)$ is not lower semicontinuous, even though the step function $g$ is a lower semicontinuous function.
      The epigraph map of a lower semicontinuous function is upper semicontinuous instead.
  - example: f_x_eq_minus_infinity_0_for_x_lt_0_minus_infinity_1_for_x_geq_0
see_also:
  - upper_semicontinuous_function_vs_set_valued
  - types_of_continuous_set-valued
  - types_of_continuous
---
## Notes

### Translating between the two senses

For a function $f : X \to \reals$ and a point $x$, the following are equivalent:

1. $f$ is a [lower semicontinuous function](/dictionary/definitions/lower-semicontinuous) at $x$,
2. the set-valued map $y \mapsto [f(y), \infty)$ is [upper semicontinuous](/dictionary/definitions/upper-semicontinuous-setvalued) at $x$, and
3. the set-valued map $y \mapsto (-\infty, f(y)]$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$.

The second equivalence is the one used most: in optimization, a lower semicontinuous function is studied through its epigraph, and the epigraph map is upper (and [outer](/dictionary/definitions/outer-semicontinuous)) semicontinuous, not lower.

The map $y \mapsto \setdef{f(y)}$ is lower semicontinuous at $x$ if and only if $f$ is [continuous](/dictionary/definitions/continuous) at $x$.

### Avoiding the ambiguity

Economists (for example, Aliprantis and Border) write "lower hemicontinuous" for [set-valued maps](/dictionary/definitions/set-valued-map), so that "lower semicontinuous" refers only to functions.
