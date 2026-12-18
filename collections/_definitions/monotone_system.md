---
published: false
title: Monotone System
term: monotone system
applies_to: dynamical systems
synonyms: [order-preserving system]
levels:
  graduate:
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$ on $\reals^n$, and order $\reals^n$ entry by entry: $\vect{x} \leq \vect{y}$ if $x_i \leq y_i$ for every $i$.
      The system is _monotone_ if its flow preserves the order: for all initial states $\vect{x}_0 \leq \vect{y}_0$ and every time $t \geq 0$ at which both solutions exist,

      $$\vect{x}(t) \leq \vect{y}(t),$$

      where $\vect{x}(t)$ and $\vect{y}(t)$ are the solutions from $\vect{x}_0$ and $\vect{y}_0$.
properties:
  - |-
    Kamke's condition: a system with a [continuously differentiable](/dictionary/definitions/continuously-differentiable) [vector field](/dictionary/definitions/vector-field) $f$ on a [convex set](/dictionary/definitions/convex-set) is monotone for the entrywise order if and only if every off-diagonal [entry](/dictionary/definitions/matrix-entry) of the [Jacobian matrix](/dictionary/definitions/jacobian) $D f(\vect{x})$ is nonnegative at every $\vect{x}$.
  - |-
    A [linear system](/dictionary/definitions/linear-system) $\dot{\vect{x}} = A \vect{x}$ is monotone for the entrywise order if and only if every off-diagonal [entry](/dictionary/definitions/matrix-entry) of $A$ is nonnegative.
  - |-
    Every scalar system $\dot{x} = f(x)$ with a [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous) $f$ is monotone, because two solutions cannot cross.
---
### Monotone systems and monotonic functions

A monotone system is one whose [flow map](/dictionary/definitions/flow) $\vect{x}_0 \mapsto \vect{x}(t)$ is a [monotone function](/dictionary/definitions/monotonic-function) for each time $t \geq 0$, in the sense of partial orders.
It does not mean that the state $\vect{x}(t)$ increases or decreases with time.

### Other orders

More generally, a system is monotone with respect to a closed convex [cone](/dictionary/definitions/cone) $K$ if $\vect{y}_0 - \vect{x}_0 \in K$ implies $\vect{y}(t) - \vect{x}(t) \in K$ for every $t \geq 0$.
The entrywise order uses the nonnegative orthant as $K$, and other orthants describe systems in which some [variables](/dictionary/definitions/variable) inhibit others.

### Uses

Monotone systems model networks in biology and chemistry in which each variable activates the others, and their solutions are easier to analyze.
Hirsch's theorem states that, for a strongly monotone system, almost every [bounded](/dictionary/definitions/bounded) solution converges to the set of equilibria, so such systems have no attracting [periodic orbits](/dictionary/definitions/periodic-orbit) or chaos.

### Monotone control systems

A control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ is called monotone if larger initial states and larger inputs give larger solutions.
