---
title: 'The set of real numbers, $\reals$'
level: high-school
values:
  diameter: '$\infty$'
  cardinality: '$\mathfrak{c}$'
  lebesgue_measure: '$\infty$'
  hausdorff_dimension: '$1$'
is: [
  open_set,
  closed_set,
  locally_compact,
  paracompact,
  uncountable,
  complete_metric_space
]
is_not: [
  compact,
  sequentially_compact,
  countable,
  finite_set,
  countably_infinite
]
why:
  open_set: >-
    The set $\reals$ is open as a subset of itself, because every interval around a real number is inside $\reals$.
  closed_set: >-
    The set $\reals$ is closed as a subset of itself, because its complement, $\emptyset$, is open.
  diameter: >-
    The diameter of $\reals$ is $\infty$, because $\reals$ contains points arbitrarily far apart.
  cardinality: >-
    The cardinality of $\reals$ is $\mathfrak{c}$, the continuum, which is uncountable.
  lebesgue_measure: >-
    The Lebesgue measure of $\reals$ is $\infty$, because $\reals$ contains intervals of every length.
  hausdorff_dimension: >-
    The Hausdorff dimension of $\reals$ is $1$.
  locally_compact: >-
    $\reals$ is locally compact, because every point $x$ has the compact neighborhood $[x - 1, x + 1]$.
  sequentially_compact: >-
    The set of real numbers, $\reals$, is not sequentially compact, because the sequence $1, 2, 3, \dots$ has no convergent subsequence.
  compact: >-
    The set of real numbers, $\reals$, is not compact, because the sequence $1, 2, 3, \dots$ has no convergent subsequence.
  paracompact: >-
    $\reals$ is paracompact, because it is a metric space.
  complete_metric_space: >-
    $\reals$, with the distance $\abs{x - y}$, is complete, because every Cauchy sequence of real numbers is bounded, so it has a convergent subsequence by the Bolzano–Weierstrass theorem, and a Cauchy sequence with a convergent subsequence converges to the same limit.
  countable: >-
    The set of real numbers $\reals$ is not countable, because Cantor's diagonal argument shows that every list of real numbers misses some real number.
  finite_set: >-
    The set of real numbers $\reals$ is not finite, because $\reals$ contains the infinitely many integers.
  countably_infinite: >-
    The set of real numbers $\reals$ is not countably infinite, because $\reals$ is uncountable.
lean_file: Examples/Reals
lean:
  open_set:
    - name: reals_is_open
      text: |-
        `Set.univ : Set ℝ` is the set of all real numbers, $\reals$, and `IsOpenInMetricSpace` is the undergraduate definition in the [Lean formalization of open set](/dictionary/definitions/open-set#lean), for the metric space $\reals$.
        The theorem says that $\reals$ is open as a subset of itself.
        Its proof uses $\varepsilon = 1$ for every point: every interval around a real number is inside $\reals$.
---
