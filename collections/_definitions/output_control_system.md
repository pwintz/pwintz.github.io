---
published: false
title: Output (Control System)
term: output
applies_to: control systems
synonyms: [measured output]
levels:
  high-school:
    text: |-
      Consider a system that changes over time, like a room heated by a furnace.
      An _output_ of the system is a quantity that is measured or that we want to control, such as the temperature shown by a thermometer in the room.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{x}(t) = f\bigl(x(t), u(t)\bigr)$$

      with the [state](/dictionary/definitions/state-control-system) $x(t) \in \reals^n$ and the [input](/dictionary/definitions/input-control-system) $u(t) \in \reals^m$.
      An _output_ of the system is a signal $y$, with $y(t) \in \reals^p$, given by a function $h$ of the state and the input:

      $$y(t) = h\bigl(x(t), u(t)\bigr).$$
properties:
  - |-
    The output is usually the quantity that sensors measure, or the quantity that the [controller](/dictionary/definitions/controller) must hold at a [set point](/dictionary/definitions/set-point) or make follow a [reference trajectory](/dictionary/definitions/reference-trajectory).
  - |-
    For a [linear system](/dictionary/definitions/linear-system), the output is

    $$y = C x + D u$$

    for matrices $C \in \reals^{p \times n}$ and $D \in \reals^{p \times m}$.
  - |-
    The system is [observable](/dictionary/definitions/observable) if the output and the input on an interval determine the state at the start of the interval.
  - |-
    If $y = x$, then the output is the whole state, and [output feedback](/dictionary/definitions/output-feedback) is [state feedback](/dictionary/definitions/state-feedback).
  - |-
    For example, see [the state-space system $\dot{x}_1 = x_2$, $\dot{x}_2 = -x_1 - 0.4 x_2 + u$, $y = x_1$](/dictionary/examples/state-space-system-xdot1-eq-x2-xdot2-eq-minus-x1-minus-0-4-x2-plus-u), whose output is the position of a mass on a spring.
---
