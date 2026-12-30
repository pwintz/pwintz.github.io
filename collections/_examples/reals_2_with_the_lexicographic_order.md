---
published: false
title: '$\reals^2$ with the lexicographic order'
level: undergraduate
description: >-
  In this order, $(x_1, y_1) \leq (x_2, y_2)$ if $x_1 < x_2$, or if $x_1 = x_2$ and $y_1 \leq y_2$.
is: [
  lexicographic_order,
  totally_ordered_set
]
is_not: [
  product_order,
  well_ordered_set
]
why:
  lexicographic_order: >-
    The first components of two points are compared first, and the second components are compared only if the first components are equal.
  totally_ordered_set: >-
    $\reals^2$ with the lexicographic order is a totally ordered set, because every two different points differ in their first components or, if their first components are equal, in their second components, and the point that has the smaller of these components is the smaller point.
  product_order: >-
    The lexicographic order on $\reals^2$ is not the product order, because $(0, 1) \leq (1, 0)$ in the lexicographic order, but not in the product order, since the second components satisfy $1 > 0$.
  well_ordered_set: >-
    $\reals^2$ with the lexicographic order is not a well-ordered set, because $\reals^2$ has no minimum.
    For every point $(x, y)$, the point $(x - 1, y)$ is smaller.
---
### A bounded set that has no supremum

Consider the vertical axis, $S = \setdef{(0, y) \suchthat y \in \reals}$.
In the lexicographic order, $S$ is [bounded](/dictionary/definitions/bounded) above, because $(0, y) \leq (1, 0)$ for every $y \in \reals$.
However, $S$ has no [supremum](/dictionary/definitions/supremum), for the following reasons:

1. If a point $(a, b)$ is an upper bound of $S$, then $a > 0$.
   Otherwise, the point $(0, b + 1)$ of $S$ would be greater than $(a, b)$.
2. If $a > 0$, then $(a/2, b)$ is an upper bound of $S$ that is smaller than $(a, b)$.

Therefore, no upper bound of $S$ is the smallest upper bound.
