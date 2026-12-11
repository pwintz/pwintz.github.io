---
title: 'The space $\ell^2$ of square-summable sequences'
detail: |-
  The set of sequences $x = (x_1, x_2, x_3, \dots)$ of real numbers such that the sum of the squares of the terms is finite:

  $$\ell^2 = \setdef{(x_1, x_2, x_3, \dots) \suchthat x_n \in \reals \text{ for each } n \text{ and } \sum_{n=1}^{\infty} x_n^2 < \infty}.$$

  Sequences are added and multiplied by scalars term by term, and the inner product and norm are

  $$\ip{x}{y} = \sum_{n=1}^{\infty} x_n y_n \quad \text{and} \quad \norm{x} = \sqrt{\sum_{n=1}^{\infty} x_n^2}.$$
level: graduate
is: [
  metric_space,
  normed_space,
  banach_space,
  inner_product_space,
  hilbert_space
]
why:
  hilbert_space: >-
    The space $\ell^2$ of square-summable sequences is a Hilbert space, because $\ell^2$ is complete in the norm that comes from the inner product $\ip{a}{b} = \sum_n a_n b_n$.
    The space $\ell^2$ is the standard example of an infinite-dimensional Hilbert space.
  inner_product_space: >-
    $\ell^2$ is a Hilbert space, with $\ip{x}{y} = \sum_n x_n y_n$, so it is also an inner product space, a Banach space, a normed space, and a metric space.
---
