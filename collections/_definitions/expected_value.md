---
published: false
title: Expected Value
term: expected value
applies_to: random variables
synonyms: [expectation, "$\\mathbb{E}[X]$", population mean]
levels:
  high-school:
    text: |-
      Consider a random quantity with several possible values, each with a [probability](/dictionary/definitions/probability).
      The _expected value_ of the quantity is its long-run average: the average of its possible values, weighted by how likely each one is.
    figure:
      widget: discrete-distribution
      params:
        dist: binomial
        n: 10
        p: 0.3
        k: 3
        mean: true
      caption: |-
        The probabilities $P(X = k)$ of a binomial random variable $X$, and its expected value $\mathbb{E}[X]$.
  undergraduate:
    context: probability
    text: |-
      Consider a [random variable](/dictionary/definitions/random-variable) $X$. 
      
      If $X$ is a discrete random variable, then the _expected value_ of $X$ is

      $$\mathbb{E}[X] = \sum_x x P(X = x).$$

      If $X$ is a continuous random variable with a [density](/dictionary/definitions/probability-density) $f$, then the _expected value_ of $X$ is

      $$\mathbb{E}[X] = \int x f(x) \dx$$
    figure:
      widget: weighted-average
      params:
        mode: expected
        values: [1, 2, 3, 4, 5, 6]
        weights: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6]
      caption: |-
        The calculation of the expected value of a discrete random variable $X$.

properties:
  - |-
    The expected average of a random variable is a [weighted average](/dictionary/definitions/weighted-average) of the possible values, where each value is weighted by its probability.

  - |-
    By the law of large numbers, the mean of many independent samples approaches the expected value.

  - |-
    Expected value is linear: 
    
    $$\mathbb{E}[a X + b Y] = a \mathbb{E}[X] + b \mathbb{E}[Y].$$

---
The expected value is a property of a [probability distribution](/dictionary/definitions/probability-distribution), while the [mean](arithmetic-mean) of a data set is a property of the data.
