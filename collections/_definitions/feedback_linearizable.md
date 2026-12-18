---
published: false
title: Feedback Linearizable System
term: feedback linearizable
applies_to: control systems
synonyms: [full-state feedback linearizable, static feedback linearizable, input–state linearizable, exactly linearizable]
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) \vect{u}$.
      The system is _feedback linearizable_ (on a region) if a change of coordinates $\vect{z} = T(\vect{x})$ and a [feedback](/dictionary/definitions/feedback) law $\vect{u} = \alpha(\vect{x}) + \beta(\vect{x}) \vect{v}$, with $\beta(\vect{x})$ [invertible](/dictionary/definitions/invertible-matrix), [transform](/dictionary/definitions/transform) it into a [controllable](/dictionary/definitions/controllable) linear system $\dot{\vect{z}} = A \vect{z} + B \vect{v}$.
properties:
  - |-
    A single-input system with $n$ states is feedback linearizable near a point if and only if the [vector fields](/dictionary/definitions/vector-field) $$g, \operatorname{ad}_f g, \dots, \operatorname{ad}_f^{n-1} g$$ are [linearly independent](/dictionary/definitions/linearly-independent) there and $$g, \dots, \operatorname{ad}_f^{n-2} g$$ span an involutive distribution.
  - |-
    [Feedback](/dictionary/definitions/feedback) linearization is exact, unlike [Jacobian](/dictionary/definitions/jacobian) linearization, which only approximates the system near an [equilibrium](/dictionary/definitions/equilibrium).
---
