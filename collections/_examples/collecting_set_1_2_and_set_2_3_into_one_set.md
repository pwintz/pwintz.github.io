---
published: false
title: 'Collecting the elements of $\setdef{1, 2}$ and $\setdef{2, 3}$ into one set produces $\setdef{1, 2, 3}$'
level: high-school
is: [set_union]
is_not: [
  concatenate,
  minkowski_sum
]
why:
  set_union: >-
    Collecting the elements of $\setdef{1, 2}$ and $\setdef{2, 3}$ into one set is a union, because the result contains each element of either set, so the shared element $2$ appears once.
  minkowski_sum: >-
    Collecting the elements of $\setdef{1, 2}$ and $\setdef{2, 3}$ into one set is not a Minkowski sum, because a Minkowski sum adds elements together: $\setdef{1, 2} + \setdef{2, 3} = \setdef{3, 4, 5}$.
  concatenate: >-
    Collecting the elements of $\setdef{1, 2}$ and $\setdef{2, 3}$ into one set is not concatenation, because concatenation keeps the order of the elements and repeats the shared element $2$.
---
