---
title: '$\rationals \cap [0, 1]$'
level: high-school
values:
  diameter: '$1$'
  cardinality: '$\aleph_0$'
  lebesgue_measure: '$0$'
  hausdorff_dimension: '$0$'
is: [
  infinite_set,
  countably_infinite,
  bounded,
  countable
]
is_not: [
  uncountable,
  finite_set
]
why:
  diameter: >-
    The diameter of $\rationals \cap [0, 1]$ is $1$, because it contains $0$ and $1$.
  cardinality: >-
    The cardinality of $\rationals \cap [0, 1]$ is $\aleph_0$, because its elements can be listed in order of their denominators.
  lebesgue_measure: >-
    The Lebesgue measure of $\rationals \cap [0, 1]$ is $0$, because it is countable: the $n$th rational number can be covered by an interval of length $\varepsilon / 2^n$, for a total length of at most $\varepsilon$.
  hausdorff_dimension: >-
    The Hausdorff dimension of $\rationals \cap [0, 1]$ is $0$, as for every countable set.
  countable: >-
    $\rationals \cap [0, 1]$ is countable because the fractions $p/q$ in $[0, 1]$ can be listed in order of their denominators $q$.
  finite_set: >-
    $\rationals \cap [0, 1]$ is not finite, because it contains $1/n$ for every $n \geq 1$.
  countably_infinite: >-
    $\rationals \cap [0, 1]$ is countably infinite, because it is infinite and its fractions can be listed in order of their denominators.
  uncountable: >-
    $\rationals \cap [0, 1]$ is not uncountable, because it is countable.
  bounded: >-
    $\rationals \cap [0, 1]$ is bounded, because all of its elements are between $0$ and $1$.
lean_file: Examples/RationalsIntersect_0_1
lean:
  bounded:
    - name: rationals_in_0_1_are_bounded
      text: |-
        `{x : ℝ | (∃ q : ℚ, x = q) ∧ 0 ≤ x ∧ x ≤ 1}` is $\rationals \cap [0, 1]$, as a set of real numbers, and `IsBoundedSetOfReals` is the high school definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that $\rationals \cap [0, 1]$ is bounded.
        Its proof uses $M = 1$.
---
