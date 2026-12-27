---
title: 'The Sorgenfrey line'
level: graduate
description: >-
  Consider the set of real numbers $\reals$ with the [lower limit topology](/dictionary/definitions/lower-limit-topology).
  That is, a set is open if it is a [union](/dictionary/definitions/set-union) of [half-open intervals](/dictionary/definitions/half-open-interval) $[a, b)$.
is: [
  hausdorff_space,
  T1_space,
  regular_space,
  normal_space,
  first_countable
]
is_not: [
  metrizable,
  countable,
  second_countable
]
why:
  T1_space: >-
    The Sorgenfrey line is T₁, because it is Hausdorff.
  hausdorff_space: >-
    The Sorgenfrey line is Hausdorff, because every two points $x < y$ have the disjoint open neighborhoods $[x, y)$ and $[y, y + 1)$.
  regular_space: >-
    The Sorgenfrey line is regular, because it is normal, and every normal space is regular.
  normal_space: >-
    The Sorgenfrey line is normal.
    Suppose that $A$ and $B$ are disjoint closed sets.
    Each point $a \in A$ has an interval $[a, a')$ that contains no points of $B$, and each point $b \in B$ has an interval $[b, b')$ that contains no points of $A$.
    An interval $[a, a')$ and an interval $[b, b')$ do not intersect, because otherwise the larger of $a$ and $b$ would be in both intervals.
    Thus, the union of the intervals $[a, a')$ and the union of the intervals $[b, b')$ are disjoint open sets that contain $A$ and $B$.
  metrizable: >-
    The Sorgenfrey line is not metrizable.
    The rational numbers are a countable dense subset of the Sorgenfrey line, and every metrizable space that has a countable dense subset is second countable, but the Sorgenfrey line is not second countable.
  countable: >-
    The Sorgenfrey line is not countable, because its points are the real numbers.
  first_countable: >-
    The Sorgenfrey line is first countable, because, at each point $x$, the intervals $[x, x + 1/k)$ form a countable neighborhood basis.
  second_countable: >-
    The Sorgenfrey line is not second countable.
    Every basis contains, for each $x$, a set $B_x$ such that $x \in B_x \subseteq [x, x + 1)$, so $x$ is the smallest element of $B_x$, and the sets $B_x$ are all different.
    So every basis has uncountably many sets.
---
