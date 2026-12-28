---
# TODO (Claude): Add details.
title: '$\reals^2$, ordered by "each component of $\vect{x}$ is less than or equal to that component of $\vect{y}$"'
level: undergraduate
is: [
  ordered_set,
  lattice_order_theory
]
is_not: [totally_ordered_set]
why:
  ordered_set: >-
    $\reals^2$ is partially ordered by comparing components, because $\leq$ on $\reals$ is reflexive, antisymmetric, and transitive in each component.
  totally_ordered_set: >-
    $\reals^2$ ordered by components is not totally ordered, because neither $(1, 0) \leq (0, 1)$ nor $(0, 1) \leq (1, 0)$.
  lattice_order_theory: >-
    $\reals^2$ ordered by components is a lattice, because the supremum of $\vect{x}$ and $\vect{y}$ is $(\max \setdef{x_1, y_1}, \max \setdef{x_2, y_2})$, and the infimum is $(\min \setdef{x_1, y_1}, \min \setdef{x_2, y_2})$.
---
