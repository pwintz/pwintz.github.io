---
title: 'The Sorgenfrey plane'
level: graduate
description: >-
  Consider the set $\reals^2$ with the product topology of two copies of the [Sorgenfrey line](/dictionary/examples/the-sorgenfrey-line-the-reals-with-half-open).
  That is, a set is open if it is a [union](/dictionary/definitions/set-union) of rectangles $[a, b) \times [c, d)$.
figure:
  widget: separation-axioms
  aspect: 16 / 9
  params: { axiom: none, space: sorgenfrey }
  alt: "A rectangle [a, b) × [c, d) in the plane, which contains its left and bottom edges but not its right and top edges. The rectangle is open for every choice of its corners (a, c) and (b, d), which can be moved."
is: [
  T1_space,
  hausdorff_space,
  regular_space,
  first_countable
]
is_not: [
  normal_space,
  metrizable,
  countable,
  second_countable
]
why:
  T1_space: >-
    The Sorgenfrey plane is T₁, because it is Hausdorff.
  hausdorff_space: >-
    The Sorgenfrey plane is Hausdorff, because every two distinct points are contained in disjoint open disks, and every open disk is open in the Sorgenfrey plane.
  regular_space: >-
    The Sorgenfrey plane is regular.
    Suppose that $C$ is a closed set and $x$ is a point that is not in $C$.
    There is a rectangle $U = [a, b) \times [c, d)$ that contains $x$ and no points of $C$.
    The complement $V$ of $U$ is also open in the Sorgenfrey plane.
    Thus, $U$ and $V$ are disjoint open sets such that $x \in U$ and $C \subseteq V$.
  normal_space: >-
    The Sorgenfrey plane is not normal.
    Let $L$ be the line of the points $(t, -t)$ for $t \in \reals$.
    Every subset of $L$ is closed in the Sorgenfrey plane, because $L$ is closed and the rectangle $[t, t + 1) \times [-t, -t + 1)$ contains only one point of $L$.
    Suppose that the Sorgenfrey plane is normal.
    Then, for every set $A \subseteq L$, there exist disjoint open sets $U_A$ and $V_A$ such that $A \subseteq U_A$ and $L \setdiff A \subseteq V_A$.
    Let $D_A$ be the set of the points in $U_A$ with rational coordinates.
    If $A$ and $B$ are different subsets of $L$, then one of them, say $A$, has a point that is not in $B$.
    This point is in the open set $U_A \cap V_B$, so $U_A \cap V_B$ contains a point with rational coordinates.
    The point with rational coordinates is in $D_A$ but not in $D_B$, so $D_A \neq D_B$.
    Thus, $L$ has at most as many subsets as the set of the points with rational coordinates.
    This is a contradiction, because $L$ is uncountable with as many points as $\reals$, so $L$ has more subsets than a countable set has.
  metrizable: >-
    The Sorgenfrey plane is not metrizable, because every metrizable space is normal, but the Sorgenfrey plane is not normal.
  countable: >-
    The Sorgenfrey plane is not countable, because its points are the points of $\reals^2$.
  first_countable: >-
    The Sorgenfrey plane is first countable, because, at each point $(x, y)$, the rectangles $[x, x + 1/k) \times [y, y + 1/k)$ form a countable neighborhood basis.
  second_countable: >-
    The Sorgenfrey plane is not second countable.
    For every real number $t$, every basis contains a set $B_t$ such that $(t, -t) \in B_t \subseteq [t, t + 1) \times [-t, -t + 1)$.
    The point $(t, -t)$ is the only point of the line $y = -x$ in $B_t$, so the sets $B_t$ are all different.
    Thus, every basis has uncountably many sets.
---
