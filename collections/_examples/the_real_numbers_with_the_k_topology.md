---
title: '$\reals$ with the K-topology'
level: graduate
description: >-
  Consider the set of real numbers $\reals$, and let $K = \setdef{1, 1/2, 1/3, \dots}$.
  In the K-topology on $\reals$, a set is open if it is a [union](/dictionary/definitions/set-union) of sets in the form of [open intervals](/dictionary/definitions/open-interval) $(a, b)$ or $(a, b) \setdiff K$.
figure:
  widget: separation-axioms
  aspect: 16 / 9
  params: { axiom: none, space: k-topology }
  alt: "Two copies of the real line with the points of K, which are 1, 1/2, 1/3, and so on. The first copy shows an open interval (a, b), and the second copy shows the same interval without the points of K. Both sets are open for every choice of a and b, which can be changed."
is: [
  T1_space,
  hausdorff_space,
  first_countable,
  second_countable
]
is_not: [
  regular_space,
  normal_space,
  metrizable,
  countable
]
why:
  T1_space: >-
    $\reals$ with the K-topology is T₁, because it is Hausdorff.
  hausdorff_space: >-
    $\reals$ with the K-topology is Hausdorff, because every two distinct points are contained in disjoint open intervals, and every open interval is open in the K-topology.
  regular_space: >-
    $\reals$ with the K-topology is not regular, because the point $0$ and the closed set $K$ are not contained in disjoint open sets.
    The set $K$ is closed, because its complement is the union of the open sets $(-\infty, 0)$, $(-1, 1) \setdiff K$, $(1, \infty)$, and $(1/(n + 1), 1/n)$ for $n = 1, 2, \dots$.
    Suppose that $U$ and $V$ are open sets such that $0 \in U$ and $K \subseteq V$.
    The set $U$ contains $(-\varepsilon, \varepsilon) \setdiff K$ for some $\varepsilon > 0$.
    Choose $n$ such that $1/n < \varepsilon$.
    Since $1/n \in V$, the set $V$ contains an open interval around $1/n$.
    This interval contains numbers in $(0, \varepsilon)$ that are not in $K$, and these numbers are in both $U$ and $V$.
    Thus, $U$ and $V$ are not disjoint.
  normal_space: >-
    $\reals$ with the K-topology is not normal, because every normal space is regular, but $\reals$ with the K-topology is not regular.
  metrizable: >-
    $\reals$ with the K-topology is not metrizable, because every metrizable space is regular, but $\reals$ with the K-topology is not regular.
  countable: >-
    $\reals$ with the K-topology is not countable, because its points are the real numbers.
  first_countable: >-
    $\reals$ with the K-topology is first countable, because it is second countable.
  second_countable: >-
    $\reals$ with the K-topology is second countable, because the sets $(a, b)$ and $(a, b) \setdiff K$ such that $a$ and $b$ are rational form a countable basis.
---
