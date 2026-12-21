---
published: false
title: Fixed-Time Stable
term: fixed-time stable
applies_to: equilibria of dynamical systems
synonyms: [fixed-time stability]
levels:
  graduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x})$ with an [equilibrium](/dictionary/definitions/equilibrium) at $\vect{0}$, and, for each initial state $\vect{x}_0$, let $T(\vect{x}_0)$ be the time at which the solution from $\vect{x}_0$ reaches $\vect{0}$, called the _settling time_.
      The equilibrium is _fixed-time stable_ if

      1. the equilibrium is globally [finite-time stable](/dictionary/definitions/finite-time-stable), and
      2. there is a number $T_{\max}$ such that $T(\vect{x}_0) \leq T_{\max}$ for every initial state $\vect{x}_0$.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-0.5, 10]
        y: [-0.9, 7]
        var_tex: 'x_0'
        y_var: 'T(x_0)'
        choice_label: 'The equilibrium is'
        choices:
          - label: Fixed-time stable
            curves:
              - { f: "2 atan(sqrt(x))", from: 0, color: 0, key: '\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)' }
            segments:
              - { from: [-0.5, 3.1416], to: [10, 3.1416], color: 6, dash: true, key: 'T_{\max} = \pi' }
            probe:
              at: 2
              from: 0
              name: 'x_0'
              values:
                - { curve: 0, tex: 'T(x_0)', suffix: '\leq T_{\max} = \pi' }
          - label: Finite-time stable, but not fixed-time stable
            curves:
              - { f: "2 sqrt(x)", from: 0, color: 1, key: '\dot{x} = -\operatorname{sign}(x) \sqrt{\abs{x}}' }
            probe:
              at: 2
              from: 0
              name: 'x_0'
              values:
                - { curve: 0, tex: 'T(x_0)' }
      alt: "The settling time T(x_0) against the initial state x_0, and an initial state x_0 that the reader drags along the horizontal axis, with T(x_0) worked out. The reader chooses the system. For ẋ = −sign(x)(√|x| + |x|^(3/2)), the settling time 2 arctan √x_0 stays below π at every x_0, so the equilibrium is fixed-time stable with T_max = π. For ẋ = −sign(x) √|x|, the settling time 2√x_0 grows without bound as x_0 grows, so the equilibrium is finite-time stable but not fixed-time stable."
properties:
  - |-
    Every fixed-time stable [equilibrium](/dictionary/definitions/equilibrium) is [finite-time stable](/dictionary/definitions/finite-time-stable) and [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable).
  - |-
    If a [positive definite](/dictionary/definitions/positive-definite-function), radially unbounded function $V$ satisfies

    $$\dot{V}(\vect{x}) \leq -a V(\vect{x})^p - b V(\vect{x})^q$$

    for numbers $a, b > 0$ and $0 < p < 1 < q$, then the origin is fixed-time stable, with $T_{\max} = 1 / (a (1 - p)) + 1 / (b (q - 1))$.
---
### Why fixed time

For a [finite-time stable](/dictionary/definitions/finite-time-stable) [equilibrium](/dictionary/definitions/equilibrium), solutions from farther away can take longer to arrive, without a bound.
Fixed-time stability guarantees arrival by $T_{\max}$ from every initial state, so the bound can be chosen in a design without knowing the initial state.
A term that grows faster than linearly, such as $-x^3$, pulls in distant states quickly, and a term that is not Lipschitz at $0$, such as $-\operatorname{sign}(x) \sqrt{\abs{x}}$, finishes the convergence in finite time.

### Prescribed-time stability

In _prescribed-time stability_, the bound $T_{\max}$ can be set to every desired value by a parameter of the [controller](/dictionary/definitions/controller), usually with a time-varying gain that grows near $T_{\max}$.
