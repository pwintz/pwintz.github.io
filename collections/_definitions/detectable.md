---
title: Detectable System
term: detectable
applies_to: control systems
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A controller or an [observer](/dictionary/definitions/observer) learns about a system's [state](/dictionary/definitions/state-control-system) only through the system's [output](/dictionary/definitions/output-control-system), the quantities that sensors measure.
#   If the system is [observable](/dictionary/definitions/observable), the output reveals the whole state.
#   Some systems have parts of their state that leave no trace in the output.
#   Those hidden parts are harmless if they fade to zero on their own.
#   Detectability is the condition that every hidden part fades to zero on its own; for a linear system, detectability is exactly what is needed for an observer whose estimate approaches the true state.
levels:
  undergraduate:
    context: linear systems
    text: |-
      Consider a linear system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with output $\vect{y} = C \vect{x}$, and its unobservable modes: the parts of the state that do not affect the output.
      The system is _detectable_ if every unobservable mode is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
  graduate:
    context: nonlinear systems
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x})$ with output $\vect{y} = h(\vect{x})$.
      The system is (zero-state) _detectable_ if every solution such that $\vect{y}(t) = \vect{0}$ for all $t \geq 0$ converges to the origin.
properties:
  - |-
    A linear system is detectable if and only if there is a [matrix](/dictionary/definitions/matrix) $L$ such that $A - L C$ is Hurwitz, so a Luenberger [observer](/dictionary/definitions/observer) can estimate the state with an error that converges to zero.
  - |-
    Detectability is dual to stabilizability, and every [observable](/dictionary/definitions/observable) linear system is detectable.
---
