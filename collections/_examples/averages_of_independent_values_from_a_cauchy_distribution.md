---
published: false
title: 'Averages of independent values from the Cauchy distribution'
level: undergraduate
description: |-
  Consider independent random variables $X_1, X_2, \dots$ that have the Cauchy distribution, whose probability density function is

  $$f(x) = \frac{1}{\pi (1 + x^2)}.$$

  Let $\bar{X}_n$ be the average of $X_1, \dots, X_n$.
values:
  expected_value: 'Undefined'
  law_of_large_numbers: 'Does not apply'
  central_limit_theorem: 'Does not apply'
why:
  expected_value: |-
    The Cauchy distribution has no expected value, because its values far from $0$ are too likely:

    $$\int_{-\infty}^{\infty} \abs{x} f(x) \dx = \infty.$$
  law_of_large_numbers: >-
    The law of large numbers requires a finite expected value, but the Cauchy distribution has no expected value.
    For every $n$, the average $\bar{X}_n$ has the same Cauchy distribution as the single value $X_1$, so the averages do not approach a number as $n$ grows.
  central_limit_theorem: >-
    The central limit theorem requires a finite variance, but the Cauchy distribution has no expected value, so it has no variance.
    For every $n$, the average $\bar{X}_n$ has a Cauchy distribution, so its distribution does not approach a normal distribution as $n$ grows.
---
### Why every average has the same distribution

The [characteristic function](/dictionary/definitions/characteristic-function-probability) of $X_1$ is $\varphi(t) = e^{-\abs{t}}$.
Because $X_1, \dots, X_n$ are independent, the characteristic function of $\bar{X}_n$ is

$$\varphi(t/n)^n = \bigl(e^{-\abs{t}/n}\bigr)^n = e^{-\abs{t}} = \varphi(t),$$

so $\bar{X}_n$ has the same distribution as $X_1$.

The averages do not settle down, because the typical size of the value farthest from $0$ among $X_1, \dots, X_n$ is proportional to $n$, so this single value changes the average even if $n$ is large.
