---
published: false
title: Affine System
term: affine (system)
applies_to: dynamical systems
levels:
  high-school:
    text: |-
      Consider a system that responds to its input.
      The system is _affine_ if the rule that gives its response is an [affine function](/dictionary/definitions/affine-function): a linear function plus a constant offset, the way $y = m x + b$ is a line with a shift, rather than $y = m x$.
  undergraduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(t, \vect{x}, \vect{u})$.
      The system is _affine_ if, at each time $t$, the right side $f(t, \vect{x}, \vect{u})$ is an [affine function](/dictionary/definitions/affine-function) of the state and the input together:

      $$\dot{\vect{x}} = A(t) \vect{x} + B(t) \vect{u} + \vect{c}(t).$$
properties:
  - |-
    If $A \vect{x}^{\ast} + B \vect{u}^{\ast} + \vect{c} = \vect{0}$, then in the shifted coordinates $\vect{x} - \vect{x}^{\ast}$ and $\vect{u} - \vect{u}^{\ast}$, the affine system $\dot{\vect{x}} = A \vect{x} + B \vect{u} + \vect{c}$ is linear.
---
Affine systems are often loosely called linear, just as $y = m x + b$ is called a "linear function" in school.
