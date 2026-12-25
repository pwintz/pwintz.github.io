---
title: '$d(x, y) = \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2}$ on $\reals^2$'
level: high-school
description: >-
  The Euclidean distance between points in the plane.
is: [metric]
why:
  metric: >-
    The Euclidean distance is a metric, and it comes from the Euclidean norm, as $d(x, y) = \norm{x - y}$.
lean_file: Examples/EuclideanDistanceOnR2
lean:
  example:
    - name: euclideanDistance
      text: |-
        `euclideanDistance ((x₁, x₂), (y₁, y₂))` is $\sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2}$, the distance between the points $x = (x_1, x_2)$ and $y = (y_1, y_2)$ of $\reals^2$.
        In Lean, a point of $\reals^2$ is a pair of real numbers, of type `ℝ × ℝ`.
  metric:
    - name: euclideanDistance_is_metric
      text: |-
        `IsMetricWithRealValues` is the high school definition in the [Lean formalization of metric](/dictionary/definitions/metric#lean).
        The theorem says that the Euclidean distance is a metric on $\reals^2$.
        Its proof shows that the Euclidean distance is Mathlib's distance on `EuclideanSpace ℝ (Fin 2)`, which is $\reals^2$, and uses the triangle inequality that Mathlib proves for it.
---
