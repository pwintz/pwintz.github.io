---
title: State Feedback
term: state feedback
applies_to: control laws
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A [controller](/dictionary/definitions/controller) chooses a system's [input](/dictionary/definitions/input-control-system), such as a car's steering and throttle, based on information about the system, which is called [feedback](/dictionary/definitions/feedback).
#   The system's [state](/dictionary/definitions/state-control-system) is the set of numbers, such as position and [velocity](/dictionary/definitions/velocity), that describe the system at the current moment, and its [output](/dictionary/definitions/output-control-system) is the part of the state that sensors measure.
#   Control laws are often designed first as if the whole state were measured, and these laws are called state feedback.
#   When only the output is measured, the control law is called [output feedback](/dictionary/definitions/output-feedback).
levels:
  # high-school:
  #   text: |-
  #     _State feedback_ is control that uses measurements of the system's entire current condition (its state).
  undergraduate:
    text: |-
      _State feedback_ is a control law that uses the full state, $u = k(x)$ instead of only a partial measurement of the state.
properties:
  - |-
    For a [controllable](/dictionary/definitions/controllable) linear system, linear state feedback can place the closed-loop [eigenvalues](/dictionary/definitions/eigenvalue) anywhere ([pole](/dictionary/definitions/pole) placement).
---
