---
published: false
title: PID Control
term: PID control
applies_to: control laws
synonyms: [PID controller, proportional–integral–derivative control, three-term control]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that keeps a measured quantity at a [set point](/dictionary/definitions/set-point), and let the error be the set point minus the measured value.
      In _PID control_ (proportional–integral–derivative control), the controller's action is the sum of three parts:

      1. a part proportional to the current error,
      2. a part proportional to the error accumulated over time (its integral), and
      3. a part proportional to how fast the error is changing (its derivative).

      The three parts respond to the present error, to the past errors, and to a prediction of the future error.
  undergraduate:
    context: feedback control
    text: |-
      Consider a system with an output $y$, a reference $r$, and the error $e = r - y$.
      In _PID control_, the input $u$ is

      $$u(t) = k_p e(t) + k_i \int_0^t e(\tau) \diff{\tau} + k_d \dot{e}(t),$$

      where the _proportional gain_ $k_p$, the _integral gain_ $k_i$, and the _derivative gain_ $k_d$ are constants.
properties:
  - |-
    [Proportional control](/dictionary/definitions/proportional-control), [proportional–integral control](/dictionary/definitions/proportional-integral-control), and [proportional–derivative control](/dictionary/definitions/proportional-derivative-control) are the special cases of PID control with $k_i = k_d = 0$, with $k_d = 0$, and with $k_i = 0$.
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a PID controller, from the error to the input, is

    $$C(s) = k_p + \frac{k_i}{s} + k_d s.$$
  - |-
    PID control is a [linear controller](/dictionary/definitions/linear-controller) and, when $k_i \neq 0$ or $k_d \neq 0$, [dynamic feedback](/dictionary/definitions/dynamic-feedback).
---
### Terminology

"PID controller" usually names the whole family of [controllers](/dictionary/definitions/controller) given by the formula, including those with $k_i = 0$ or $k_d = 0$, but some authors use it only when all three gains are nonzero.
PID control is the most common kind of [feedback control](/dictionary/definitions/feedback) in industry, and most PID controllers in use have $k_d = 0$.

### Standard Form

Many industrial controllers write the same law with one gain $K$, an _integral time_ $T_i$, and a _derivative time_ $T_d$:

$$u(t) = K \left( e(t) + \frac{1}{T_i} \int_0^t e(\tau) \diff{\tau} + T_d \dot{e}(t) \right),$$

so that $k_p = K$, $k_i = K / T_i$, and $k_d = K T_d$.

### In Practice

When the reference changes in a step, the derivative of $e = r - y$ is infinite at that instant, so many PID controllers apply the derivative term to $-y$ instead of to $e$, to avoid a spike in the input (_derivative kick_).

The derivative term is computed through a [low-pass filter](/dictionary/definitions/low-pass-filter), and the integral term needs [anti-windup](/dictionary/definitions/anti-windup) when the input saturates, as for [proportional–integral control](/dictionary/definitions/proportional-integral-control).

### Tuning

The [Ziegler–Nichols rules (1942)](https://doi.org/10.1115/1.4019264) choose the three gains from the proportional gain at which [proportional control](/dictionary/definitions/proportional-control) makes the [closed loop](/dictionary/definitions/closed-loop) oscillate and from the period of that oscillation.
