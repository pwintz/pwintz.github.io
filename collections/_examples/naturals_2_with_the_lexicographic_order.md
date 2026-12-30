---
published: false
title: '$\nats^2$ with the lexicographic order'
level: undergraduate
description: >-
  In this order, $(x_1, y_1) \leq (x_2, y_2)$ if $x_1 < x_2$, or if $x_1 = x_2$ and $y_1 \leq y_2$.
is: [
  totally_ordered_set,
  well_ordered_set
]
why:
  totally_ordered_set: >-
    $\nats^2$ with the lexicographic order is a totally ordered set, because every two different pairs differ in their first components or, if their first components are equal, in their second components, and the pair that has the smaller of these components is the smaller pair.
  well_ordered_set: >-
    $\nats^2$ with the lexicographic order is a well-ordered set, because every nonempty set $S \subseteq \nats^2$ has a minimum.
    Let $m$ be the smallest first component of the pairs in $S$, and let $n$ be the smallest number such that $(m, n) \in S$.
    Then, $(m, n)$ is the minimum of $S$.
---
### Infinitely many smaller elements

In $\nats$ with $\leq$, every element has only finitely many smaller elements.
In contrast, in $\nats^2$ with the lexicographic order, the pair $(1, 0)$ is greater than infinitely many pairs:

$$(0, 0) < (0, 1) < (0, 2) < \cdots < (1, 0).$$

An element of a [well-ordered set](/dictionary/definitions/well-ordered-set) can have infinitely many smaller elements, but there is no infinite strictly decreasing sequence.
