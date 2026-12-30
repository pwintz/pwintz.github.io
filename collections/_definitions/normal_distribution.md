---
title: Normal Distribution
term: normal distribution
applies_to: random variables
synonyms: [Gaussian distribution, bell curve]
levels:
  high-school:
    text: |-
      A [random variable](/dictionary/definitions/random-variable) has a _normal distribution_ if its values cluster symmetrically around a [mean](/dictionary/definitions/expected-value) $\mu$, following a bell-shaped curve whose width is set by the [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$.
    figure:
      widget: normal-sample
      aspect: 16 / 9
      alt: "A random sample of 300 values of a normally distributed quantity, drawn as dots along a number line: they crowd around the mean μ, marked by a line, and thin out symmetrically on both sides, with most of them between μ − σ and μ + σ, marked by a bracket. Sliders set the mean μ and the standard deviation σ, which move and stretch the sample, and a button draws a new sample."
  undergraduate:
    text: |-
      A [random variable](/dictionary/definitions/random-variable) $X$ has a _normal distribution_ with [mean](/dictionary/definitions/expected-value) $\mu$ and [variance](/dictionary/definitions/variance) $\sigma^2 > 0$, written $X \sim \mathcal{N}(\mu, \sigma^2)$, if $X$ has the [probability density](/dictionary/definitions/probability-density)

      $$f(x) = \frac{1}{\sqrt{2 \pi \sigma^2}} \exp\left(-\frac{(x - \mu)^2}{2 \sigma^2}\right).$$
    figure:
      widget: density
      params: { mode: interval, parameters: true }
      caption: |-
        The density $f$ of the normal distribution with mean $\mu$ and standard deviation $\sigma$, and the probability $P(a \le X \le b)$ as the area under $f$ from $a$ to $b$.
        Drag $a$ and $b$.
properties:
  - |-
    By the [central limit theorem](/dictionary/definitions/central-limit-theorem), the sum of many [independent random variables](/dictionary/definitions/statistical-independence) with finite [variance](/dictionary/definitions/variance) is approximately normal, which is why measurement errors are often modeled as normal.
  - |-
    About $68\%$ of the [probability](/dictionary/definitions/probability) of a normal distribution lies within one [standard deviation](/dictionary/definitions/standard-deviation) of the mean, and about $95\%$ lies within two.
---
