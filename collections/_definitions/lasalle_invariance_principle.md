---
published: false
title: LaSalle's Invariance Principle
term: LaSalle's invariance principle
applies_to: autonomous dynamical systems
synonyms: [LaSalle invariance principle, Krasovskii–LaSalle principle, invariance principle]
levels:
  undergraduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x})$, a [compact](/dictionary/definitions/compact) set $\Omega$ that is [forward invariant](/dictionary/definitions/forward-invariant), and a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $V$ such that, for every $\vect{x} \in \Omega$,

      $$\dot{V}(\vect{x}) = \nabla V(\vect{x}) \cdot f(\vect{x}) \leq 0.$$

      _LaSalle's invariance principle_ is the theorem that every solution that starts in $\Omega$ converges to the largest [invariant](/dictionary/definitions/invariant) [subset](/dictionary/definitions/subset) of

      $$E = \setdef{\vect{x} \in \Omega \suchthat \dot{V}(\vect{x}) = 0}.$$
properties:
  - |-
    _Barbashin–Krasovskii theorem:_ Let $\vect{0}$ be an [equilibrium](/dictionary/definitions/equilibrium) of $\dot{\vect{x}} = f(\vect{x})$, and let $V$ be a [positive definite](/dictionary/definitions/positive-definite-function) function such that $\dot{V}(\vect{x}) \leq 0$ for every $\vect{x}$.
    If the only solution that stays in the set where $\dot{V} = 0$ is the solution $\vect{x}(t) = \vect{0}$, then $\vect{0}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    If $V$ is also radially unbounded, then $\vect{0}$ is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable).
  - |-
    LaSalle's invariance principle proves convergence with a function $V$ whose derivative $\dot{V}$ is only negative semidefinite, where [Lyapunov's direct method](/dictionary/definitions/lyapunov-direct) needs $\dot{V}$ to be negative definite to prove asymptotic stability.
  - |-
    The function $V$ in LaSalle's invariance principle need not be positive definite.
  - |-
    The [compactness](/dictionary/definitions/compact) of $\Omega$ makes the solutions [bounded](/dictionary/definitions/bounded) and makes $V\bigl(\vect{x}(t)\bigr)$ converge, because $V$ is bounded below on $\Omega$ and decreases along solutions.
  - |-
    LaSalle's invariance principle does not hold for time-varying systems in general, where [Barbalat's lemma](/dictionary/definitions/barbalats-lemma) is often used instead.
---
LaSalle is pronounced "la-saw."
The principle is named after Joseph P. LaSalle, who published it in 1960, and Nikolay N. Krasovskii, who proved a special case.

The notation $\dot{V}(\vect{x})$ means the [Lie derivative](/dictionary/definitions/lie-derivative) $L_f V(\vect{x})$, which is the rate of change of $V$ along the solution through $\vect{x}$.

Invariance principles have been extended to [hybrid systems](/dictionary/definitions/hybrid-system) by Sanfelice, Goebel, and Teel (2007).
