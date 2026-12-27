---
title: Proportional Control
term: proportional control
applies_to: control laws
synonyms: [P control, proportional controller]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that keeps a measured quantity at a [set point](/dictionary/definitions/set-point), such as a cruise control that holds the speed of a car, and let the error be the set point minus the measured value.
      In _proportional control_, the controller's action is proportional to the error: the larger the error, the harder the controller pushes, and the controller does nothing when the error is zero.
  undergraduate:
    context: feedback control
    text: |-
      Consider a system with an output $y$, a reference $r$, and the error $e = r - y$.
      In _proportional control_, the input $u$ is a constant multiple of the current error:

      $$u(t) = k_p e(t).$$

      The constant $k_p$ is called the _proportional gain_.
  # TODO (Claude): Add a graduate version that has n-dimensional vector space.
properties:
  - |-
    Proportional control is [static feedback](/dictionary/definitions/static-feedback).
  - |-
    A larger proportional gain $k_p$ makes the [steady-state error](/dictionary/definitions/steady-state-error) smaller.

  # TODO: This seems like it is imprecise. Do you mean that there is *only* one pole at s = 0?
  # - |-
  #   If the plant's [transfer function](/dictionary/definitions/transfer-function) has a [pole](/dictionary/definitions/pole) at $s = 0$ (an integrator), then proportional control can hold the output at a constant reference with zero [steady-state error](/dictionary/definitions/steady-state-error).
---

Proportional control is [static feedback](/dictionary/definitions/static-feedback) because the input depends only on the current error.

### Steady-State Error

Consider a stable linear plant with [transfer function](/dictionary/definitions/transfer-function) $G(s)$ such that $G(0)$ is finite.
If the [closed loop](/dictionary/definitions/closed-loop) under proportional control is [asymptotically stable](/dictionary/definitions/asymptotically-stable) and the reference $r$ is constant, then the error converges to

$$e_{\infty} = \frac{r}{1 + k_p G(0)},$$

which is not zero when $r \neq 0$.
See [this example](/dictionary/examples/u-eq-4e-for-dot-y-eq-minus-y-plus-u-with-set-point-1), whose output settles at $0.8$.

A larger proportional gain $k_p$ makes the [steady-state error](/dictionary/definitions/steady-state-error) smaller, but it can also make the closed loop oscillate or become unstable, such as when the plant has a time delay.
