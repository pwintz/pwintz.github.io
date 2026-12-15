---
published: false
title: Control Lyapunov Function
term: control Lyapunov function
applies_to: control systems
synonyms: [CLF]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A [Lyapunov function](/dictionary/definitions/lyapunov-function) shows that an [equilibrium](/dictionary/definitions/equilibrium) is [asymptotically stable](/dictionary/definitions/asymptotically-stable) by decreasing along every solution of a system.
#   For a system with an input, a weaker condition is enough to design a controller: at each state, some input must make the function decrease.
#   Such a function is a control Lyapunov function, and it guides the design of a stabilizing [feedback](/dictionary/definitions/feedback) law.
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with an [equilibrium](/dictionary/definitions/equilibrium) at the origin.
      A _control Lyapunov function_ for the system is a [continuously differentiable](/dictionary/definitions/continuously-differentiable), [positive definite](/dictionary/definitions/positive-definite-function), radially unbounded function $V$ such that for every $\vect{x} \neq \vect{0}$, some input $\vect{u}$ gives

      $$\nabla V(\vect{x}) \cdot f(\vect{x}, \vect{u}) < 0.$$
properties:
  - |-
    For [control-affine](/dictionary/definitions/control-affine) systems, a control Lyapunov function yields a [feedback](/dictionary/definitions/feedback) law that makes the origin [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable), for example through Sontag's universal formula (Artstein's theorem).
---
