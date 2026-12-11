---
published: false
title: Brockett's Condition
term: Brockett's condition
applies_to: nonlinear control systems
synonyms: [Brockett's necessary condition]
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ such that $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable) and $f(\vect{x}_0, \vect{0}) = \vect{0}$.
      The system satisfies _Brockett's condition_ at $\vect{x}_0$ if, for every [neighborhood](/dictionary/definitions/neighborhood) $U$ of $(\vect{x}_0, \vect{0})$, the set

      $$f(U) = \setdef{f(\vect{x}, \vect{u}) \suchthat (\vect{x}, \vect{u}) \in U}$$

      contains a neighborhood of $\vect{0}$.
properties:
  - |-
    _Brockett's theorem:_ If a [continuously differentiable](/dictionary/definitions/continuously-differentiable) [feedback](/dictionary/definitions/feedback) $\vect{u} = k(\vect{x})$ makes $\vect{x}_0$ [asymptotically stable](/dictionary/definitions/asymptotically-stable), then the system satisfies Brockett's condition at $\vect{x}_0$.
    The theorem also holds for continuous feedback.
  - |-
    Brockett's theorem also requires two other conditions:

    1. the linearization at $(\vect{x}_0, \vect{0})$ has no uncontrollable modes whose [eigenvalues](/dictionary/definitions/eigenvalue) have positive real part, and
    2. every initial state in a [neighborhood](/dictionary/definitions/neighborhood) of $\vect{x}_0$ can be steered to $\vect{x}_0$ as $t \to \infty$ by some input.
  - |-
    A driftless system $\dot{\vect{x}} = \sum_{i = 1}^m g_i(\vect{x}) u_i$ with $m < n$ inputs and [linearly independent](/dictionary/definitions/linearly-independent) vectors $g_1(\vect{x}_0), \dots, g_m(\vect{x}_0)$ fails Brockett's condition, because the velocities near $(\vect{x}_0, \vect{0})$ lie close to the $m$-dimensional span of $g_1(\vect{x}_0), \dots, g_m(\vect{x}_0)$.
    For example, see [a unicycle rolling without slipping](/dictionary/examples/a-unicycle-rolling-without-slipping).
  - |-
    A system that fails Brockett's condition can still be stabilized by time-varying feedback, discontinuous feedback, or [hybrid](/dictionary/definitions/hybrid-system) feedback.
  - |-
    Brockett's condition is necessary but not sufficient for [stabilization](/dictionary/definitions/stabilization) by continuous feedback.
---
The condition comes from Roger Brockett's 1983 paper "Asymptotic stability and feedback [stabilization](/dictionary/definitions/stabilization)."
It shows that some [controllable](/dictionary/definitions/controllable) systems, such as systems with [nonholonomic constraints](/dictionary/definitions/nonholonomic-constraint), cannot be stabilized to a point by continuous [time-invariant](/dictionary/definitions/time-invariant) feedback.
