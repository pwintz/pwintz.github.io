---
published: false
title: Weakly Forward Invariant
term: weakly forward invariant
applies_to: sets and dynamical systems
levels:
  graduate:
    context: systems with nonunique solutions
    text: |-
      Consider a dynamical system whose solutions from a given initial state need not be unique, such as a [differential inclusion](/dictionary/definitions/set-valued-map) $\dot{\vect{x}} \in F(\vect{x})$ or a [hybrid system](/dictionary/definitions/hybrid-system), and a set $S$ of states.
      The set $S$ is _weakly forward invariant_ if, from every point $\vect{\xi} \in S$, at least one [complete](/dictionary/definitions/complete-solution) solution starting at $\vect{\xi}$ stays in $S$ for all time in its domain.
    figure:
      widget: weak-invariance
      aspect: 4 / 3
      alt: "Solutions of ẋ = √|x| over time from a point ξ of a set S of states. From ξ < 0, every solution rises to 0 at the time 2√|ξ|; one stays at 0 for ever, and the others wait at 0 for a while and then rise without bound. The reader drags ξ within S, and chooses among sets that are weakly forward invariant, such as S = [−1, 0], where the solution that stays at 0 stays in S, and sets that aren't, such as S = [0, 1], where the only solution from ξ > 0 leaves S."
properties:
  - |-
    A [forward invariant](/dictionary/definitions/forward-invariant) set $S$ is weakly forward invariant if each point of $S$ has at least one complete solution.
  - |-
    If every initial state has exactly one solution, and that solution is complete, then a set is weakly forward invariant if and only if it is [forward invariant](/dictionary/definitions/forward-invariant).
  - |-
    A set $S$ is [controlled invariant](/dictionary/definitions/controlled-invariant) for $\dot{\vect{x}} = f(\vect{x}, \vect{u})$, $\vect{u} \in U$, if and only if $S$ is weakly forward invariant for the differential inclusion $\dot{\vect{x}} \in f(\vect{x}, U)$.
---
### Weak and strong invariance

In the theory of differential inclusions, forward invariance is called _strong_ invariance, because it requires every solution to stay in the set, and weak forward invariance is also called _viability_.
A set is _weakly invariant_ if it is weakly forward invariant and weakly backward invariant.

### Completeness

Requiring a complete solution rules out solutions that stop: without it, the solution that consists only of its initial point would make every set weakly forward invariant for some systems.
Some authors, especially for differential inclusions on a [closed set](/dictionary/definitions/closed-set), ask only for a solution that stays in $S$ on its whole domain.
