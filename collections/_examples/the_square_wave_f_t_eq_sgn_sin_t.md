---
published: false
title: 'The square wave $f(t) = \operatorname{sgn}(\sin t)$'
level: undergraduate
description: >-
  A periodic signal with period $2 \pi$ that is $1$ when $\sin t > 0$, $-1$ when $\sin t < 0$, and $0$ when $\sin t = 0$.
figure:
  widget: function-plot
  aspect: 5 / 2
  params:
    x: [-7, 7]
    y: [-1.5, 1.5]
    var: t
    curves:
      - { f: "sign(sin(t))", key: "f(t)" }
      - { f: "(4/pi)(sin(t) + sin(3t)/3 + sin(5t)/5 + sin(7t)/7 + sin(9t)/9)", key: "\\text{five terms of the Fourier series}" }
  alt: "The square wave, which jumps between 1 and −1 at every multiple of π, and the sum of the first five terms of its Fourier series, which wiggles around the square wave and overshoots near each jump."
is: [odd_function]
values:
  fourier_series: '$f(t) = (4/\pi) \bigl( \sin t + \sin(3t)/3 + \sin(5t)/5 + \cdots \bigr)$'
  fourier_transform: 'Undefined'
  laurent_series: 'None'
why:
  odd_function: >-
    The square wave $f(t) = \operatorname{sgn}(\sin t)$ is odd, because $\sin(-t) = -\sin t$ and $\operatorname{sgn}(-y) = -\operatorname{sgn}(y)$, so $f(-t) = -f(t)$ for every real number $t$.
  fourier_series: |-
    The Fourier series of the square wave $f(t) = \operatorname{sgn}(\sin t)$ has only sine terms with odd frequencies, because $f$ is odd and $f(t + \pi) = -f(t)$.
    For a positive integer $n$, the sine coefficient is

    $$b_n = \frac{2}{2 \pi} \int_0^{2 \pi} f(t) \sin(n t) \dt = \frac{2}{\pi} \int_0^{\pi} \sin(n t) \dt = \frac{2 (1 - \cos(n \pi))}{n \pi},$$

    which is $4/(n \pi)$ for odd $n$ and $0$ for even $n$.
  fourier_transform: >-
    The Fourier transform of the square wave $f(t) = \operatorname{sgn}(\sin t)$ is undefined, because $\abs{f(t)} = 1$ for almost every $t$, so $\int_{-\infty}^{\infty} \abs{f(t)} \dt$ is infinite and the integral that defines $\hat{f}$ diverges.
  laurent_series: >-
    The square wave $\operatorname{sgn}(\sin \theta)$ has no Laurent series, because it is not $f(e^{i \theta})$ for a function $f$ that is analytic on an annulus around the unit circle.
    For such an $f$, the Fourier coefficients of $\theta \mapsto f(e^{i \theta})$ are its Laurent coefficients, which decay exponentially, but the square wave's Fourier coefficients decay only like $1/n$.
---
