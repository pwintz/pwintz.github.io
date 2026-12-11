---
published: false
title: Dissipative System
term: dissipative
applies_to: input-output systems
levels:
  graduate:
    context: systems with inputs and outputs (Willems)
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with the [output](/dictionary/definitions/output-control-system) $\vect{y} = h(\vect{x}, \vect{u})$, and a function $w(\vect{u}, \vect{y})$, called the _supply rate_.
      The system is _dissipative_ with respect to $w$ if there is a [storage function](/dictionary/definitions/storage-function) $V \geq 0$ of the state such that, along every solution and for every $t \geq 0$, the _dissipation inequality_ holds:

      $$V\bigl(\vect{x}(t)\bigr) - V\bigl(\vect{x}(0)\bigr) \leq \int_0^t w\bigl(\vect{u}(\tau), \vect{y}(\tau)\bigr) \diff{\tau}.$$
properties:
  - |-
    A system is [passive](/dictionary/definitions/passive) if and only if it is dissipative with respect to the supply rate

    $$w(\vect{u}, \vect{y}) = \vect{u}\trans \vect{y}.$$
  - |-
    A system has [$L^2$ gain](/dictionary/definitions/finite-l2-gain) at most $\gamma$ if it is dissipative with respect to the supply rate

    $$w(\vect{u}, \vect{y}) = \gamma^2 \norm{\vect{u}}^2 - \norm{\vect{y}}^2.$$
  - |-
    If the [storage function](/dictionary/definitions/storage-function) $V$ is [differentiable](/dictionary/definitions/differentiable), then the dissipation inequality is equivalent to the _rate inequality_

    $$\nabla V(\vect{x}) \cdot f(\vect{x}, \vect{u}) \leq w\bigl(\vect{u}, h(\vect{x}, \vect{u})\bigr).$$
  - |-
    The _dissipation equality_ splits the supplied [energy](/dictionary/definitions/energy) into the stored energy and the dissipated energy $d(t) \geq 0$:

    $$\int_0^t w\bigl(\vect{u}(\tau), \vect{y}(\tau)\bigr) \diff{\tau} = V\bigl(\vect{x}(t)\bigr) - V\bigl(\vect{x}(0)\bigr) + d(t).$$
  - |-
    If dissipative systems are connected so that their supply rates cancel, then the sum of their [storage functions](/dictionary/definitions/storage-function) is a candidate [Lyapunov function](/dictionary/definitions/lyapunov-function) for the interconnection.
  - |-
    For a linear system and a quadratic supply rate, dissipativity is equivalent to a linear matrix inequality, by the [Kalman–Yakubovich–Popov lemma](/dictionary/definitions/kyp-lemma).
---
### Other meanings of "dissipative"

In the theory of dynamical systems without inputs (following Levinson), a system is called _dissipative_ if there is a [bounded](/dictionary/definitions/bounded) set that every solution eventually enters and never leaves.
That meaning is unrelated to supply rates.

In physics, a dissipative system is one that loses [energy](/dictionary/definitions/energy), for example through friction or electrical [resistance](/dictionary/definitions/resistance).
