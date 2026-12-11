---
published: false
title: Time-Delay System
term: time-delay system
applies_to: dynamical systems
synonyms: [system with time delay, dead-time system, delay differential equation]
levels:
  undergraduate:
    text: |-
      A _time-delay system_ is a dynamical system whose rate of change depends on past values of the state or the input, as in

      $$\dot{\vect{x}}(t) = f\bigl(\vect{x}(t), \vect{x}(t - \tau), \vect{u}(t - \tau)\bigr),$$

      where $\tau > 0$ is the delay.
properties:
  - |-
    The state of a time-delay system at time $t$ is the history of $\vect{x}$ on the interval $[t - \tau, t]$, which is a function, so the system is infinite-dimensional.
    An initial condition is a function on $[-\tau, 0]$, not a single vector.
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a delay of $\tau$ is $e^{-s \tau}$, which has magnitude $1$ and [phase](/dictionary/definitions/phase-wave) $-\omega \tau$ at every [frequency](/dictionary/definitions/frequency-oscillation) $\omega$, so a delay lowers the [phase margin](/dictionary/definitions/phase-margin) of a loop without changing its gain.
    For example, see [$L(s) = e^{-s}/(s + 1)$, as an open-loop transfer function](/dictionary/examples/l-s-eq-e-minus-s-over-s-plus-1).
  - |-
    The characteristic equation of a linear time-delay system, such as $s - a - b e^{-s \tau} = 0$, is not a [polynomial equation](/dictionary/definitions/polynomial-equation) and has infinitely many roots, so the [Routh–Hurwitz criterion](/dictionary/definitions/routh-hurwitz) does not apply, but the [Nyquist criterion](/dictionary/definitions/nyquist-criterion) does.
  - |-
    The first-order _Padé approximation_ replaces a delay by a rational [transfer function](/dictionary/definitions/transfer-function):

    $$e^{-s \tau} \approx \frac{1 - s \tau/2}{1 + s \tau/2},$$

    which has a zero with positive real part, so the approximation is [non-minimum phase](/dictionary/definitions/non-minimum-phase).
  - |-
    The [Smith predictor](/dictionary/definitions/smith-predictor) removes the delay of a stable plant from the characteristic equation of the [closed loop](/dictionary/definitions/closed-loop).
---
In process control, a delay is called _dead time_, and the model $K e^{-s \tau}/(T s + 1)$ is called a _first-order plus dead time_ (FOPDT) model.

"Delay differential equation" usually means the equation without inputs, while "time-delay system" includes delays in the inputs and the outputs.
