---
published: false
title: Strictly Passive System
term: strictly passive
applies_to: input-output systems
levels:
  undergraduate:
    context: physical systems
    text: |-
      Consider a [passive](/dictionary/definitions/passive) system, which stores the energy that it receives through its input and output in its state.
      The system is _strictly passive_ if, at every state other than the origin, the system dissipates energy at a positive rate: the power supplied through the input exceeds the rate at which the stored energy grows.
  graduate:
    context: nonlinear control
    text: |-
      Consider a system with input $\vect{u}$, output $\vect{y}$, state $\vect{x}$, and a storage function $V$.
      The system is _strictly passive_ if

      $$\vect{u}\trans \vect{y} \geq \dot{V} + \psi(\vect{x})$$

      for some [positive definite](/dictionary/definitions/positive-definite-function) function $\psi$ of the state.
---
