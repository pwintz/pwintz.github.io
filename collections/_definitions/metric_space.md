---
title: Metric Space
term: metric space
applies_to: spaces
levels:
  high-school:
    text: |-
      A _metric space_ is a set of points with a way of measuring the [distance](/dictionary/definitions/metric) between every two points.
  undergraduate:
    text: |-
      A _metric space_ is a set $X$ together with a [metric](/dictionary/definitions/metric) $d$ on $X$ that defines the distance between any two points.
lean_file: Definitions/MetricSpace
lean:
  high-school:
    - text: |-
        The high school level describes a metric space in words, and its link to [metric](/dictionary/definitions/metric) says what a "way of measuring the distance" is.
        The undergraduate level states the same idea as a condition, so this level has no statement of its own.
  undergraduate:
    - name: SetWithMetric
      text: |-
        An object `M` of the structure `SetWithMetric` has three parts: a set `M.X`, a function `M.d` from pairs of points of `M.X` to $[0, \infty)$, and a proof `M.d_is_metric` that $d$ is a metric on $X$.
        `IsMetric` is the undergraduate definition in the [Lean formalization of a metric](/dictionary/definitions/metric#lean).
        In Lean, the set $X$ is a type.
    - name: distance_of_metricSpace_is_metric
      mathlib: [MetricSpace, NNDist.nnDist]
      text: |-
        Mathlib's `MetricSpace X` gives the type `X` a distance, and `nnDist x y` is that distance with values in $[0, \infty)$.
        The theorem says that this distance is a metric, so every Mathlib metric space is a set together with a metric.
    - name: setWithMetric_is_metricSpace
      text: |-
        The theorem says the converse: every set with a metric is a Mathlib metric space with the same distance.
        Here `m.dist x y` is the distance in the metric space `m`.
---
A metric space only requires a notion of distance, but does not require addition, or scaling, lengths of [vectors](/dictionary/definitions/vector), or angles.
In other words, a metric space does not need to be a [vector space](/dictionary/definitions/vector-space) (scaling+addition), a [normed vector space](/dictionary/definitions/normed-space) (lengths), or an [inner product space](/dictionary/definitions/inner-product-space) (angles).