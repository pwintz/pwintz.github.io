---
title: Output Feedback
term: output feedback
applies_to: control laws
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A [controller](/dictionary/definitions/controller) chooses a system's [input](/dictionary/definitions/input-control-system), such as a car's steering and throttle, based on information about the system, which is called [feedback](/dictionary/definitions/feedback).
#   The system's [state](/dictionary/definitions/state-control-system) is the set of numbers, such as position and [velocity](/dictionary/definitions/velocity), that describe the system at the current moment.
#   Sensors usually measure only part of the state, called the system's [output](/dictionary/definitions/output-control-system).
#   A control law that uses the whole state is called [state feedback](/dictionary/definitions/state-feedback), and a control law that uses only the measured output is called output feedback.
levels:
  # high-school:
  #   text: |-
  #     Consider a system whose state (position, velocity, and angle) cannot be measured, but some of the values can be measured.
  #     
  #     _Output feedback_ is control that uses only the output, not the whole state.
  undergraduate:
    text: |-
      Consider a control system with state $x$ and measured output $y$.
      _Output feedback_ is a control law that uses only $y$, either directly, as in $u = k(y)$, or through a dynamic controller.
properties:
  - |-
    Some [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable) systems cannot be stabilized by [static](/dictionary/definitions/static-feedback) output feedback, but can be by .
    They can, however, be stabilized by [dynamic](/dictionary/definitions/dynamic-feedback) output feedback, for example by combining an [observer](/dictionary/definitions/observer) with [state feedback](/dictionary/definitions/state-feedback) (the separation principle).
---
