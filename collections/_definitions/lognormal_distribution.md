---
published: false
title: Lognormal Distribution
term: lognormal distribution
applies_to: random variables
synonyms: [log-normal distribution]
levels:
  undergraduate:
    context: probability
    text: |-
      A positive [random variable](/dictionary/definitions/random-variable) $Y$ has a _lognormal distribution_ with [parameters](/dictionary/definitions/parameter-of-distribution) $\mu$ and $\sigma^2 > 0$ if its logarithm has a [normal distribution](/dictionary/definitions/normal-distribution) with [mean](/dictionary/definitions/expected-value) $\mu$ and [variance](/dictionary/definitions/variance) $\sigma^2$:

      $$\ln Y \sim \mathcal{N}(\mu, \sigma^2).$$
properties:
  - |-
    If $X \sim \mathcal{N}(\mu, \sigma^2)$, then $e^X$ has a lognormal distribution with [parameters](/dictionary/definitions/parameter-of-distribution) $\mu$ and $\sigma^2$.
  - |-
    The [expected value](/dictionary/definitions/expected-value) of a lognormal [random variable](/dictionary/definitions/random-variable) with [parameters](/dictionary/definitions/parameter-of-distribution) $\mu$ and $\sigma^2$ is $e^{\mu + \sigma^2 / 2}$.
  - |-
    The product of independent lognormal [random variables](/dictionary/definitions/random-variable) has a lognormal distribution.
---
