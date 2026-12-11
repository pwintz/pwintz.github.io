---
published: false
title: Autocorrelation (of a Signal)
term: autocorrelation
applies_to: signals and random processes
synonyms: ['$R_s(\tau)$', autocorrelation function]
levels:
  undergraduate:
    context: signal processing
    text: |-
      Consider a real signal $s(t)$ such that $\int_{-\infty}^{\infty} s(t)^2 \dt$ is finite.
      The _autocorrelation_ of $s$ is the function of the shift $\tau$

      $$R_s(\tau) = \int_{-\infty}^{\infty} s(t) \, s(t + \tau) \dt,$$

      which measures how much $s$ looks like a copy of itself shifted by $\tau$.
    figure:
      widget: matched-filter
      params:
        mode: auto
        tau: 1
      caption: |-
        A pulse $s(t)$ (blue), its copy $s(t + \tau)$ (orange), and their product (shaded), whose signed area is $R_s(\tau)$; below, the autocorrelation $R_s$ (violet).
        Set $\tau$.
      alt: "A pulse made of seven chips of +1 and −1, a copy of it shifted by tau, and their product, whose signed area is the autocorrelation at tau; below, the autocorrelation as a function of tau, with one tall peak at tau = 0 and small values elsewhere. The shift tau can be changed."
  graduate:
    context: random processes
    text: |-
      Consider a wide-sense stationary [random process](/dictionary/definitions/stochastic-process) $X(t)$, whose mean and whose [covariances](/dictionary/definitions/covariance) $\operatorname{Cov}(X(t), X(t + \tau))$ do not depend on $t$.
      The _autocorrelation_ of $X$ is the function

      $$R_X(\tau) = E\big[X(t) \, X(t + \tau)\big].$$
properties:
  - |-
    The autocorrelation is even, $R_s(-\tau) = R_s(\tau)$, and largest at $\tau = 0$, where it is the energy of the signal:

    $$\abs{R_s(\tau)} \leq R_s(0) = \int_{-\infty}^{\infty} s(t)^2 \dt.$$
  - |-
    (The Wiener–Khinchin theorem.)
    The [Fourier transform](/dictionary/definitions/fourier-transform) of the autocorrelation is $\abs{S(f)}^2$, the energy spectral density of $s$; for a wide-sense stationary [random process](/dictionary/definitions/stochastic-process), the Fourier transform of $R_X$ is the power spectral density.
  - |-
    The autocorrelation is the [cross-correlation](/dictionary/definitions/cross-correlation) of a signal with itself.
  - |-
    The autocorrelation of a [periodic](/dictionary/definitions/periodic) signal with period $T$ has peaks at the multiples of $T$, which is used to find periods of noisy signals.
---
For a complex signal, the autocorrelation is $\int s(t) \, \conj{s(t + \tau)} \dt$, or the same with the conjugate on the other factor; conventions differ.

In statistics, the autocorrelation of a time series is usually normalized: the [correlation](/dictionary/definitions/correlation) of $X(t)$ and $X(t + \tau)$, which lies between $-1$ and $1$.
