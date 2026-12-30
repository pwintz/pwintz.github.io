---
title: '$\reals^2$, ordered by "each component of $\vect{x}$ is less than or equal to that component of $\vect{y}$"'
level: undergraduate
description: >-
  Consider the relation $\leq$ on $\reals^2$ such that $\vect{x} \leq \vect{y}$ if and only if $x_1 \leq y_1$ and $x_2 \leq y_2$.
  For example, $(1, 2) \leq (3, 4)$, but neither $(1, 4) \leq (3, 2)$ nor $(3, 2) \leq (1, 4)$.
is: [
  ordered_set,
  product_order,
  lattice_order_theory
]
is_not: [
  totally_ordered_set,
  lexicographic_order
]
why:
  ordered_set: >-
    $\reals^2$ is partially ordered by comparing components, because $\leq$ on $\reals$ is reflexive, antisymmetric, and transitive in each component.
  totally_ordered_set: >-
    $\reals^2$ ordered by components is not totally ordered, because neither $(1, 0) \leq (0, 1)$ nor $(0, 1) \leq (1, 0)$.
  product_order: >-
    The order of $\reals^2$ by components is the product order, because $\vect{x} \leq \vect{y}$ if and only if $x_1 \leq y_1$ and $x_2 \leq y_2$.
  lexicographic_order: >-
    The order of $\reals^2$ by components is not the lexicographic order, because $(0, 1) \leq (1, 0)$ in the lexicographic order, but not in the order by components, since the second components satisfy $1 > 0$.
  lattice_order_theory: >-
    $\reals^2$ ordered by components is a lattice, because the supremum of $\vect{x}$ and $\vect{y}$ is $(\max \setdef{x_1, y_1}, \max \setdef{x_2, y_2})$, and the infimum is $(\min \setdef{x_1, y_1}, \min \setdef{x_2, y_2})$.
---
