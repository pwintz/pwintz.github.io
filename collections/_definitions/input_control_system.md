---
published: false
title: Input (Control System)
term: input
applies_to: control systems
levels:
  high-school:
    text: |-
      Consider a system that changes over time, like a car driving on a road.
      An _input_ to the system is a quantity that comes from outside the system and affects how the system changes, such as the position of the car's gas pedal or the [force](/dictionary/definitions/force) of the wind.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{x}(t) = f\bigl(x(t), u(t)\bigr), \quad y(t) = h\bigl(x(t), u(t)\bigr),$$

      with the [state](/dictionary/definitions/state-control-system) $x(t) \in \reals^n$ and the [output](/dictionary/definitions/output-control-system) $y(t) \in \reals^p$.
      The _input_ of the system is the signal $u$, with $u(t) \in \reals^m$, whose values are given from outside the system instead of being determined by the equations of the system.
properties:
  - |-
    An input that a [controller](/dictionary/definitions/controller) chooses is called a [control input](/dictionary/definitions/control-input).
    An input that the controller does not choose, such as a [disturbance](/dictionary/definitions/disturbance) or a [reference trajectory](/dictionary/definitions/reference-trajectory), is often written as a separate input $d$, as in $\dot{x} = f(x, u, d)$, and is called an [exogenous input](/dictionary/definitions/exogenous-input).
  - |-
    A system with no input, $\dot{x} = f(x)$, is called [autonomous](/dictionary/definitions/autonomous-no-input).
  - |-
    For example, see [the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$](/dictionary/examples/state-space-system-xdot1-eq-x2-xdot2-eq-minus-x1-minus-0-4-x2-plus-u), whose input is the [force](/dictionary/definitions/force) on a mass on a spring.
---
