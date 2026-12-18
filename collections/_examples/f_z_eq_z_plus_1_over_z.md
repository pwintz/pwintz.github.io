---
published: false
title: 'The function $f(z) = z + 1/z$'
level: undergraduate
description: >-
  A function of a complex variable $z$, analytic at every $z \neq 0$, whose values on the unit circle are $f(e^{i \theta}) = 2 \cos \theta$.
values:
  laurent_series: '$f(z) = z + z^{-1}$ for every $z \neq 0$'
  fourier_series: '$f(e^{i \theta}) = e^{i \theta} + e^{-i \theta}$'
why:
  laurent_series: >-
    The Laurent series of $f(z) = z + 1/z$ about $0$ in the annulus $0 < \abs{z} < \infty$ is $z + z^{-1}$ itself, with $a_1 = a_{-1} = 1$ and every other coefficient $0$, because $f$ is already a sum of powers of $z$ and the coefficients of a Laurent series are unique.
  fourier_series: >-
    The Fourier series of $\theta \mapsto f(e^{i \theta}) = 2 \cos \theta$, for $f(z) = z + 1/z$, is $e^{i \theta} + e^{-i \theta}$, with $c_1 = c_{-1} = 1$, because $2 \cos \theta = e^{i \theta} + e^{-i \theta}$.
---
