---
published: false
title: 'The function $f(z) = e^{1/z}$'
level: undergraduate
description: >-
  A function of a complex variable $z$, analytic at every $z \neq 0$, with an essential singularity at $0$.
values:
  laurent_series: '$e^{1/z} = \sum_{n = 0}^{\infty} z^{-n} / n!$ for every $z \neq 0$'
  fourier_series: '$f(e^{i \theta}) = \sum_{n = 0}^{\infty} e^{-i n \theta} / n!$'
why:
  laurent_series: >-
    The Laurent series of $f(z) = e^{1/z}$ about $0$ comes from substituting $w = 1/z$ into the Taylor series $e^w = \sum_{n = 0}^{\infty} w^n / n!$, which converges for every $w$.
    Its infinitely many terms with negative powers of $z$ make $0$ an essential singularity of $f$.
  fourier_series: >-
    The Fourier series of $\theta \mapsto f(e^{i \theta})$, for $f(z) = e^{1/z}$, is $\sum_{n = 0}^{\infty} e^{-i n \theta} / n!$, because substituting $z = e^{i \theta}$ into the Laurent series of $f$ turns $z^{-n}$ into $e^{-i n \theta}$.
    Its coefficients $c_{-n} = 1/n!$ decay faster than every exponential.
---
