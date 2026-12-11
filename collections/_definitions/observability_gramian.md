---
published: false
title: Observability Gramian
term: observability Gramian
applies_to: linear systems with an output
synonyms: ['$W_o$']
levels:
  undergraduate:
    context: linear time-invariant systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system $\dot{\vect{x}} = A \vect{x}$ with the [output](/dictionary/definitions/output-control-system) $\vect{y} = C \vect{x}$, and a time $T > 0$.
      The _observability Gramian_ of the system over the interval $[0, T]$ is the matrix

      $$W_o(T) = \int_0^T e^{A\trans t} C\trans C e^{A t} \dt.$$
properties:
  - |-
    The observability Gramian is [symmetric](/dictionary/definitions/symmetric-matrix) and [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix).
  - |-
    The energy of the output from the initial state $\vect{x}_0$ is

    $$\int_0^T \norm{\vect{y}(t)}^2 \dt = \vect{x}_0\trans W_o(T) \vect{x}_0.$$
  - |-
    A linear [time-invariant](/dictionary/definitions/time-invariant) system is [observable](/dictionary/definitions/observable) if and only if $W_o(T)$ is [invertible](/dictionary/definitions/invertible-matrix) for some $T > 0$, which happens if and only if $W_o(T)$ is invertible for every $T > 0$.
  - |-
    If $W_o(T)$ is [invertible](/dictionary/definitions/invertible-matrix), then the initial state can be recovered from the output on $[0, T]$:

    $$\vect{x}_0 = W_o(T)\invs \int_0^T e^{A\trans t} C\trans \vect{y}(t) \dt.$$
  - |-
    If $A$ is a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix), then the limit $W_o = \lim_{T \to \infty} W_o(T)$ exists and is the unique solution of the [Lyapunov equation](/dictionary/definitions/lyapunov-equation)

    $$A\trans W_o + W_o A + C\trans C = 0.$$
  - |-
    The observability Gramian of $(A, C)$ is the [controllability Gramian](/dictionary/definitions/controllability-gramian) of the dual system $(A\trans, C\trans)$.
---
With an input, $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ and $\vect{y} = C \vect{x} + D \vect{u}$, the observability Gramian is the same, because the effect of the known input can be subtracted from the output.
