---
title: Variance
term: variance
applies_to: random variables and data
levels:
  high-school:
    text: |-
      Consider data $x_1, \dots, x_n$ with [mean](/dictionary/definitions/arithmetic-mean) $\bar{x}$.
      The _variance_ of the data is the mean of the squared distances from the mean:

      $$\operatorname{Var} = \frac{1}{n} \sum_{i = 1}^{n} (x_i - \bar{x})^2.$$
    figure:
      widget: data-summary
      params:
        data: [2, 4, 9]
        show: [mean, variance]
        colors: true
      caption: |-
        The calculation of the mean $\bar{x}$ and the variance $\operatorname{Var}$.
  undergraduate:
    text: |-
      Consider a [random variable](/dictionary/definitions/random-variable) $X$ with [expected value](/dictionary/definitions/expected-value) $\mu = \mathbb{E}[X]$.
      The _variance_ of $X$ is

      $$\operatorname{Var}(X) = \mathbb{E}[(X - \mu)^2].$$
properties:
  - |-
    The variance is in squared units: if $X$ is in meters, $\operatorname{Var}(X)$ is in square meters.
  - |-
    The high-school formula, which divides by $n$, gives the variance of the data themselves, such as the variance of a whole population.
    If the data are a random sample from a larger population, then the [sample variance](/dictionary/definitions/sample-variance), which divides by $n - 1$ instead of $n$, gives a better estimate of the population variance.
---
