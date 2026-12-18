---
published: false
title: Holonomic Constraint
term: holonomic constraint
applies_to: mechanical systems
levels:
  undergraduate:
    text: |-
      Consider a mechanical system with the configuration $\vect{q} \in \reals^n$ (its positions and angles).
      A _holonomic constraint_ is a constraint on the configuration of the form

      $$h(\vect{q}, t) = 0,$$

      where $h$ is a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function.
    figure:
      widget: pfaffian-constraint
      params:
        show: linear
      alt: "The plane of the configurations q = (x, y) of a point, with the holonomic constraint x + y = 1: the allowed configurations form a line, and the point q, which can be dragged, stays on it."
properties:
  - |-
    Differentiating a holonomic constraint $h(\vect{q}) = 0$ in time gives the [velocity](/dictionary/definitions/velocity) constraint $D h(\vect{q}) \dot{\vect{q}} = 0$, which is a [Pfaffian constraint](/dictionary/definitions/pfaffian-constraint).
  - |-
    Each independent holonomic constraint reduces the number of degrees of freedom of the system by one.
  - |-
    A [velocity](/dictionary/definitions/velocity) constraint $A(\vect{q}) \dot{\vect{q}} = \vect{0}$ is holonomic if and only if the [distribution](/dictionary/definitions/distribution-differential-geometry) of allowed velocities, the [null space](/dictionary/definitions/kernel) of $A(\vect{q})$ at each $\vect{q}$, is [integrable](/dictionary/definitions/integrable-distribution).
---
### Holonomic velocity constraints

A constraint on the velocities, $A(\vect{q}) \dot{\vect{q}} = \vect{0}$, is also called holonomic if it is equivalent to a constraint $h(\vect{q}) = \text{constant}$ on the configuration, which happens when $A(\vect{q}) \dot{\vect{q}}$ is, after multiplication by a nonzero factor, the time derivative of a function of $\vect{q}$.
A constraint on the velocities that is not equivalent to a constraint on the configuration is a [nonholonomic constraint](/dictionary/definitions/nonholonomic-constraint).

### Holonomic robots

In robotics, a robot is called _holonomic_ if it can move in every direction of its configuration space at each configuration, such as a robot on omnidirectional wheels.
This use is related, because such a robot has no nonholonomic constraints, but it describes the robot, not a constraint.

### Scleronomic and rheonomic

A holonomic constraint $h(\vect{q}) = 0$ that does not depend on time is called _scleronomic_, and one that depends on time, $h(\vect{q}, t) = 0$, is called _rheonomic_.
