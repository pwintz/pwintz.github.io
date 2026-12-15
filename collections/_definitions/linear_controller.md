---
published: false
title: Linear Controller
term: linear controller
applies_to: control laws
synonyms: [linear feedback, linear control law]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that computes the input to a system from a measured signal, such as the error between a [set point](/dictionary/definitions/set-point) and the [measured output](/dictionary/definitions/output-control-system), starting from rest.
      The controller is _linear_ if doubling the measured signal doubles the input, and the input for a sum of two measured signals is the sum of the inputs for each signal.
  undergraduate:
    context: feedback control
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that computes an input signal $\vect{u}$ from a measured signal $\vect{y}$, such as the output, the error, or the state of a system, starting from rest.
      The controller is _linear_ if, for all measured signals $\vect{y}_1$ and $\vect{y}_2$, which produce the inputs $\vect{u}_1$ and $\vect{u}_2$, and all scalars $a$ and $b$, the measured signal $a \vect{y}_1 + b \vect{y}_2$ produces the input

      $$\vect{u} = a \vect{u}_1 + b \vect{u}_2.$$
properties:
  - |-
    A [controller](/dictionary/definitions/controller) with internal state $\vect{z}$, given by

    $$\begin{aligned} \dot{\vect{z}} &= A_c(t) \vect{z} + B_c(t) \vect{y}, \\ \vect{u} &= C_c(t) \vect{z} + D_c(t) \vect{y}, \end{aligned}$$

    with $\vect{z}(0) = \vect{0}$, is linear.
  - |-
    A linear controller with no internal state is a gain matrix: $\vect{u}(t) = K(t) \vect{y}(t)$.
  - |-
    If a linear controller controls a [linear system](/dictionary/definitions/linear-system), then the [closed-loop](/dictionary/definitions/closed-loop) system is linear.
---
[Proportional control](/dictionary/definitions/proportional-control), [PID control](/dictionary/definitions/pid-control), [lead compensators](/dictionary/definitions/lead-compensator), [lag compensators](/dictionary/definitions/lag-compensator), the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator), and observer-based [controllers](/dictionary/definitions/controller) built from a [Luenberger observer](/dictionary/definitions/luenberger-observer) or a [Kalman filter](/dictionary/definitions/kalman-filter) are linear controllers.
[On–off control](/dictionary/definitions/on-off-control), [sliding mode control](/dictionary/definitions/sliding-mode-control), and [model predictive control](/dictionary/definitions/model-predictive-control) with constraints are not.

A feedback law $\vect{u} = K \vect{y} + \vect{u}_0$ with a constant $\vect{u}_0 \neq \vect{0}$ is affine, not linear, but it is often called linear, because $\vect{u} - \vect{u}_0$ is a linear function of $\vect{y}$.

"Linear control" also names linear control theory, the design of controllers for linear systems, which usually produces linear controllers.

### Stability of the Closed Loop

If a linear controller controls a [linear system](/dictionary/definitions/linear-system), and the plant and the controller are [time-invariant](/dictionary/definitions/time-invariant), then the [closed loop](/dictionary/definitions/closed-loop) is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if every [eigenvalue](/dictionary/definitions/eigenvalue) of the closed-loop system matrix has a negative real part.

### Nonlinear Systems

Consider a nonlinear system with an [equilibrium](/dictionary/definitions/equilibrium) at $\vect{x} = \vect{0}$, $\vect{u} = \vect{0}$.
If a linear controller makes the closed loop of the system's linearization at the equilibrium asymptotically stable, then the same controller makes the equilibrium of the nonlinear closed loop locally asymptotically stable, by [Lyapunov's indirect method](/dictionary/definitions/lyapunov-indirect).

If the actuator saturates, then the closed loop is nonlinear even when the controller is linear.
