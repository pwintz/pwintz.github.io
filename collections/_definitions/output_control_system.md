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

      $$\dot{\vect{x}}(t) = f\bigl(\vect{x}(t), \vect{u}(t)\bigr)$$

      with the [state](/dictionary/definitions/state-control-system) $\vect{x}(t) \in \reals^n$ and the [input](/dictionary/definitions/input-control-system) $\vect{u}(t) \in \reals^m$.
      An _output_ of the system is a signal $\vect{y}$, with $\vect{y}(t) \in \reals^p$, given by a function $h$ of the state and the input:

      $$\vect{y}(t) = h\bigl(\vect{x}(t), \vect{u}(t)\bigr).$$
properties:
  - |-
    The output is usually the quantity that sensors measure, or the quantity that the [controller](/dictionary/definitions/controller) must hold at a [set point](/dictionary/definitions/set-point) or make follow a [reference trajectory](/dictionary/definitions/reference-trajectory).
  - |-
    For a [linear system](/dictionary/definitions/linear-system), the output is

    $$\vect{y} = C \vect{x} + D \vect{u}$$

    for matrices $C \in \reals^{p \times n}$ and $D \in \reals^{p \times m}$.
  - |-
    The system is [observable](/dictionary/definitions/observable) if the output and the input on an interval determine the state at the start of the interval.
  - |-
    If $\vect{y} = \vect{x}$, then the output is the whole state, and [output feedback](/dictionary/definitions/output-feedback) is [state feedback](/dictionary/definitions/state-feedback).
---
