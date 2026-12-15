---
title: Controller
term: controller
applies_to: control systems
synonyms: [control law, compensator]
levels:
  high-school:
    text: |-
      Consider a system that you want to behave in a certain way, like a room that you want to keep at $20\,^{\circ}\mathrm{C}$.
      A _controller_ is a device or a rule that chooses the inputs to the system, such as the power of the room's heater, so that the system behaves as desired.
      A thermostat is a controller that controls a heater or air conditioning to keep the room at the desired temperature.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{\vect{x}} = f(\vect{x}, \vect{u}), \quad \vect{y} = h(\vect{x}, \vect{u}),$$

      with the [state](/dictionary/definitions/state-control-system) $\vect{x}$, the [input](/dictionary/definitions/input-control-system) $\vect{u}$, and the [output](/dictionary/definitions/output-control-system) $\vect{y}$.
      A _controller_ is a rule that chooses the [control input](/dictionary/definitions/control-input) $\vect{u}(t)$ at each time $t$, from information such as the measured output $\vect{y}$, a [set point](/dictionary/definitions/set-point) or a [reference trajectory](/dictionary/definitions/reference-trajectory) $\vect{r}$, and the controller's own state $\vect{z}$:

      $$\dot{\vect{z}} = g(\vect{z}, \vect{y}, \vect{r}), \quad \vect{u} = k(\vect{z}, \vect{y}, \vect{r}).$$
properties:
  - |-
    A controller that uses measurements of the system is a [feedback](/dictionary/definitions/feedback) controller, and the system with the controller is called the [closed loop](/dictionary/definitions/closed-loop).
    A controller that does not use measurements of the system is an [open-loop](/dictionary/definitions/open-loop) controller.
  - |-
    A controller with no state of its own, $\vect{u} = k(\vect{y}, \vect{r})$, is a [static](/dictionary/definitions/static-feedback) controller, and a controller with a state $\vect{z}$ is a [dynamic](/dictionary/definitions/dynamic-feedback) controller.
  - |-
    [Proportional control](/dictionary/definitions/proportional-control) is static, and [PID control](/dictionary/definitions/pid-control) and [model predictive control](/dictionary/definitions/model-predictive-control) are dynamic.
---
