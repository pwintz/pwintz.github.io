---
published: false
title: Input (Control System)
term: input
applies_to: control systems
levels:
  high-school:
    text: |-
      Consider a system that changes over time, like a car driving on a road.
      An _input_ to the system is a quantity that comes from outside the system and affects how the system changes, such as the driver pressing the gas pedal or a wind blowing across the highway.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system

      $$\dot{\vect{x}}(t) = f\bigl(\vect{x}(t), \vect{u}(t)\bigr), \quad \vect{y}(t) = h\bigl(\vect{x}(t), \vect{u}(t)\bigr),$$

      with the [state](/dictionary/definitions/state-control-system) $\vect{x}(t) \in \reals^n$ and the [output](/dictionary/definitions/output-control-system) $\vect{y}(t) \in \reals^p$.
      The _input_ of the system is the signal $\vect{u}$, with $\vect{u}(t) \in \reals^m$, whose values are given from outside the system instead of being determined by the equations of the system.
properties:
  - |-
    An input that a [controller](/dictionary/definitions/controller) chooses is called a [control input](/dictionary/definitions/control-input).
  - |-
    An input that the [controller](/dictionary/definitions/controller) does not choose, such as a [disturbance](/dictionary/definitions/disturbance) or a [reference trajectory](/dictionary/definitions/reference-trajectory), is called an [exogenous input](/dictionary/definitions/exogenous-input).
  - |-
    A system with no input, $\dot{\vect{x}} = f(\vect{x})$, is called [autonomous](/dictionary/definitions/autonomous-no-input).
---

An [exogenous input](/dictionary/definitions/exogenous-input) is often written as a separate input $\vect{d}$, as in $\dot{\vect{x}} = f(\vect{x}, \vect{u}, \vect{d})$.
