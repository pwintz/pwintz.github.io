---
published: false
title: Step Response
term: step response
applies_to: systems with an input and an output
levels:
  high-school:
    text: |-
      Consider a system that turns an input signal into an output signal, such as a heater (input) warming a room (output), starting at rest.
      The _step response_ of the system is the output when the input jumps from $0$ to $1$ at time $0$ and then stays at $1$.
  undergraduate:
    text: |-
      Consider a system with an [input](/dictionary/definitions/input-control-system) $u(t)$ and an [output](/dictionary/definitions/output-control-system) $y(t)$, starting at rest at time $0$.
      The _step response_ of the system is the output $y(t)$ when the input is the unit step

      $$u(t) = \begin{cases} 0, & t < 0, \\ 1, & t \geq 0. \end{cases}$$
properties:
  - |-
    If the system is linear and [time-invariant](/dictionary/definitions/time-invariant) with [transfer function](/dictionary/definitions/transfer-function) $G(s)$, then the [Laplace transform](/dictionary/definitions/laplace-transform) of the step response is $G(s)/s$.
  - |-
    The step response of a linear [time-invariant](/dictionary/definitions/time-invariant) system is the integral of its [impulse response](/dictionary/definitions/impulse-response) $h$:

    $$y(t) = \int_0^t h(\tau) \diff{\tau}.$$
  - |-
    If every [pole](/dictionary/definitions/pole) of $G(s)$ has negative real part, then the step response converges to the _DC gain_ $G(0)$:

    $$\lim_{t \to \infty} y(t) = G(0).$$
  - |-
    The [rise time](/dictionary/definitions/rise-time), [overshoot](/dictionary/definitions/overshoot), [settling time](/dictionary/definitions/settling-time), and [steady-state error](/dictionary/definitions/steady-state-error) describe the step response of a [closed-loop](/dictionary/definitions/closed-loop) system.
    See [Types of Step-Response Specifications](/dictionary/distinctions/types-of-step-response-specifications).
---
The unit step is written $1(t)$ in some control books, such as Franklin, Powell, and Emami-Naeini.
Other books write $u(t)$ or $H(t)$ (for Heaviside), but $u(t)$ clashes with the name of the input.

In a [feedback](/dictionary/definitions/feedback) loop, the step response usually means the response of the output to a unit step in the [set point](/dictionary/definitions/set-point) $r$.
