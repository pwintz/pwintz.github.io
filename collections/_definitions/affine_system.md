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
      Consider a system $\dot{x} = f(t, x, u)$.
      The system is _affine_ if, at each time $t$, the right side $f(t, x, u)$ is an [affine function](/dictionary/definitions/affine-function) of the state and the input together:

      $$\dot{x} = A(t) x + B(t) u + c(t).$$
properties:
  - |-
    If $A x^{\ast} + B u^{\ast} + c = 0$, then in the shifted coordinates $x - x^{\ast}$ and $u - u^{\ast}$, the affine system $\dot{x} = A x + B u + c$ is linear.
---
Affine systems are often loosely called linear, just as $y = m x + b$ is called a "linear function" in school.
