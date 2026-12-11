---
published: false
title: Nonholonomic Constraint
term: nonholonomic constraint
applies_to: mechanical systems
levels:
  undergraduate:
    text: |-
      Consider a mechanical system with the configuration $\vect{q} \in \reals^n$ (its positions and angles).
      A _nonholonomic constraint_ is a constraint on the velocities, of the form

      $$A(\vect{q}) \dot{\vect{q}} = \vect{0},$$

      that is not equivalent to a constraint $h(\vect{q}) = \vect{0}$ on the configuration alone.
properties:
  - |-
    A wheel that rolls without slipping is held by a nonholonomic constraint.
    For example, see [a unicycle rolling without slipping](/dictionary/examples/a-unicycle-rolling-without-slipping).
  - |-
    A nonholonomic constraint restricts the directions in which the system can move at each configuration, but not the configurations that it can reach.
    By Chow's theorem, the system can reach every configuration near $\vect{q}$ if the allowed [velocity](/dictionary/definitions/velocity) fields and their iterated [Lie brackets](/dictionary/definitions/lie-bracket) span $\reals^n$ at $\vect{q}$, as when a car is parallel parked.
  - |-
    By the Frobenius theorem, a set of [velocity](/dictionary/definitions/velocity) constraints is holonomic (equivalent to constraints on the configuration) if and only if the allowed velocity fields are closed under [Lie brackets](/dictionary/definitions/lie-bracket).
  - |-
    A system with a nonholonomic constraint and fewer inputs than configuration [variables](/dictionary/definitions/variable) cannot be stabilized to a point by a continuous [time-invariant](/dictionary/definitions/time-invariant) [feedback](/dictionary/definitions/feedback), because the system fails [Brockett's condition](/dictionary/definitions/brocketts-condition).
---
The word "holonomic" was introduced by Heinrich Hertz, from the Greek _holos_ (whole) and _nomos_ (law).

In a broader sense, used in some mechanics books, a nonholonomic constraint is a constraint that depends on the velocities, accelerations, or higher derivatives of the positions.
In control and robotics, the word usually means a constraint on the velocities that cannot be integrated, as on this page.
