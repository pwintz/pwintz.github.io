---
title: '$[0, 1]$'
level: high-school
figure:
  widget: self-similar
  params: { shape: segment }
  caption: |-
    The interval $[0, 1]$, as $2$ copies of itself scaled down by a factor of $2$: $[0, 1/2]$ (blue) and $[1/2, 1]$ (orange).
    Choose "A cover by small balls" to cover the set with balls of diameter $\delta$, and set the exponent $s$.
  alt: "The interval from 0 to 1 as two copies of itself scaled down by a factor of 2: the interval from 0 to 1/2 and the interval from 1/2 to 1."
values:
  arc_length: '$1$'
  diameter: '$1$'
  cardinality: '$\mathfrak{c}$'
  lebesgue_measure: '$1$'
  hausdorff_dimension: '$1$'
  interior: '$\operatorname{int} [0, 1] = (0, 1)$'
  boundary: '$\partial [0, 1] = \setdef{0, 1}$'
  exterior: '$\operatorname{ext} [0, 1] = (-\infty, 0) \cup (1, \infty)$'
  closure: '$\closureOf{[0, 1]} = [0, 1]$'
is: [
  closed_set,
  compact,
  sequentially_compact,
  locally_compact,
  paracompact,
  bounded,
  infinite_set,
  uncountable
]
is_not: [
  open_set,
  finite_set,
  countably_infinite,
  countable,
  dense_set,
  nowhere_dense,
  meager_set
]
why:
  closure: >-
    The closure of $[0, 1]$ is $[0, 1]$ itself, because $[0, 1]$ is closed.
  closed_set: >-
    The interval $[0, 1]$ is closed in $\reals$, because it contains its boundary points $0$ and $1$.
  open_set: >-
    The interval $[0, 1]$ is not open in $\reals$, because every interval around $0$ contains negative numbers, which are not in $[0, 1]$.
  arc_length: >-
    The arc length of $[0, 1]$, as a straight segment, is its length, $1 - 0 = 1$.
  diameter: >-
    The diameter of $[0, 1]$ is $1$, the distance between its endpoints.
  cardinality: >-
    The cardinality of $[0, 1]$ is $\mathfrak{c}$, the same as that of $\reals$, because Cantor's diagonal argument shows that $[0, 1]$ is uncountable, and $[0, 1]$ is in bijection with $\reals$.
  lebesgue_measure: >-
    The Lebesgue measure of $[0, 1]$ is its length, $1$.
  hausdorff_dimension: >-
    The Hausdorff dimension of $[0, 1]$ is $1$, because $[0, 1]$ consists of $2$ copies of itself, each scaled down by a factor of $2$, so $2 = 2^d$ with $d = 1$.
  interior: >-
    The interior of $[0, 1]$ is $(0, 1)$, because no interval around $0$ or $1$ stays inside $[0, 1]$.
  boundary: >-
    The boundary of $[0, 1]$ is $\setdef{0, 1}$, because every interval around $0$ or $1$ contains points inside and outside $[0, 1]$.
  exterior: >-
    The exterior of $[0, 1]$ is everything outside $[0, 1]$, because each of those points has a small interval around it that misses $[0, 1]$.
  uncountable: >-
    $[0, 1]$ is uncountable because Cantor's diagonal argument shows that no list of numbers in $[0, 1]$ contains them all.
  compact: >-
    $[0, 1]$ is compact because it is closed and bounded in $\reals$.
  finite_set: >-
    $[0, 1]$ is not finite, because it has infinitely many elements.
  countable: >-
    $[0, 1]$ is not countable, because it is uncountable.
  sequentially_compact: >-
    $[0, 1]$ is sequentially compact (as a compact metric space), locally compact, and paracompact, because it is compact.
  bounded: >-
    $[0, 1]$ is bounded, because all of its elements are between $0$ and $1$.
  infinite_set: >-
    $[0, 1]$ is infinite, because it is uncountable.
  countably_infinite: >-
    $[0, 1]$ is not countably infinite, because it is uncountable.
  dense_set: >-
    The interval $[0, 1]$ is not dense in $\reals$, because it misses the open interval $(2, 3)$.
  nowhere_dense: >-
    The interval $[0, 1]$ is not nowhere dense in $\reals$, because its closure $[0, 1]$ has the nonempty interior $(0, 1)$.
  meager_set: >-
    The interval $[0, 1]$ is not meager in $\reals$, because it contains the open interval $(0, 1)$, every subset of a meager set is meager, and, by the Baire category theorem, no nonempty open subset of $\reals$ is meager.
lean_file: Examples/ClosedUnitInterval
lean:
  bounded:
    - name: closed_unit_interval_is_bounded
      text: |-
        `{x : ℝ | 0 ≤ x ∧ x ≤ 1}` is the interval $[0, 1]$, and `IsBoundedSetOfReals` is the high school definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that $[0, 1]$ is bounded.
        Its proof uses $M = 1$: every $x$ in $[0, 1]$ satisfies $\abs{x} \leq 1$.
  open_set:
    - name: closed_unit_interval_is_not_open
      text: |-
        `IsOpenInMetricSpace` is the undergraduate definition in the [Lean formalization of open set](/dictionary/definitions/open-set#lean), here for the metric space $\reals$ with the distance $\abs{x - y}$; for $\reals = \reals^1$, it is the same as the high school definition.
        The theorem says that $[0, 1]$ is not open in $\reals$.
        Its proof uses the point $0$: for every $\varepsilon > 0$, the number $-\varepsilon/2$ is within $\varepsilon$ of $0$ but is not in $[0, 1]$.
---
