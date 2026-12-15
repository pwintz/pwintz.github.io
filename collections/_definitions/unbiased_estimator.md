---
title: Unbiased Estimator
term: unbiased estimator
applies_to: estimators
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   An [estimator](/dictionary/definitions/estimator) guesses an unknown number, such as the average height of the people in a country, from a [random sample](/dictionary/definitions/random-sample), such as the heights of a few hundred of those people.
#   Because the sample is random, the guess changes from sample to sample.
#   Some estimators are systematically off: the average of their guesses over all possible samples, which is their [expected value](/dictionary/definitions/expected-value), is not the true value.
#   Unbiased estimators are the estimators without this systematic error.
levels:
  undergraduate:
    context: statistics
    text: |-
      Consider an unknown [parameter](/dictionary/definitions/parameter-of-distribution) $\theta$ of a [distribution](/dictionary/definitions/probability-distribution), and an [estimator](/dictionary/definitions/estimator) $\hat{\theta}$ of $\theta$, computed from a [random sample](/dictionary/definitions/random-sample) from the distribution.
      The estimator $\hat{\theta}$ is _unbiased_ if its [expected value](/dictionary/definitions/expected-value) is the true value of the parameter, for every possible value of $\theta$:

      $$\mathbb{E}[\hat{\theta}] = \theta.$$
properties:
  - |-
    The sample mean is an unbiased estimator of the mean of a distribution.
  - |-
    The [sample variance](/dictionary/definitions/sample-variance), which divides by $n - 1$, is an unbiased estimator of the variance, but the variance of the sample, which divides by $n$, is biased: its expected value is $\frac{n - 1}{n} \sigma^2$.
  - |-
    The difference $\mathbb{E}[\hat{\theta}] - \theta$ is the _bias_ of $\hat{\theta}$.
    An unbiased estimator can still be inaccurate, if its variance is large.
---
