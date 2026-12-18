---
title: '$A = \setdef{1, 2}$ and $B = \setdef{3, 4}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: [union, intersection, difference]
    sets: { a: [1, 2], b: [3, 4] }
    a: [-1.25, 0, 1]
    b: [1.25, 0, 1]
    drag: false
  caption: |-
    The sets $A = \setdef{1, 2}$ and $B = \setdef{3, 4}$ (the disks), and their union, intersection, or set difference (shaded), chosen with the buttons.
  alt: "A Venn diagram of the disjoint sets A = {1, 2} and B = {3, 4}. Buttons choose whether the union {1, 2, 3, 4}, the empty intersection, or the set difference A minus B = {1, 2} is highlighted and listed."
values:
  set_union: '$A \cup B = \setdef{1, 2, 3, 4}$'
  set_intersection: '$A \cap B = \emptyset$'
  set_difference: '$A \setdiff B = \setdef{1, 2}$'
  union_of_disjoint_sets: '$A \cup B = \setdef{1, 2, 3, 4}$'
  minkowski_sum: '$A + B = \setdef{4, 5, 6}$'
why:
  set_intersection: >-
    $A$ and $B$ have no elements in common, so their intersection is empty, and removing $B$ from $A$ changes nothing.
  minkowski_sum: >-
    The Minkowski sum of $A = \setdef{1, 2}$ and $B = \setdef{3, 4}$ is the set of the sums $1 + 3 = 4$, $1 + 4 = 5$, $2 + 3 = 5$, and $2 + 4 = 6$ of an element of $A$ and an element of $B$.
---
