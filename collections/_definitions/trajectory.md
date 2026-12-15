---
title: Trajectory
term: trajectory
applies_to: dynamical systems
synonyms: [solution]
levels:
  high-school:
    text: |-
      Consider a system whose state changes over time according to a rule.
      A _trajectory_ of the system is a function $\vect{x}(t)$ that gives the state of the system at each time $t$ while obeying the rule.
  undergraduate:
    context: ordinary differential equations
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$ on $\reals^n$.
      A _trajectory_ of the system is a [differentiable](/dictionary/definitions/differentiable) function $\vect{x} : I \to \reals^n$, defined on an interval $I$, such that

      $$\dot{\vect{x}}(t) = f\bigl(\vect{x}(t)\bigr) \quad \text{for all } t \in I.$$
properties:
  - |-
    The [range](/dictionary/definitions/range-image) of a trajectory $\vect{x}$, without the times, is the [orbit](/dictionary/definitions/orbit) of the starting point (if $\vect{x}$ is a maximal solution).
  - |-
    If $f$ is [locally Lipschitz continuous](/dictionary/definitions/locally-lipschitz-continuous), then two trajectories that pass through the same state at the same time are equal on their common interval.
---
Some authors use "trajectory" for the set of states that a solution passes through, which this dictionary calls the [orbit](/dictionary/definitions/orbit).
In control theory, a trajectory often includes the input as well as the state: a pair of functions $(\vect{x}, \vect{u})$ that satisfies $\dot{\vect{x}} = f(\vect{x}, \vect{u})$.
