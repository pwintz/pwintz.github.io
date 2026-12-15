---
published: false
title: Standard Deviation
term: standard deviation
applies_to: random variables and data
levels:
  high-school:
    text: |-
      Consider data, or a [random variable](/dictionary/definitions/random-variable).
      The _standard deviation_ $\sigma$ is the square root of the [variance](/dictionary/definitions/variance):

      $$\sigma = \sqrt{\operatorname{Var}}.$$

      The standard deviation measures how far values typically are from the mean, o the same units as the data.
    figure:
      widget: data-summary
      params:
        data: [2, 4, 4, 4, 5, 5, 7, 9]
        show: [mean, variance, standard_deviation]
      caption: |-
        The calculation of the mean $\bar{x}$, the variance $\operatorname{Var}$, and the standard deviation $\sigma$.
  undergraduate:
    context: random variables
    text: |-
      Consider a [random variable](/dictionary/definitions/random-variable) $X$ with a finite [expected value](/dictionary/definitions/expected-value) $\mu = \mathbb{E}[X]$ and a finite [variance](/dictionary/definitions/variance).
      The _standard deviation_ of $X$ is

      $$\sigma = \sqrt{\mathbb{E}[(X - \mu)^2]}.$$
properties:
  - |-
    The standard deviation has the same units as the data, unlike the variance, whose units are squared.
  - |-
    Scaling a random variable scales its standard deviation by the absolute value of the factor, and shifting the random variable does not change its standard deviation: $\sigma_{a X + b} = \abs{a} \sigma_X$.
  - |-
    For a normal distribution, about $68\%$ of the values lie within one standard deviation of the mean, about $95\%$ within two, and about $99.7\%$ within three.
  - |-
    (Chebyshev's inequality.)
    For every random variable with a finite variance and every $k > 0$, the probability of a value more than $k$ standard deviations from the mean is at most $1 / k^2$:

    $$P(\abs{X - \mu} \geq k \sigma) \leq \frac{1}{k^2}.$$
  - |-
    The standard deviation of a sample, $s$, uses the [sample variance](/dictionary/definitions/sample-variance), which divides by $n - 1$ instead of $n$.
---
