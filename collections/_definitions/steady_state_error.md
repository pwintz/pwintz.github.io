---
published: false
title: Steady-State Error
term: steady-state error
applies_to: feedback systems
synonyms: ['$e_{ss}$']
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) system with a reference (or [set point](/dictionary/definitions/set-point)) $r(t)$, such as a unit step, an output $y(t)$, and the error $e(t) = r(t) - y(t)$.
      The _steady-state error_ of the system is the limit of the error:

      $$e_{ss} = \lim_{t \to \infty} e(t).$$
properties:
  - |-
    If the [closed-loop](/dictionary/definitions/closed-loop) system is stable and $E(s)$ is the [Laplace transform](/dictionary/definitions/laplace-transform) of $e(t)$, then the final value theorem gives

    $$e_{ss} = \lim_{s \to 0} s E(s).$$
  - |-
    In a unity-feedback loop with [loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s)$, if the [closed loop](/dictionary/definitions/closed-loop) is stable and $L(0)$ is finite, then the steady-state error for a unit step reference is

    $$e_{ss} = \frac{1}{1 + L(0)}.$$

    For example, see [$u = 4 e$ for the system $\dot{y} = -y + u$ with the set point $r = 1$](/dictionary/examples/u-eq-4e-for-dot-y-eq-minus-y-plus-u-with-set-point-1), whose steady-state error is $0.2$.
  - |-
    If the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s)$ of a stable unity-feedback loop has a pole at $s = 0$ (an integrator), then the steady-state error for a step reference is $0$.
    This is a special case of the [internal model principle](/dictionary/definitions/internal-model-principle).
    For example, see [$u = 4 e + 2 \int_0^t e(\tau) \diff{\tau}$ for the system $\dot{y} = -y + u$ with the set point $r = 1$](/dictionary/examples/u-eq-4e-plus-2-int-e-for-dot-y-eq-minus-y-plus-u-with-set-point-1).
  - |-
    The steady-state error exists only if the error converges.
---
The number of poles of $L(s)$ at $s = 0$ is called the _type_ of the loop.
A loop of type $0$ has a nonzero steady-state error for a step, a loop of type $1$ has zero steady-state error for a step and a nonzero steady-state error for a ramp $r(t) = t$, and so on.

The constants $K_p = L(0)$ and $K_v = \lim_{s \to 0} s L(s)$ are called the _position error constant_ and the _velocity error constant_.
