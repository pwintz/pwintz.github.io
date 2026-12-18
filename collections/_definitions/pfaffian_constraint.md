---
published: false
title: Pfaffian Constraint
term: Pfaffian constraint
applies_to: mechanical and control systems
levels:
  undergraduate:
    text: |-
      Consider a mechanical system with the configuration $\vect{q} \in \reals^n$ (its positions and [angles](/dictionary/definitions/angle-geometric-figure)).
      A _Pfaffian constraint_ is a constraint on the [velocity](/dictionary/definitions/velocity) $\dot{\vect{q}}$ of the form

      $$A(\vect{q}) \, \dot{\vect{q}} = \vect{0},$$

      where $A(\vect{q})$ is a $k \times n$ matrix whose entries are smooth functions of the configuration $\vect{q}$.
    figure:
      widget: pfaffian-constraint
      params:
        show: [circle, slope]
      alt: "The plane of configurations q = (x, y). For the Pfaffian constraint x ẋ + y ẏ = 0, the allowed velocities at each point form a line perpendicular to the row A(q) = [x y], and the point moves on circles about the origin; for ẋ + ẏ = 0, the allowed velocities are parallel everywhere. The configuration q can be moved."
  graduate:
    context: smooth manifolds
    text: |-
      Consider a mechanical system whose configurations form a smooth [manifold](/dictionary/definitions/manifold) $Q$.
      A _Pfaffian constraint_ on the system is given by [one-forms](/dictionary/definitions/one-form) $\omega_1, \dots, \omega_k$ on $Q$, and it allows a [velocity](/dictionary/definitions/velocity) $\dot{\vect{q}} \in T_{\vect{q}} Q$ at the configuration $\vect{q}$ if

      $$\omega_i(\vect{q})(\dot{\vect{q}}) = 0 \quad \text{for } i = 1, \dots, k.$$
properties:
  - |-
    At each configuration $\vect{q}$, the velocities allowed by a Pfaffian constraint form a vector subspace, the [null space](/dictionary/definitions/kernel) of $A(\vect{q})$.
  - |-
    Differentiating a constraint $h(\vect{q}) = \vect{0}$ on the configuration with respect to time gives the Pfaffian constraint

    $$\frac{\partial h}{\partial \vect{q}}(\vect{q}) \, \dot{\vect{q}} = \vect{0}.$$
  - |-
    A Pfaffian constraint is called _holonomic_ if it is equivalent to a constraint $h(\vect{q}) = \vect{c}$ on the configuration, and otherwise it is a [nonholonomic constraint](/dictionary/definitions/nonholonomic-constraint).
  - |-
    By the Frobenius theorem, a Pfaffian constraint with $A(\vect{q})$ of constant rank is holonomic if and only if the allowed [velocity](/dictionary/definitions/velocity) fields are closed under [Lie brackets](/dictionary/definitions/lie-bracket).
  - |-
    Row $i$ of $A(\vect{q})$ holds the coefficients of the [one-form](/dictionary/definitions/one-form) $\omega_i = a_{i1}(\vect{q}) \diff{q_1} + \dots + a_{in}(\vect{q}) \diff{q_n}$.
---
### Name and terminology

The name comes from Johann Friedrich Pfaff, who studied equations of the form $a_1(\vect{q}) \diff{q_1} + \dots + a_n(\vect{q}) \diff{q_n} = 0$ in [a paper presented to the Berlin Academy of Sciences in 1815](https://archive.org/details/abhandlungenderp14akad/page/n437/mode/1up).
Such equations are called _Pfaffian equations_, and their left sides are called _Pfaffian forms_.
Because a Pfaffian constraint is linear in the [velocity](/dictionary/definitions/velocity), it is also called a _linear velocity constraint_ or a constraint "linear in the velocities," even though $A(\vect{q})$ can depend on $\vect{q}$ in a nonlinear way.
See [Pfaffian constraint vs. linear constraint](/dictionary/distinctions/pfaffian-constraint-vs-linear-constraint).

### Variants

Some books allow a Pfaffian constraint to depend on time, or to have a nonzero right side, as in $A(\vect{q}, t) \, \dot{\vect{q}} + \vect{b}(\vect{q}, t) = \vect{0}$, which is affine in the velocity.
The most common Pfaffian constraint in robotics is rolling without slipping; see [this example](/dictionary/examples/a-unicycle-rolling-without-slipping).
