---
# TODO: Separate into high school and undergraduate level. 
# - For the high school level, show an animated figure that shows how the possoin distribution matches the histogrpm of how many independent events happen in a fixed unit of time.
# - I imagine having dots coming down a pipeline with random spacing. Then we split them into different bin sizes and make a histrogram for the amount of dots in each bin. The bin widths is a slider, as is \lambda.
# - For the undergraduate level, add a text summary of the shown data. Like, for k=2: "The probability of the even happening twice in the unit of time is P(X = 2) = 12%."
# - Reset to published:false when you make these changes.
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
