---
published: false
title: Bang–Bang Control
term: bang–bang control
applies_to: inputs of control systems
synonyms: [bang-bang control]
levels:
  undergraduate:
    text: |-
      Consider a control system whose input is [bounded](/dictionary/definitions/bounded), $u_{\min} \leq u(t) \leq u_{\max}$.
      A _bang–bang control_ is an input that takes only the extreme values $u_{\min}$ and $u_{\max}$, switching between them at some times.
properties:
  - |-
    If the dynamics are [control-affine](/dictionary/definitions/control-affine), $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$, and the cost does not depend on $u$, as in a minimum-time problem, then [Pontryagin's maximum principle](/dictionary/definitions/pontryagin-maximum-principle) gives an optimal input that is $u_{\max}$ when the _switching function_ $\vect{\lambda}\trans g(\vect{x})$ is negative and $u_{\min}$ when it is positive.
    The optimal input is bang–bang unless the switching function stays at $0$ on an interval (a _singular arc_).
  - |-
    The minimum-time control that moves a double integrator $\ddot{x} = u$, with $\abs{u} \leq 1$, from rest to rest is bang–bang with one switch.
    For example, see [moving a cart from rest at position $0$ to rest at position $1$ in the shortest time, with an acceleration $u(t)$ between $-1$ and $1$](/dictionary/examples/moving-a-cart-from-rest-to-rest-in-minimum-time-with-bounded-acceleration).
  - |-
    For a [controllable](/dictionary/definitions/controllable) linear system with $n$ states and one [bounded](/dictionary/definitions/bounded) input, if every [eigenvalue](/dictionary/definitions/eigenvalue) of $A$ is real, then the minimum-time input to the origin is bang–bang with at most $n - 1$ switches (Feldbaum's theorem).
---
Bang–bang control describes an input signal, which often comes from optimality, while [on–off control](/dictionary/definitions/on-off-control) is a [feedback](/dictionary/definitions/feedback) law that switches between two values depending on the sign of the error.
An on–off [controller](/dictionary/definitions/controller) produces a bang–bang input, but a bang–bang input need not come from an on–off controller.
