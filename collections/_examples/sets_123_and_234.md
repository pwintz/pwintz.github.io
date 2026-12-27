---
title: '$A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: [union, intersection, difference]
    sets: { a: [1, 2, 3], b: [2, 3, 4] }
    drag: false
  caption: |-
    The sets $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ (the disks), and their union, intersection, or set difference (shaded), chosen with the buttons.
  alt: "A Venn diagram of A = {1, 2, 3} and B = {2, 3, 4}, with 1 in A only, 2 and 3 in both sets, and 4 in B only. Buttons choose whether the union {1, 2, 3, 4}, the intersection {2, 3}, or the set difference A minus B = {1} is highlighted and listed."
is_not: [disjoint_sets]
values:
  set_union: '$A \cup B = \setdef{1, 2, 3, 4}$'
  set_intersection: '$A \cap B = \setdef{2, 3}$'
  set_difference: '$A \setdiff B = \setdef{1}$'
  minkowski_sum: '$A + B = \setdef{3, 4, 5, 6, 7}$'
why:
  disjoint_sets: >-
    The sets $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ are not disjoint, because $2$ and $3$ are in both $A$ and $B$.
  set_union: >-
    The union of $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ has everything that is in $A$ or in $B$ (or in both).
  set_intersection: >-
    The intersection of $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ has everything that is in both $A$ and $B$.
  set_difference: >-
    The set difference $A \setdiff B$ of $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ is $\setdef{1}$, because $1$ is the only element of $A$ that is not in $B$.
    In the other order, $B \setdiff A = \setdef{4}$.
  minkowski_sum: >-
    The Minkowski sum of $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$ is the set of the sums $a + b$ with $a \in A$ and $b \in B$, which go from $1 + 2 = 3$ to $3 + 4 = 7$.
lean_file: Examples/Sets_123_And_234
lean:
  set_union:
    - name: union_of_set_123_and_set_234
      text: |-
        The theorem says that $A \cup B = \setdef{1, 2, 3, 4}$ for $A = \setdef{1, 2, 3}$ and $B = \setdef{2, 3, 4}$.
        In Lean, $A$ and $B$ are sets of natural numbers.
        Mathlib's `A ∪ B` is the union of the high school definition; see the [Lean formalization of union](/dictionary/definitions/set-union#lean).
  set_intersection:
    - name: intersection_of_set_123_and_set_234
      text: |-
        The theorem says that $A \cap B = \setdef{2, 3}$.
        Mathlib's `A ∩ B` is the intersection of the high school definition; see the [Lean formalization of intersection](/dictionary/definitions/set-intersection#lean).
---
