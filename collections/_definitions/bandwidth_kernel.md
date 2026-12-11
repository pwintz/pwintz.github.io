---
published: false
title: Bandwidth (Kernel Smoothing)
term: bandwidth (kernel smoothing)
applies_to: kernel density estimates
synonyms: [smoothing parameter, '$h$']
levels:
  undergraduate:
    context: statistics
    text: |-
      Consider data $x_1, \ldots, x_n$, a [probability density](/dictionary/definitions/probability-density) $K$ that is symmetric about $0$, called the kernel, such as the standard normal density, and a number $h > 0$.
      The kernel density estimate of the data is

      $$\hat{f}_h(x) = \frac{1}{n h} \sum_{i = 1}^{n} K\left(\frac{x - x_i}{h}\right),$$

      a sum of $n$ bumps, one centered at each data point, and $h$ is its _bandwidth_, the width of each bump.
properties:
  - |-
    A small bandwidth gives a spiky estimate that follows the data's noise, and a large bandwidth gives a smooth estimate that can hide real features of the data, such as two peaks.
  - |-
    (Silverman's rule of thumb.)
    For a normal kernel, a common choice is $h = 1.06 \, \hat{\sigma} \, n^{-1/5}$, where $\hat{\sigma}$ is the sample [standard deviation](/dictionary/definitions/standard-deviation).
---
Despite the name, a larger kernel bandwidth $h$ smooths more, which in signal-processing terms passes a narrower band of frequencies: the kernel density estimate is the data convolved with a bump of width $h$, which is a [low-pass filter](/dictionary/definitions/low-pass-filter).
