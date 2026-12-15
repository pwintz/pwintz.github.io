---
published: false
title: Measurable Signal (Control)
term: measurable (signal)
applies_to: signals of control systems
synonyms: [measured signal]
levels:
  high-school:
    text: |-
      Consider a machine run by a controller, such as a furnace run by a thermostat.
      A quantity of the machine is _measurable_ if a sensor reports the quantity's value to the controller while the machine runs.
  undergraduate:
    context: control theory
    text: |-
      Consider a control system with state $\vect{x}(t)$ and input $\vect{u}(t)$.
      A signal $z(t)$ of the system, such as a state variable or a [disturbance](/dictionary/definitions/disturbance), is _measurable_ if sensors give the value $z(t)$ to the controller at each time $t$ while the system runs.
properties:
  - |-
    The measurable signals of a system make up its output $\vect{y}$, which is what a feedback controller can use.
  - |-
    A state variable that is not measurable can sometimes be estimated from the measurable signals by an [observer](/dictionary/definitions/observer), if the system is [observable](/dictionary/definitions/observable).
  - |-
    A measurable [disturbance](/dictionary/definitions/disturbance) can be canceled by [feedforward](/dictionary/definitions/feedforward) before it affects the output, but a disturbance that is not measurable can be corrected only by feedback, after it affects the output.
---
This meaning of "measurable" is not the one in measure theory, where a [measurable set](/dictionary/definitions/measurable-set) is one that a measure can assign a size to.
In control theory, both meanings appear together: the input $\vect{u}$ of a [differential equation](/dictionary/definitions/differential-equation) $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ is often required to be a Lebesgue [measurable function](/dictionary/definitions/measurable-map) of time, which says nothing about whether a sensor can measure it.
