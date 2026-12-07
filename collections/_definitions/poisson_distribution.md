---
published: false
title: Poisson Distribution
term: Poisson distribution
applies_to: random variables
levels:
  high-school:
    text: |-
      Consider events that happen independently of each other at an average rate of $\lambda$ per unit of time, such as customers arriving at a shop.
      The number $X$ of events in one unit of time has a _Poisson distribution_ with [mean](/dictionary/definitions/expected-value) $\lambda$:

      $$P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!} \quad \text{for } k = 0, 1, 2, \dots.$$
    figure:
      widget: discrete-distribution
      params:
        dist: poisson
        lambda: 2
        k: 3
      caption: |-
        The probabilities $P(X = k)$ of a Poisson distribution. Click a bar to choose $k$.
properties:
  - |-
    A Poisson [random variable](/dictionary/definitions/random-variable) with mean $\lambda$ also has [variance](/dictionary/definitions/variance) $\lambda$.
  - |-
    The Poisson distribution is the limit of the [binomial distribution](/dictionary/definitions/binomial-distribution) with parameters $n$ and $\lambda / n$ as $n \to \infty$.
---
