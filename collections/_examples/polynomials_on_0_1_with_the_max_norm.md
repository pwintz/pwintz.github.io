---
title: 'Polynomials on $[0, 1]$ with the max norm'
level: graduate
is: [
  metric_space,
  normed_space
]
is_not: [
  banach_space,
  inner_product_space,
  hilbert_space
]
why:
  metric_space: >-
    The polynomials on $[0, 1]$ with the max norm form a metric space, because every normed space is a metric space, with $d(p, q) = \norm{p - q}$.
  banach_space: >-
    The polynomials on $[0, 1]$ with the max norm are not a Banach space, because, by the Weierstrass approximation theorem, polynomials converge uniformly to non-polynomial functions such as $e^x$.
  normed_space: >-
    The polynomials on $[0, 1]$ with the max norm form a normed space, because the max norm satisfies the triangle inequality and scales correctly.
  inner_product_space: |-
    The polynomials on $[0, 1]$ with the max norm are not an inner product space, because the max norm fails the parallelogram law, which every norm that comes from an inner product satisfies.
    For $p(x) = 1$ and $q(x) = x$,

    $$\norm{p + q}^2 + \norm{p - q}^2 = 4 + 1 = 5, \quad \text{but} \quad 2 \norm{p}^2 + 2 \norm{q}^2 = 4.$$
  hilbert_space: >-
    The polynomials on $[0, 1]$ with the max norm are not a Hilbert space, because the max norm does not come from an inner product.
---
