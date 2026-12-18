---
published: false
title: Bifurcation
term: bifurcation
applies_to: dynamical systems with a parameter
levels:
  high-school:
    text: |-
      Consider a system that changes over time and that depends on a setting, called a parameter, such as a pendulum whose length can be adjusted.
      A _bifurcation_ is a sudden change in the kind of long-term behavior of the system as the parameter passes through a particular value, such as two [equilibria](/dictionary/definitions/equilibrium) merging and disappearing.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        var: m
        var_tex: '\mu'
        y_var: 'x'
        x: [-2, 1.5]
        y: [-1.8, 1.8]
        curves:
          - { f: "-sqrt(-m)", from: -2, to: 0, color: 0, key: '\text{stable equilibrium of } \dot{x} = \mu + x^2' }
          - { f: "sqrt(-m)", from: -2, to: 0, dash: true, color: 1, key: '\text{unstable equilibrium of } \dot{x} = \mu + x^2' }
      alt: "The equilibria of ẋ = μ + x² against the parameter μ: for μ below 0, a stable equilibrium at −√(−μ) and an unstable equilibrium at √(−μ); the two equilibria merge at 0 when μ = 0, and for μ above 0 there are no equilibria."
  undergraduate:
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x}, \mu)$ that depends on a parameter $\mu$.
      A _bifurcation_ occurs at a value $\mu_0$ of the parameter if the phase portrait changes qualitatively as $\mu$ passes through $\mu_0$: every interval around $\mu_0$ contains a value $\mu$ for which the solutions of $\dot{\vect{x}} = f(\vect{x}, \mu)$ are not the solutions of $\dot{\vect{x}} = f(\vect{x}, \mu_0)$ moved by a [homeomorphism](/dictionary/definitions/homeomorphism) that preserves the direction of time.
      The value $\mu_0$ is called a _bifurcation value_.
properties:
  - |-
    A bifurcation of an [equilibrium](/dictionary/definitions/equilibrium) occurs only where the equilibrium is not [hyperbolic](/dictionary/definitions/hyperbolic-equilibrium).
  - |-
    At a bifurcation of an [equilibrium](/dictionary/definitions/equilibrium), the number of equilibria, their stability, or both can change.
---
### Standard bifurcations

Near a bifurcation, a system of one [variable](/dictionary/definitions/variable) can often be changed into one of a few _normal forms_:

- _Saddle-node_: $\dot{x} = \mu + x^2$. Two equilibria merge at $\mu = 0$ and disappear. See [this example](/dictionary/examples/the-saddle-node-bifurcation-of-xdot-eq-mu-plus-x-squared-at-mu-eq-0).
- _Transcritical_: $\dot{x} = \mu x - x^2$. Two equilibria cross at $\mu = 0$ and exchange their stability.
- _Pitchfork_: $\dot{x} = \mu x - x^3$. One stable [equilibrium](/dictionary/definitions/equilibrium) becomes unstable at $\mu = 0$, and two new stable equilibria appear beside it. See [this example](/dictionary/examples/the-pitchfork-bifurcation-of-xdot-eq-mu-x-minus-x-cubed-at-mu-eq-0).

In two or more dimensions, a _Hopf bifurcation_ occurs when a pair of complex [eigenvalues](/dictionary/definitions/eigenvalue) of the [Jacobian](/dictionary/definitions/jacobian) crosses the imaginary axis, and a [limit cycle](/dictionary/definitions/limit-cycle) appears around the equilibrium.

### Bifurcation diagrams

A _bifurcation diagram_ plots the equilibria (or other long-term behavior, such as the [amplitude](/dictionary/definitions/amplitude) of a limit cycle) against the parameter $\mu$, with stable and unstable branches drawn differently.

### Local and global bifurcations

The bifurcations above are _local_: they can be found from $f$ near an equilibrium.
A _global_ bifurcation, such as a limit cycle colliding with a saddle, changes the phase portrait far from every equilibrium.
