---
title: 'Continuous functions on $[0, 1]$ with the max norm'
level: graduate
description: >-
  The vector space $C[0, 1]$ of continuous functions $f : [0, 1] \to \reals$, with the max norm $\norm{f}_{\infty} = \max_{0 \leq x \leq 1} \abs{f(x)}$, which is the largest distance between the graph of $f$ and the $x$-axis.
is: [
  metric_space,
  normed_space,
  banach_space
]
is_not: [
  inner_product_space,
  hilbert_space
]
why:
  metric_space: >-
    The continuous functions on $[0, 1]$ with the max norm form a metric space with $d(f, g) = \norm{f - g}$ because every normed space is a metric space.
  inner_product_space: >-
    The continuous functions on $[0, 1]$ with the max norm are not an inner product space, because the max norm fails the parallelogram law $\norm{f + g}^2 + \norm{f - g}^2 = 2 \norm{f}^2 + 2 \norm{g}^2$, which every norm that comes from an inner product satisfies.
    For $f(x) = 1$ and $g(x) = x$, the left side is $2^2 + 1^2 = 5$, but the right side is $2 + 2 = 4$.
  hilbert_space: >-
    The continuous functions on $[0, 1]$ with the max norm are not a Hilbert space, because the max norm does not come from an inner product.
  normed_space: >-
    The continuous functions on $[0, 1]$ with the max norm form a normed space, because the max norm satisfies the triangle inequality and scales correctly.
  banach_space: >-
    The continuous functions on $[0, 1]$ with the max norm form a Banach space, because a uniform limit of continuous functions is continuous, so the space is complete.
---
