---
title: Bernoulli Distribution
term: Bernoulli distribution
applies_to: random variables
levels:
  high-school:
    text: |-
      Consider a random experiment that either succeeds or fails, such as a coin flip that succeeds if the coin lands heads.
      A [random variable](/dictionary/definitions/random-variable) $X$ that equals $1$ for success and $0$ for failure has a _Bernoulli distribution_ with success [probability](/dictionary/definitions/probability) $p$ if

      $$P(X = 1) = p \quad \text{and} \quad P(X = 0) = 1 - p.$$
    figure:
      widget: discrete-distribution
      params:
        dist: bernoulli
        p: 0.3
        k: 1
      caption: |-
        The probabilities $P(X = 0)$ and $P(X = 1)$ of a Bernoulli distribution. Click a bar to choose it.
properties:
  - |-
    A Bernoulli [random variable](/dictionary/definitions/random-variable) $X$ with success [probability](/dictionary/definitions/probability) $p$ has [mean](/dictionary/definitions/expected-value) $p$, because $X$ equals $1$ with probability $p$ and $0$ with probability $1 - p$:

    $$\mathbb{E}[X] = (1)(p) + (0)(1 - p) = p.$$
  - |-
    A Bernoulli [random variable](/dictionary/definitions/random-variable) $X$ with success [probability](/dictionary/definitions/probability) $p$ has [variance](/dictionary/definitions/variance) $p (1 - p)$, because its mean is $p$, so

    $$
    \begin{aligned}
    \operatorname{Var}(X) &= \mathbb{E}[(X - p)^2] \\
    &= (1 - p)^2 \, p + (0 - p)^2 \, (1 - p) \\
    &= p (1 - p) \bigl((1 - p) + p\bigr) \\
    &= p (1 - p).
    \end{aligned}
    $$
---
