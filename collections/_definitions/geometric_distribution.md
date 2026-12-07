---
published: false
title: Geometric Distribution
term: geometric distribution
applies_to: random variables
levels:
  high-school:
    text: |-
      Consider a sequence of independent trials, each of which succeeds with [probability](/dictionary/definitions/probability) $p$.
      The number $N$ of trials up to and including the first success has a _geometric distribution_ with parameter $p$:

      $$P(N = k) = (1 - p)^{k - 1} p \quad \text{for } k = 1, 2, 3, \dots.$$
    figure:
      widget: discrete-distribution
      params:
        dist: geometric
        p: 0.3
        k: 3
      caption: |-
        The probabilities $P(N = k)$ of a geometric distribution. Click a bar to choose $k$.
properties:
  - |-
    A geometric [random variable](/dictionary/definitions/random-variable) with parameter $p$ has [mean](/dictionary/definitions/expected-value) $1 / p$.
  - |-
    Some authors instead count the failures before the first success, which takes values $0, 1, 2, \dots$ and has mean $(1 - p) / p$.
  - |-
    The geometric distribution is memoryless: $P(N > j + k \mid N > j) = P(N > k)$.
  - |-
    The geometric distribution is the discrete counterpart of the [exponential distribution](/dictionary/definitions/exponential-distribution).

---
