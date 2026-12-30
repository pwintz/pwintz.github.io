---
title: 'The positive integers, ordered by "$x$ divides $y$"'
level: undergraduate
description: >-
  Consider the positive integers with the relation "$x$ divides $y$."
  That is, $x$ is related to $y$ if there is a positive integer $k$ such that $y = k x$.
  For example, $2$ divides $6$, because $6 = 3(2)$, but $4$ does not divide $6$, and $6$ does not divide $2$.
is: [
  ordered_set,
  lattice_order_theory
]
is_not: [
  totally_ordered_set,
  well_ordered_set
]
why:
  ordered_set: >-
    The positive integers are partially ordered by "$x$ divides $y$," because $x$ divides $x$; if $x$ and $y$ divide each other, then $x = y$; and if $x$ divides $y$ and $y$ divides $z$, then $x$ divides $z$.
  totally_ordered_set: >-
    The positive integers ordered by "$x$ divides $y$" are not totally ordered, because neither of $2$ and $3$ divides the other.
  well_ordered_set: >-
    The positive integers ordered by "$x$ divides $y$" are not a well-ordered set, because neither of $2$ and $3$ divides the other, so the set $\setdef{2, 3}$ has no minimum.
  lattice_order_theory: >-
    The positive integers ordered by "$x$ divides $y$" are a lattice, because every two positive integers have a least common multiple, which is their supremum, and a greatest common divisor, which is their infimum.
    For example, $4 \vee 6 = 12$ and $4 \wedge 6 = 2$.
---
