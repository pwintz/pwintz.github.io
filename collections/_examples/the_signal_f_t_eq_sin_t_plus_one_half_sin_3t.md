---
published: false
title: 'The signal $f(t) = \sin t + \tfrac{1}{2} \sin 3t$'
level: undergraduate
description: >-
  A periodic signal with period $2 \pi$, the sum of two sine waves whose frequencies are in the ratio $1 : 3$.
is: [odd_function]
values:
  fourier_series: '$c_{\pm 1} = \mp i/2$, $c_{\pm 3} = \mp i/4$, and $c_n = 0$ for every other $n$'
  fourier_transform: 'Undefined'
why:
  odd_function: >-
    The signal $f(t) = \sin t + \tfrac{1}{2} \sin 3t$ is odd, because $\sin$ is odd, so $\sin(-t) + \tfrac{1}{2} \sin(-3t) = -\sin t - \tfrac{1}{2} \sin 3t$ for every real number $t$.
  fourier_series: |-
    The Fourier series of $f(t) = \sin t + \tfrac{1}{2} \sin 3t$ has only four nonzero terms, because $f$ is already a sum of sine waves whose frequencies are multiples of $\omega_0 = 1$.
    Writing each sine with exponentials, $\sin t = (e^{it} - e^{-it})/(2i)$, gives

    $$f(t) = -\frac{i}{2} e^{it} + \frac{i}{2} e^{-it} - \frac{i}{4} e^{3it} + \frac{i}{4} e^{-3it}.$$
  fourier_transform: >-
    The Fourier transform of $f(t) = \sin t + \tfrac{1}{2} \sin 3t$ is undefined, because $f$ is periodic and not $0$, so $\int_{-\infty}^{\infty} \abs{f(t)} \dt$ is infinite and the integral that defines $\hat{f}$ diverges.
    In the theory of distributions, $\hat{f}$ is defined as four impulses, at $\omega = \pm 1$ and $\omega = \pm 3$.
---
