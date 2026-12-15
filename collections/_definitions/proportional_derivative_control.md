---
published: false
title: Proportional–Derivative Control
term: proportional–derivative control
applies_to: control laws
synonyms: [PD control, PD controller]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that keeps a measured quantity at a [set point](/dictionary/definitions/set-point), and let the error be the set point minus the measured value.
      In _proportional–derivative control_, the controller's action is the sum of two parts:

      1. a part proportional to the current error, and
      2. a part proportional to how fast the error is changing (its derivative), which reacts to the trend of the error before the error grows large.
  undergraduate:
    context: feedback control
    text: |-
      Consider a system with an output $y$, a reference $r$, and the error $e = r - y$.
      In _proportional–derivative control_, the input $u$ is

      $$u(t) = k_p e(t) + k_d \dot{e}(t),$$

      where the _proportional gain_ $k_p$ and the _derivative gain_ $k_d$ are nonzero constants.
properties:
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a PD controller, from the error to the input, is

    $$C(s) = k_p + k_d s.$$
  - |-
    The derivative term amplifies high-frequency [measurement noise](/dictionary/definitions/measurement-noise).
  - |-
    PD control does not remove the [steady-state error](/dictionary/definitions/steady-state-error) caused by a constant [disturbance](/dictionary/definitions/disturbance).
---

### Mechanical Systems

For a mechanical system whose input is a [force](/dictionary/definitions/force), the proportional term acts like a spring and the derivative term acts like a damper, so PD control adds damping.

### Measurement Noise

The gain $\abs{k_p + i k_d \omega}$ of a PD controller grows without bound as the [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ grows, so the derivative term amplifies high-frequency [measurement noise](/dictionary/definitions/measurement-noise).
In practice, the derivative is computed through a [low-pass filter](/dictionary/definitions/low-pass-filter), as in $k_p + k_d s/(1 + T_f s)$ for a small time constant $T_f > 0$, which makes the [controller](/dictionary/definitions/controller) a [lead compensator](/dictionary/definitions/lead-compensator).

### Steady-State Error

PD control has no integral term, so it does not remove the [steady-state error](/dictionary/definitions/steady-state-error) caused by a constant [disturbance](/dictionary/definitions/disturbance).
