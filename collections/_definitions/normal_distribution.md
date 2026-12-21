---
# TODO (Claude):
# - The high school version should not show the integral or probability distribution. Instead, based on the mean and variance sliders, it should show a random sample of points that are nomrally distributed.
title: Normal Distribution
term: normal distribution
applies_to: random variables
synonyms: [Gaussian distribution, bell curve]
levels:
  high-school:
    text: |-
      A [random variable](/dictionary/definitions/random-variable) has a _normal distribution_ if its values cluster symmetrically around a [mean](/dictionary/definitions/expected-value) $\mu$, following a bell-shaped curve whose width is set by the [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$.
    figure:
      widget: density
      params: { mode: interval, parameters: true }
      caption: |-
        The density $f$ of the normal distribution with mean $\mu$ and standard deviation $\sigma$, and the probability $P(a \le X \le b)$ as the area under $f$ from $a$ to $b$.
        Drag $a$ and $b$.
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
    By the central limit theorem, the sum of many [independent random variables](/dictionary/definitions/statistical-independence) with finite [variance](/dictionary/definitions/variance) is approximately normal, which is why measurement errors are often modeled as normal.
  - |-
    About $68\%$ of the [probability](/dictionary/definitions/probability) of a normal distribution lies within one [standard deviation](/dictionary/definitions/standard-deviation) of the mean, and about $95\%$ lies within two.
---
