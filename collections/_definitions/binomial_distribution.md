---
published: false
title: Binomial Distribution
term: binomial distribution
applies_to: discrete random variables
levels:
  high-school:
    text: |-
      Consider $n$ independent trials, each of which succeeds with [probability](/dictionary/definitions/probability) $p$.
      The number $X$ of successes has a _binomial distribution_ with parameters $n$ and $p$:

      $$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k} \quad \text{for } k = 0, 1, \dots, n.$$
    figure:
      widget: discrete-distribution
      params:
        dist: binomial
        n: 10
        p: 0.3
        k: 3
      caption: |-
        The probabilities $P(X = k)$ of a binomial distribution. Click a bar to choose $k$.
properties:
  - |-
    A binomial random variable is the sum of $n$ independent [Bernoulli](/dictionary/definitions/bernoulli-distribution) [random variables](/dictionary/definitions/random-variable), so it has [mean](/dictionary/definitions/expected-value) $n p$ and [variance](/dictionary/definitions/variance) $n p (1 - p)$.
  - |-
    For large $n$, the binomial distribution is approximately [normal](/dictionary/definitions/normal-distribution), and for large $n$ and small $p$, the binomial distribution is approximately [Poisson](/dictionary/definitions/poisson-distribution) with mean $n p$.
---
