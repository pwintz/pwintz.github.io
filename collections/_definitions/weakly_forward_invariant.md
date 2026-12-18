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
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [0, 5]
        y: [-1.2, 1.5]
        var: t
        y_var: x
        curves:
          - { f: "-(1 - t/2)^2", from: 0, to: 2, ends: "[ ", color: 0, key: '\text{a solution of } \dot{x} = \sqrt{\abs{x}} \text{ from } {-1} \text{ that stays in } S = [-1, 0]' }
          - { f: "0", from: 2, color: 0 }
          - { f: "(t - 2)^2/4", from: 2, color: 1, key: '\text{solutions from } {-1} \text{ that leave } S' }
          - { f: "(t - 3)^2/4", from: 3, color: 1 }
          - { f: "(t - 4)^2/4", from: 4, color: 1 }
      alt: "Solutions of ẋ = √|x| from −1 over time. Each one rises to 0 at the time 2. One stays at 0 forever, inside S = [−1, 0], so S is weakly forward invariant; the others stay at 0 for a while and then leave S."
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
