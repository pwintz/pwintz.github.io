---
published: false
title: Probability Density Function
term: probability density
applies_to: continuous random variables
synonyms: [probability density function, PDF, density]
levels:
  undergraduate:
    text: |-
      Consider a [random variable](/dictionary/definitions/random-variable) $X$ with real values.
      A function $f \geq 0$ is a _probability density_ of $X$ if probabilities are areas under the graph of $f$:

      $$P(a \leq X \leq b) = \int_a^b f(x) \dx \quad \text{for all } a \leq b.$$
    figure:
      widget: density
      params: { mode: interval }
      caption: |-
        The density $f$ of a standard normal random variable $X$, and the probability $P(a \le X \le b)$ as the area under $f$ from $a$ to $b$. Drag $a$ and $b$.
properties:
  - |-
    The integral of every probability density $f(x)$ over its domain is 1:

    $$\int_{-\infty}^\infty f(x) \dx = 1.$$
  - |-
    A density can be greater than $1$: the [uniform distribution](/dictionary/definitions/uniform-distribution) on $[0, \frac{1}{2}]$ has density $2$.
    The value $f(x)$ is not a [probability](/dictionary/definitions/probability); only integrals of $f$ are.
  - |-
    For a [continuous](/dictionary/definitions/continuous) [random variable](/dictionary/definitions/random-variable), any individual value has [probability](/dictionary/definitions/probability) $0$.
---
