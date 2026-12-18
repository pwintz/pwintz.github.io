---
published: false
title: Fourier Series
term: Fourier series
applies_to: periodic functions
levels:
  high-school:
    text: |-
      Consider a [periodic](/dictionary/definitions/periodic) signal, such as the sound of a note held on a violin, that repeats every $T$ seconds.
      The _Fourier series_ of the signal writes the signal as a sum of sine [waves](/dictionary/definitions/wave) whose frequencies are whole-number multiples of $1/T$, the number of times per second that the signal repeats.
    figure:
      widget: fourier-spectrum
      params:
        show: series
        period: 4
        terms: 5
      alt: "A train of rectangular pulses that repeats with period T, and the sum of the first terms of its Fourier series, which comes closer to the pulses as more terms are added. Below, the Fourier coefficients as vertical lines at the frequencies 2πn/T. The period and the number of terms can be changed."
  undergraduate:
    text: |-
      Consider a [periodic](/dictionary/definitions/periodic) function $f : \reals \to \complexes$ with period $T > 0$ such that $\int_0^T \abs{f(t)} \dt$ is finite, and let $\omega_0 = 2 \pi / T$.
      The _Fourier series_ of $f$ is the series

      $$\sum_{n = -\infty}^{\infty} c_n e^{i n \omega_0 t},$$

      whose _Fourier coefficients_ are

      $$c_n = \frac{1}{T} \int_0^T f(t) \, e^{-i n \omega_0 t} \dt.$$
properties:
  - |-
    If $f$ is real, then its Fourier series can be written with sines and cosines:

    $$a_0 + \sum_{n = 1}^{\infty} \bigl( a_n \cos(n \omega_0 t) + b_n \sin(n \omega_0 t) \bigr),$$

    where $a_0 = c_0$, $a_n = 2 \operatorname{Re}(c_n)$, and $b_n = -2 \operatorname{Im}(c_n)$.
  - |-
    If $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then its Fourier series converges to $f(t)$ at every $t$.
  - |-
    At a jump of a piecewise [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $f$, the Fourier series converges to the average of the limits of $f$ from the left and from the right.
  - |-
    Parseval's identity: if $\int_0^T \abs{f(t)}^2 \dt$ is finite, then

    $$\frac{1}{T} \int_0^T \abs{f(t)}^2 \dt = \sum_{n = -\infty}^{\infty} \abs{c_n}^2.$$
  - |-
    The Fourier coefficients tend to $0$: $c_n \to 0$ as $n \to \pm\infty$.
---
### Partial sums and the Gibbs phenomenon

The _partial sum_ $S_N(t) = \sum_{n = -N}^{N} c_n e^{i n \omega_0 t}$ keeps the terms with $\abs{n} \leq N$.
Near a jump of $f$, the [partial sums](/dictionary/definitions/partial-sum) overshoot the jump by about $9\%$ of its height, however large $N$ is; this overshoot is called the _Gibbs phenomenon_.

### Conventions

Some books write the constant term of the real form as $a_0 / 2$, with $a_0 = \frac{2}{T} \int_0^T f(t) \dt$, so that the same formula gives every $a_n$.
Others use the period $2 \pi$, or integrate over $[-T/2, T/2]$ instead of $[0, T]$, which gives the same coefficients.

The series are named after Joseph Fourier, who used them to describe the conduction of heat in [_Théorie analytique de la chaleur_ (1822)](https://archive.org/details/thorieanalytiq00four).
