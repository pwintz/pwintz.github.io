---
published: false
title: Proportional–Integral Control
term: proportional–integral control
applies_to: control laws
synonyms: [PI control, PI controller]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that keeps a measured quantity at a [set point](/dictionary/definitions/set-point), and let the error be the set point minus the measured value.
      In _proportional–integral control_, the controller's action is the sum of two parts:

      1. a part proportional to the current error, and
      2. a part proportional to the error accumulated over time (its integral), which keeps growing as long as an error remains.
  undergraduate:
    context: feedback control
    text: |-
      Consider a system with an output $y$, a reference $r$, and the error $e = r - y$.
      In _proportional–integral control_, the input $u$ is

      $$u(t) = k_p e(t) + k_i \int_0^t e(\tau) \diff{\tau},$$

      where the _proportional gain_ $k_p$ and the _integral gain_ $k_i$ are nonzero constants.
properties:
  - |-
    Proportional–integral control is [dynamic feedback](/dictionary/definitions/dynamic-feedback).
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a PI controller, from the error to the input, is

    $$C(s) = k_p + \frac{k_i}{s}.$$
  - |-
    If the [closed loop](/dictionary/definitions/closed-loop) under PI control is [asymptotically stable](/dictionary/definitions/asymptotically-stable), and the reference and the [disturbances](/dictionary/definitions/disturbance) are constant, then the error converges to $0$.
---

### Controller State

The integral $z(t) = \int_0^t e(\tau) \diff{\tau}$ is the [controller](/dictionary/definitions/controller)'s state, with $\dot{z} = e$.
If the [closed loop](/dictionary/definitions/closed-loop) converges to an [equilibrium](/dictionary/definitions/equilibrium), then $\dot{z} = e$ is zero there, so the error converges to $0$.

### Integrator Windup

If the input saturates at a limit of the actuator, then the integral keeps growing while the error persists, which causes a large [overshoot](/dictionary/definitions/overshoot) once the error changes sign (_integrator windup_).
[Anti-windup](/dictionary/definitions/anti-windup) schemes stop or limit the integration while the input is saturated.
