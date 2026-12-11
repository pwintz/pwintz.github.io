---
published: false
title: Describing Function
term: describing function
applies_to: static nonlinearities
levels:
  graduate:
    text: |-
      Consider a memoryless nonlinearity $y = \psi(u)$ and the sinusoidal input $u(t) = a \sin(\omega t)$ with the [amplitude](/dictionary/definitions/amplitude) $a > 0$.
      The _describing function_ of $\psi$ is the complex gain from the input to the first harmonic of the output:

      $$N(a) = \frac{b_1(a) + i a_1(a)}{a},$$

      where $a_1(a)$ and $b_1(a)$ are the first Fourier coefficients of the output:

      $$a_1(a) = \frac{1}{\pi} \int_0^{2 \pi} \psi(a \sin\theta) \cos\theta \diff{\theta}, \qquad b_1(a) = \frac{1}{\pi} \int_0^{2 \pi} \psi(a \sin\theta) \sin\theta \diff{\theta}.$$
properties:
  - |-
    If $\psi$ is an [odd function](/dictionary/definitions/odd-function), then $a_1 = 0$, so the describing function $N(a) = b_1(a)/a$ is real.
  - |-
    The describing function of a memoryless nonlinearity depends on the [amplitude](/dictionary/definitions/amplitude) $a$ but not on the [frequency](/dictionary/definitions/frequency-oscillation) $\omega$.
  - |-
    The describing function of the ideal relay $\psi(u) = M \operatorname{sgn}(u)$ is

    $$N(a) = \frac{4 M}{\pi a}.$$

    For example, see [the ideal relay $\psi(u) = \operatorname{sgn}(u)$](/dictionary/examples/the-ideal-relay-psi-u-eq-sgn-u).
  - |-
    _Harmonic balance:_ A [Lur'e system](/dictionary/definitions/lure-system) with the linear part $G(s)$ is predicted to have a [limit cycle](/dictionary/definitions/limit-cycle) with the [amplitude](/dictionary/definitions/amplitude) $a$ and the [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ if

    $$G(i \omega) = -\frac{1}{N(a)}.$$
  - |-
    The prediction by harmonic balance is approximate: it assumes that $G$ filters out the higher harmonics of the output of $\psi$, and the prediction can be wrong when $G$ does not.
---
A nonlinearity with memory, such as a relay with hysteresis, also has a describing function, which is complex and can depend on $\omega$.

The relay feedback autotuner of Åström and Hägglund uses the describing function of a relay to find the [frequency](/dictionary/definitions/frequency-oscillation) at which the [phase](/dictionary/definitions/phase-wave) of the plant is $-180^{\circ}$, from which it tunes a [PID controller](/dictionary/definitions/pid-control).
