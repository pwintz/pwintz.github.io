---
published: false
title: 'The rectangular pulse $s(t) = 1$ for $0 \leq t < 1$, and $s(t) = 0$ otherwise'
level: undergraduate
description: |-
  The rectangular pulse $s$ is

  $$s(t) = \begin{cases} 1 & \text{if } 0 \leq t < 1, \\ 0 & \text{otherwise}. \end{cases}$$
figure:
  widget: matched-filter
  params:
    mode: auto
    pulse: rect
    tau: 0.5
  caption: |-
    The pulse $s(t)$ (blue), its copy $s(t + \tau)$ (orange), and their product (shaded), whose area is $R_s(\tau)$; below, the autocorrelation $R_s$ (violet).
    Set $\tau$.
  alt: "A rectangular pulse of height 1 and width 1, a copy shifted by tau, and the overlap of the two, whose area is the autocorrelation at tau; below, the autocorrelation, a triangle with its peak 1 at tau = 0 and zero for |tau| ≥ 1. The shift tau can be changed."
values:
  autocorrelation: '$R_s(\tau) = 1 - \abs{\tau}$ for $\abs{\tau} \leq 1$, and $R_s(\tau) = 0$ otherwise'
  matched_filter: '$h(t) = 1$ for $0 < t \leq 1$, and $h(t) = 0$ otherwise'
  fourier_series: 'Undefined'
  fourier_transform: '$\hat{s}(\omega) = 2 e^{-i \omega / 2} \sin(\omega / 2) / \omega$'
why:
  autocorrelation: >-
    The autocorrelation of the rectangular pulse of width $1$ is $R_s(\tau) = 1 - \abs{\tau}$ for $\abs{\tau} \leq 1$, because $s(t) \, s(t + \tau)$ is $1$ where the pulse and its shifted copy overlap, on an interval of length $1 - \abs{\tau}$, and $0$ elsewhere.
  matched_filter: >-
    The matched filter for the rectangular pulse of width $1$ has the impulse response $h(t) = s(1 - t)$, which is $1$ for $0 < t \leq 1$: the pulse reversed in time is the same pulse, apart from its endpoints.
  fourier_series: |-
    The rectangular pulse $s(t)$ has no Fourier series, because it is not periodic: it is $1$ on $[0, 1)$ and $0$ everywhere else.
    Repeating the pulse with a period $T > 1$ gives a periodic signal, whose Fourier series exists.
  fourier_transform: |-
    The Fourier transform of the rectangular pulse $s(t)$ is defined, because $\int_{-\infty}^{\infty} \abs{s(t)} \dt = 1$ is finite:

    $$\hat{s}(\omega) = \int_0^1 e^{-i \omega t} \dt = \frac{1 - e^{-i \omega}}{i \omega} = e^{-i \omega / 2} \, \frac{2 \sin(\omega / 2)}{\omega}$$

    for $\omega \neq 0$, and $\hat{s}(0) = 1$.
---
