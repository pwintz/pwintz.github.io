---
title: '$\setdef{1, 2, 3} \setdiff \setdef{2} = \setdef{1, 3}$'
level: elementary
figure:
  widget: venn
  aspect: 16 / 9
  params:
    show: [difference, union, intersection]
    sets: { a: [1, 2, 3], b: [2] }
    a: [-0.3, 0, 1.45]
    b: [0.4, 0, 0.6]
    drag: false
  caption: |-
    The sets $A = \setdef{1, 2, 3}$ and $B = \setdef{2}$ (the disks), and their set difference, union, or intersection (shaded), chosen with the buttons.
  alt: "A Venn diagram of A = {1, 2, 3} with B = {2} inside it. Buttons choose whether the set difference A minus B = {1, 3}, the union {1, 2, 3}, or the intersection {2} is highlighted and listed."
is: [set_difference]
is_not: [difference]
why:
  set_difference: >-
    $\setdef{1, 2, 3} \setdiff \setdef{2}$ is a set difference because it removes the elements of $\setdef{2}$ from $\setdef{1, 2, 3}$.
  difference: >-
    $\setdef{1, 2, 3} \setdiff \setdef{2}$ is not a difference of numbers, because removing elements is not subtraction.
---
