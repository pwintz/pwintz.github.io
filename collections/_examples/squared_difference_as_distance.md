---
published: false
title: '$d(x, y) = (x - y)^2$ on $\reals$'
level: high-school
is_not: [
  metric,
  metric_space
]
why:
  metric: >-
    The function $d(x, y) = (x - y)^2$ on $\reals$ is not a metric, because $d$ fails the triangle inequality: $d(0, 2) = 4$, but $d(0, 1) + d(1, 2) = 2$.
  metric_space: >-
    The set $\reals$ with $d(x, y) = (x - y)^2$ is not a metric space, because $d$ fails the triangle inequality: $d(0, 2) = 4$, but $d(0, 1) + d(1, 2) = 2$.
lean_file: Examples/SquaredDifferenceAsDistance
lean:
  metric:
    - name: squared_difference_is_not_metric
      text: |-
        `IsMetricWithRealValues` is the high school definition in the [Lean formalization of metric](/dictionary/definitions/metric#lean), and `fun ((x, y) : ℝ × ℝ) ↦ (x - y) ^ 2` is the function $d(x, y) = (x - y)^2$.
        The theorem says that $d$ is not a metric.
        Its proof uses the points of the verdict above: $d(0, 2) = 4$, but $d(0, 1) + d(1, 2) = 2$.
  metric_space:
    - name: reals_with_squared_difference_is_not_metricSpace
      text: |-
        The theorem says that no metric space `m` on $\reals$ (in Mathlib's sense) has the distance $d(x, y) = (x - y)^2$, so $\reals$ with $d$ is not a metric space.
        `m.dist x y` is the distance between $x$ and $y$ in `m`.
        The proof uses the same three points, with the triangle inequality of `m`.
---
