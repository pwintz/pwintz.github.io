---
published: false
title: Common Lyapunov Function
term: common Lyapunov function
applies_to: families of systems
levels:
  graduate:
    text: |-
      Consider a family of systems $\dot{\vect{x}} = f_p(\vect{x})$, $p \in \mathcal{P}$, such as the subsystems of a [switched system](/dictionary/definitions/switched-system), each with an [equilibrium](/dictionary/definitions/equilibrium) at $\vect{0}$.
      A _common Lyapunov function_ for the family is a single function $V$ that is a [Lyapunov function](/dictionary/definitions/lyapunov-function) for every system in the family: $V$ is [positive definite](/dictionary/definitions/positive-definite-function), and there is a positive definite function $W$ such that, for every $p \in \mathcal{P}$ and every $\vect{x}$,

      $$\nabla V(\vect{x}) \cdot f_p(\vect{x}) \leq -W(\vect{x}).$$
properties:
  - |-
    If a family of systems has a radially unbounded common Lyapunov function, then the [switched system](/dictionary/definitions/switched-system) $\dot{\vect{x}} = f_{\sigma(t)}(\vect{x})$ is [uniformly globally asymptotically stable](/dictionary/definitions/uniformly-globally-asymptotically-stable) for every switching signal $\sigma$.
  - |-
    Conversely, if the [switched system](/dictionary/definitions/switched-system) is [uniformly globally asymptotically stable](/dictionary/definitions/uniformly-globally-asymptotically-stable) for every switching signal and the family is [compact](/dictionary/definitions/compact), then a common Lyapunov function exists, but it need not be quadratic, even if every subsystem is linear.
  - |-
    For linear subsystems $\dot{\vect{x}} = A_p \vect{x}$, a common quadratic [Lyapunov function](/dictionary/definitions/lyapunov-function) $V(\vect{x}) = \vect{x}\trans P \vect{x}$ exists if and only if the linear matrix inequalities

    $$P \succ 0, \qquad A_p\trans P + P A_p \prec 0 \quad \text{for every } p \in \mathcal{P}$$

    have a common solution $P$.
  - |-
    If the matrices $A_p$ are [Hurwitz](/dictionary/definitions/hurwitz-matrix) and commute with each other, then a common quadratic [Lyapunov function](/dictionary/definitions/lyapunov-function) exists.
  - |-
    If no common Lyapunov function exists, then stability can still hold for restricted switching, which [multiple Lyapunov functions](/dictionary/definitions/multiple-lyapunov-functions) or a [dwell time](/dictionary/definitions/dwell-time) can prove.
---
In papers on [switched systems](/dictionary/definitions/switched-system), "CLF" sometimes abbreviates "common Lyapunov function," which clashes with the more common abbreviation of [control Lyapunov function](/dictionary/definitions/control-lyapunov-function).
Writing the name out avoids the clash.
