---
published: false
title: Controller
term: controller
applies_to: control systems
synonyms: [control law, compensator]
levels:
  high-school:
    text: |-
      Consider a system that you want to behave in a certain way, like a room that you want to keep at $20\,^{\circ}\mathrm{C}$.
      A _controller_ is a device or a rule that chooses the inputs to the system, such as the power of the room's heater, so that the system behaves as desired.
      A thermostat is a controller.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{x} = f(x, u), \quad y = h(x, u),$$

      with the [state](/dictionary/definitions/state-control-system) $x$, the [input](/dictionary/definitions/input-control-system) $u$, and the [output](/dictionary/definitions/output-control-system) $y$.
      A _controller_ is a rule that chooses the [control input](/dictionary/definitions/control-input) $u(t)$ at each time $t$, from information such as the measured output $y$, a [set point](/dictionary/definitions/set-point) or a [reference trajectory](/dictionary/definitions/reference-trajectory) $r$, and the controller's own state $z$:

      $$\dot{z} = g(z, y, r), \quad u = k(z, y, r).$$
properties:
  - |-
    A controller that uses measurements of the system is a [feedback](/dictionary/definitions/feedback) controller, and the system with the controller is called the [closed loop](/dictionary/definitions/closed-loop).
    A controller that does not use measurements of the system is an [open-loop](/dictionary/definitions/open-loop) controller.
  - |-
    A controller with no state of its own, $u = k(y, r)$, is a [static](/dictionary/definitions/static-feedback) controller, and a controller with a state $z$ is a [dynamic](/dictionary/definitions/dynamic-feedback) controller.
  - |-
    [Proportional control](/dictionary/definitions/proportional-control) is static, and [PID control](/dictionary/definitions/pid-control) and [model predictive control](/dictionary/definitions/model-predictive-control) are dynamic.
---
