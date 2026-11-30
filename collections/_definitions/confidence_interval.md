---
published: false
title: Confidence Interval
term: confidence interval
applies_to: estimates of unknown quantities
levels:
  high-school:
    text: |-
      Consider an unknown quantity, such as the average height of all of the adults in a country, and a random sample, such as the heights of $100$ adults chosen at random.
      A $95\%$ _confidence interval_ for the quantity is a range of values computed from the sample by a method that, for $95\%$ of the possible samples, gives a range that contains the true value of the quantity.
  undergraduate:
    context: frequentist statistics
    text: |-
      Consider a random sample $X_1, \dots, X_n$ from a distribution with an unknown parameter $\theta$, and a number $\gamma$ between $0$ and $1$, such as $0.95$.
      A _confidence interval_ for $\theta$ with confidence level $\gamma$ is a random interval $[L, U]$, whose endpoints are functions of the sample, such that, for every possible value of $\theta$,

      $$P(L \leq \theta \leq U) = \gamma.$$
properties:
  - |-
    If the sample comes from a [normal distribution](/dictionary/definitions/normal-distribution) with a known [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$, then a $95\%$ confidence interval for the mean $\mu$ is

    $$\bar{X} \pm 1.96 \frac{\sigma}{\sqrt{n}},$$

    where $\bar{X}$ is the sample mean.
    With an unknown $\sigma$, the sample standard deviation $s$ replaces $\sigma$, and a quantile of the $t$-distribution replaces $1.96$.
  - |-
    The width of a confidence interval for a mean shrinks in proportion to $1 / \sqrt{n}$ as the sample size $n$ grows.
  - |-
    The confidence level describes the method, not one computed interval: once the interval is computed from data, such as $[168.0, 172.0]$, the interval either contains $\theta$ or does not.
---
A Bayesian _credible interval_ is an interval that contains $\theta$ with [probability](/dictionary/definitions/probability) $0.95$ under the [posterior distribution](/dictionary/definitions/posterior), which is a statement about $\theta$ given the data.
A confidence interval is often misread as a credible interval.
