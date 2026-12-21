---
title: Poisson Distribution
term: Poisson distribution
applies_to: random variables
levels:
  high-school:
    text: |-
      Consider events that happen independently of each other at an average rate of $\lambda$ per unit of time, such as customers arriving at a shop.
      The number $X$ of events in one unit of time has a _Poisson distribution_ with [mean](/dictionary/definitions/expected-value) $\lambda$, which gives the [probability](/dictionary/definitions/probability) of each count $k$:

      $$P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!} \quad \text{for } k = 0, 1, 2, \dots.$$

      The number of events in a length of time $w$ has a Poisson distribution with mean $\lambda w$.
    figure:
      widget: poisson-arrivals
      aspect: 4 / 3.2
      alt: "An animation of events that happen at random times at an average rate of λ per unit of time, flowing as dots along a pipe that is cut into bins of width w, with the number of events in each bin. As each bin leaves the pipe, its count is added to a histogram of the fraction of the bins with each count k, beside the Poisson probabilities P(X = k) with mean λw, which the histogram approaches as more bins are counted. Sliders set λ and w, a button counts 100 more bins at once, and a box gives the mean λw and the number of bins counted."
  undergraduate:
    context: probability
    text: |-
      Consider a number $\lambda > 0$.
      A [random variable](/dictionary/definitions/random-variable) $X$ with values in $\setdef{0, 1, 2, \dots}$ has the _Poisson distribution_ with mean $\lambda$ if

      $$P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!} \quad \text{for } k = 0, 1, 2, \dots.$$
    figure:
      widget: discrete-distribution
      params:
        dist: poisson
        lambda: 2
        k: 2
        summary: true
      alt: "The probabilities P(X = k) of a Poisson distribution with mean λ, as bars. A slider sets λ, and the reader clicks a bar to choose k; a box works out P(X = k) from the formula, and a sentence says what it means, such as the probability that the event happens twice in one unit of time."
properties:
  - |-
    A Poisson [random variable](/dictionary/definitions/random-variable) with mean $\lambda$ also has [variance](/dictionary/definitions/variance) $\lambda$.
  - |-
    The Poisson distribution is the limit of the [binomial distribution](/dictionary/definitions/binomial-distribution) with [parameters](/dictionary/definitions/parameter-of-distribution) $n$ and $\lambda / n$ as $n \to \infty$.
---
<!-- TODO (claude): Add derivation of the mean and variance.  -->