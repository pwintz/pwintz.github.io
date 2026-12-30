---
published: false
title: 'Averages of independent values from a Pareto distribution that has infinite variance'
level: undergraduate
description: |-
  Consider independent random variables $X_1, X_2, \dots$ that have the Pareto distribution whose probability density function is

  $$f(x) = \begin{cases} \frac{3}{2} x^{-5/2} & \text{if } x \geq 1, \\ 0 & \text{if } x < 1. \end{cases}$$

  Let $\bar{X}_n$ be the average of $X_1, \dots, X_n$.
values:
  expected_value: '$\mathbb{E}[X_1] = 3$'
  variance: '$\operatorname{Var}(X_1) = \infty$'
  law_of_large_numbers: '$\bar{X}_n$ converges to $3$'
  central_limit_theorem: 'Does not apply'
why:
  expected_value: |-
    The expected value of the Pareto distribution is

    $$\begin{aligned} \mathbb{E}[X_1] &= \int_1^{\infty} x \Bigl(\frac{3}{2} x^{-5/2}\Bigr) \dx \\ &= \frac{3}{2} \int_1^{\infty} x^{-3/2} \dx = 3. \end{aligned}$$
  variance: |-
    The variance of the Pareto distribution is infinite, because

    $$\begin{aligned} \mathbb{E}[X_1^2] &= \int_1^{\infty} x^2 \Bigl(\frac{3}{2} x^{-5/2}\Bigr) \dx \\ &= \frac{3}{2} \int_1^{\infty} x^{-1/2} \dx = \infty. \end{aligned}$$
  law_of_large_numbers: >-
    The law of large numbers requires only a finite expected value, and the expected value of the Pareto distribution is $3$.
  central_limit_theorem: >-
    The central limit theorem requires a finite variance, but the variance of the Pareto distribution is infinite.
---
### How quickly the averages converge

If the variance were finite, then the typical size of the difference $\bar{X}_n - 3$ would be proportional to $1/\sqrt{n}$, by the [central limit theorem](/dictionary/definitions/central-limit-theorem).
For this Pareto distribution, the typical size is proportional to $1/\sqrt[3]{n}$, which decreases more slowly.

The scaled difference $\sqrt[3]{n} \, (\bar{X}_n - 3)$ [converges in distribution](/dictionary/definitions/convergence-in-distribution), but the limit is not a [normal distribution](/dictionary/definitions/normal-distribution).
The limit is a skewed distribution that belongs to the family of _stable distributions_.
