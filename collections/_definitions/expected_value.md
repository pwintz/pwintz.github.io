---
title: Expected Value
term: expected value
applies_to: random variables
synonyms: [expectation, "$\\mathbb{E}[X]$", population mean]
levels:
  high-school:
    text: |-
      Consider a random quantity with several possible values, each with a [probability](/dictionary/definitions/probability).
      The _expected value_ of the quantity is its long-run average: the average of its possible values, weighted by how likely each one is.
    # TODO (Claude): 
    # - Show the value of E[X] in the label. Make the value green in both places
    # - Make the white background behind labels stronger so that the label can be seen clearly in front of dark backgrounds.
    figure:
      widget: expected-value-bars
      aspect: 4 / 3
      params:
        values: [1, 2, 3, 4, 5, 6]
        probabilities: [0.05, 0.1, 0.2, 0.3, 0.25, 0.1]
      alt: "Bars of the probabilities P(X = k) of a random quantity X with the values 1 to 6, a line at the expected value E[X] where the bars would balance, and a table of the values and probabilities with the calculation E[X] = 1(0.05) + 2(0.10) + … + 6(0.10) = 3.90. The reader drags the bars up and down; the other bars shrink or grow so that the probabilities still add up to 1, and the expected value moves with them."
  undergraduate:
    context: probability
    text: |-
      Consider a [random variable](/dictionary/definitions/random-variable) $X$. 
      
      If $X$ is a discrete random variable, then the _expected value_ of $X$ is

      $$\mathbb{E}[X] = \sum_x x P(X = x).$$

      If $X$ is a continuous random variable with a [density](/dictionary/definitions/probability-density) $f$, then the _expected value_ of $X$ is

      $$\mathbb{E}[X] = \int x f(x) \dx$$
    figure:
      widget: expected-value-density
      aspect: 1 / 1
      alt: "Above, a probability density f on the interval [0, 4], whose area is 1, with a line at its expected value E[X], where it would balance. Below, the graph of x f(x), whose area is E[X] = ∫ x f(x) dx. The reader drags the curve f up and down at the whole numbers; the rest of f moves so that its area stays 1, and E[X] changes with it."
properties:
  - |-
    The expected average of a random variable is a [weighted average](/dictionary/definitions/weighted-average) of the possible values, where each value is weighted by its probability.

  # TODO (Claude): Link mean, independent, and samples.
  - |-
    By the law of large numbers, the mean of many independent samples approaches the expected value.

  # TODO (Claude): Link linear.
  - |-
    Expected value is linear: 
    
    $$\mathbb{E}[a X + b Y] = a \mathbb{E}[X] + b \mathbb{E}[Y].$$

---
The expected value is a property of a [probability distribution](/dictionary/definitions/probability-distribution), while the [mean](arithmetic-mean) of a data set is a property of the data.
