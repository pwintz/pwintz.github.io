---
published: false
title: Conditional Probability Distribution
term: conditional probability distribution
applies_to: pairs of random variables
synonyms: [conditional distribution]
levels:
  undergraduate:
    text: |-
      Consider two [random variables](/dictionary/definitions/random-variable) $X$ and $Y$ and a value $y$ of $Y$.
      The _conditional probability distribution_ of $X$ given $Y = y$ is the [probability distribution](/dictionary/definitions/probability-distribution) of $X$ when $Y = y$ is known.

      If $X$ and $Y$ are discrete and $P(Y = y) > 0$, then the conditional distribution is given by the [probability mass function](/dictionary/definitions/probability-mass-function)

      $$p_{X \mid Y}(x \mid y) = \frac{P(X = x, Y = y)}{P(Y = y)}.$$

      If $X$ and $Y$ have the joint [probability density](/dictionary/definitions/probability-density) $f_{X, Y}$ and $f_Y(y) > 0$, then the conditional distribution is given by the density

      $$f_{X \mid Y}(x \mid y) = \frac{f_{X, Y}(x, y)}{f_Y(y)}.$$
properties:
  - |-
    For each value $y$, the conditional distribution of $X$ given $Y = y$ is a [probability distribution](/dictionary/definitions/probability-distribution) of $X$.
  - |-
    The joint density is the product of a conditional density and a marginal density: $f_{X, Y}(x, y) = f_{X \mid Y}(x \mid y) \, f_Y(y)$.
  - |-
    The [random variables](/dictionary/definitions/random-variable) $X$ and $Y$ are [independent](/dictionary/definitions/statistical-independence) if and only if the conditional distribution of $X$ given $Y = y$ is the distribution of $X$ for every $y$.
  - |-
    The mean of the conditional distribution of $X$ given $Y = y$ is the conditional expectation $\mathbb{E}[X \mid Y = y]$.
---
### Conditional distributions and conditional probability

The discrete formula is the [conditional probability](/dictionary/definitions/conditional-probability) $P(A \mid B) = P(A \cap B)/P(B)$ applied to the [events](/dictionary/definitions/event) $A = \setdef{X = x}$ and $B = \setdef{Y = y}$, for every $x$ at once.
For continuous random variables, $P(Y = y) = 0$ for every $y$, so the conditional probability formula cannot be used directly, and the density formula takes its place.

### Bayes' rule

Bayes' rule computes one conditional distribution from the other:

$$f_{Y \mid X}(y \mid x) = \frac{f_{X \mid Y}(x \mid y) \, f_Y(y)}{f_X(x)}.$$

In Bayesian statistics, the [prior](/dictionary/definitions/prior) is the distribution of a [parameter](/dictionary/definitions/parameter-of-distribution) $Y$, the [likelihood](/dictionary/definitions/likelihood) comes from the conditional distribution of the data $X$ given $Y$, and the [posterior](/dictionary/definitions/posterior) is the conditional distribution of $Y$ given the observed data.
