---
published: false
title: Impulse Response
term: impulse response
applies_to: linear time-invariant systems
levels:
  undergraduate:
    context: continuous-time systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with an [input](/dictionary/definitions/input-control-system) $u(t)$ and an [output](/dictionary/definitions/output-control-system) $y(t)$, starting at rest.
      The _impulse response_ $h(t)$ of the system is the output when the input is the Dirac delta, $u(t) = \delta(t)$.
properties:
  - |-
    The output of a linear [time-invariant](/dictionary/definitions/time-invariant) system that starts at rest is the [convolution](/dictionary/definitions/convolution) of the impulse response with the input:

    $$y(t) = \int_0^t h(t - \tau) u(\tau) \diff{\tau}.$$
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) $G(s)$ is the [Laplace transform](/dictionary/definitions/laplace-transform) of the impulse response $h(t)$.
  - |-
    The impulse response of the [state-space representation](/dictionary/definitions/state-space-representation) $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x} + D u$ is

    $$h(t) = C e^{A t} B + D \delta(t), \quad t \geq 0.$$
  - |-
    The impulse response is the derivative of the [step response](/dictionary/definitions/step-response).
  - |-
    A linear [time-invariant](/dictionary/definitions/time-invariant) system is [BIBO stable](/dictionary/definitions/bibo-stable) if and only if its impulse response is absolutely integrable:

    $$\int_0^{\infty} \abs{h(t)} \dt < \infty.$$
---
In discrete time, the impulse response is the response to the unit pulse, which is $1$ at $k = 0$ and $0$ at every other step $k$.
Its [z-transform](/dictionary/definitions/z-transform) is the discrete-time [transfer function](/dictionary/definitions/transfer-function).

A digital [filter](/dictionary/definitions/filter-signal-processing) is called a _finite impulse response_ (FIR) filter if its impulse response is zero after finitely many steps, and an _infinite impulse response_ (IIR) filter otherwise.
