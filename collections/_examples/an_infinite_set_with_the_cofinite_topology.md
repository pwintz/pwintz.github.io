---
title: 'An infinite set with the cofinite topology'
level: graduate
description: >-
  Consider any [infinite set](/dictionary/definitions/infinite-set) $X$ with the cofinite topology. 
  That is, each subset of $X$ is defined as open if it is empty or its [complement](/dictionary/definitions/complement-of-set) in $X$ is [finite](/dictionary/definitions/finite-set).
  The closed sets are therefore $X$ and the finite subsets of $X$.
is: [T1_space]
is_not: [
  hausdorff_space,
  regular_space,
  normal_space,
  metrizable
]
why:
  T1_space: >-
    The space $X$ is T₁, because for every point $x \in X$, the set $\setdef{x}$ is finite, so it is closed.
  hausdorff_space: >-
    The space $X$ is not Hausdorff, because every two nonempty open sets $U$ and $V$ intersect.
    The complements of $U$ and $V$ are finite, so the union of the complements is finite.
    Since $X$ is infinite, some point of $X$ is in neither complement, so the point is in both $U$ and $V$.
    Thus, two distinct points of $X$ do not have disjoint neighborhoods.
  regular_space: >-
    The space $X$ is not regular, because every regular space is Hausdorff, but $X$ is not Hausdorff.
  normal_space: >-
    The space $X$ is not normal.
    For two distinct points $x$ and $y$ in $X$, the sets $\setdef{x}$ and $\setdef{y}$ are disjoint closed sets.
    They do not have disjoint open neighborhoods, because every two nonempty open sets in $X$ intersect.
  metrizable: >-
    The space $X$ is not metrizable, because every metrizable space is Hausdorff, but $X$ is not Hausdorff.
---
