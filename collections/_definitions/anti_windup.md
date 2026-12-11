---
published: false
title: Anti-Windup
term: anti-windup
applies_to: controllers with integral action
levels:
  undergraduate:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) with integral action whose output is limited by a saturating actuator.
      _Anti-windup_ is a modification of the controller that keeps the integral term from growing while the actuator is saturated, to prevent [integrator windup](/dictionary/definitions/integrator-windup).
properties:
  - |-
    _Conditional integration_ (or _clamping_) stops the integration while the actuator is saturated and the error would push the input further into saturation.
  - |-
    _Back-calculation_ feeds the difference between the saturated input $\operatorname{sat}(v)$ and the [controller](/dictionary/definitions/controller)'s output $v$ back into the integrator state $z$:

    $$\dot{z} = k_i e + \frac{1}{T_t} \bigl(\operatorname{sat}(v) - v\bigr),$$

    where $k_i$ is the integral gain and $T_t > 0$ is the _tracking time constant_.
    The extra term is zero while the actuator is not saturated.
  - |-
    While the actuator is not saturated, an anti-windup scheme does not change the [controller](/dictionary/definitions/controller), so the [closed loop](/dictionary/definitions/closed-loop) behaves like the original linear design.
---
For multivariable [controllers](/dictionary/definitions/controller), anti-windup compensators are often designed with linear matrix inequalities that guarantee the stability of the loop with saturation.
