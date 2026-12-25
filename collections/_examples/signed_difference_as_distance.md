---
published: false
title: '$d(x, y) = x - y$ on $\reals$'
level: high-school
is_not: [metric]
why:
  metric: >-
    $d(x, y) = x - y$ is not a metric, because it can be negative, and $d(x, y) \neq d(y, x)$.
lean_file: Examples/SignedDifferenceAsDistance
lean:
  metric:
    - name: signed_difference_is_not_metric
      text: |-
        `IsMetricWithRealValues` is the high school definition in the [Lean formalization of metric](/dictionary/definitions/metric#lean), and `fun ((x, y) : ℝ × ℝ) ↦ x - y` is the function $d(x, y) = x - y$.
        The theorem says that $d$ is not a metric.
        Its proof uses the negative value $d(0, 1) = -1$.
---
