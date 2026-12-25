---
title: Metric
term: metric
applies_to: sets
synonyms: [distance function]
levels:
  high-school:
    text: |-
      A metric is a way of generalizing the concept of distance. 
      Consider a set of points, and a rule that gives a "distance" between every two of them.
      The rule is a _metric_ if 
      
      1. no distance is negative, 
      2. the distance is zero only from a point to itself, 
      3. the distance is the same in both directions, and 
      3. no distance is longer than a detour through a third point (the [triangle inequality](/dictionary/definitions/triangle-inequality)).
      
  undergraduate:
    text: |-
      Consider a set $X$ and a function $d : X \times X \to [0, \infty)$.
      The function $d$ is a _metric_ on $X$ if, for all $x, y, z \in X$,

      1. $d(x, y) = 0$ if and only if $x = y$,
      2. $d(x, y) = d(y, x)$ ([symmetry](/dictionary/definitions/geometric-symmetry)), and
      3. $d(x, z) \leq d(x, y) + d(y, z)$ (the [triangle inequality](/dictionary/definitions/triangle-inequality)).

      The last condition is the _triangle inequality_.
      The set $X$ need not be a [vector space](/dictionary/definitions/vector-space).
lean_file: Definitions/Metric
lean:
  high-school:
    - name: IsMetricWithRealValues
      text: |-
        `IsMetricWithRealValues d` states the four conditions of the text, in order, for all points `x`, `y`, and `z`.
        The rule $d$ is a function that gives a real number `d (x, y)` for each pair `(x, y)` of points.
        The second condition, `d (x, y) = 0 ↔ x = y`, says that the distance from a point to itself is zero, and that the distance between two different points is not zero.
        The text says only that "the distance is zero only from a point to itself", which leaves out that the distance from a point to itself is zero.
        The last condition says that the distance from $x$ to $z$ is at most the length of the detour from $x$ through $y$ to $z$.
  undergraduate:
    - name: IsMetric
      text: |-
        `IsMetric d` states the three conditions of the text, in order, for all `x`, `y`, and `z` in `X`.
        The values of $d$ are in `ℝ≥0`, the real numbers in $[0, \infty)$, as in the text, so the type of $d$ says that no distance is negative.
        The set `X` is a type with no addition or scaling, so `X` need not be a [vector space](/dictionary/definitions/vector-space), as the text says.
    - name: isMetric_iff_isMetricWithRealValues
      text: |-
        The theorem says that the two levels give the same metrics: `d` is a metric exactly if `d`, with its values seen as real numbers, satisfies the four conditions of the high school level.
    - name: isMetric_iff_exists_metricSpace
      mathlib: [MetricSpace]
      text: |-
        Mathlib has no separate condition for a metric.
        Instead, Mathlib's `MetricSpace X` gives the type `X` a distance `dist x y` that satisfies the conditions of a metric.
        The theorem says that `d` is a metric exactly if some Mathlib metric space `m` on `X` has the distance `d`, where `m.dist x y` is the distance in `m`.
---
In differential geometry, a "metric" (Riemannian metric) is an [inner product](/dictionary/definitions/inner-product) on each [tangent space](/dictionary/definitions/tangent-space), not a distance function, though it determines one.
In everyday language, a "metric" is any measurement or performance indicator.
