---
published: false
title: Admissible vs. Viable vs. Safe Trajectory
kind: siblings
areas: [control, dynamics]
summary: >
  Admissible, viable, and safe trajectories are trajectories of a control system that respect constraints, and they differ in which constraints count and for how long.
  An [admissible trajectory](/dictionary/definitions/admissible-trajectory) up to a horizon $N$, as in [model predictive control](/dictionary/definitions/model-predictive-control), uses inputs in the input constraint set and keeps its states in the [state constraint set](/dictionary/definitions/admissible-set) up to step $N$.
  A [viable trajectory](/dictionary/definitions/viable-trajectory) in a set $K$ stays in $K$ forever, whatever its inputs.
  A [safe trajectory](/dictionary/definitions/safe-trajectory) never enters a given unsafe set.
relation:
  - context: 'For a trajectory that is admissible up to every horizon $N$:'
    relation: 'admissible ⇒ viable in the state constraint set'
  - context: 'For every unsafe set that does not meet $K$:'
    relation: 'viable in $K$ ⇒ safe'
terms:
  - admissible_trajectory
  - viable_trajectory
  - safe_trajectory
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-0.5, 6.5]
    y: [-3.5, 3.5]
    var: k
    y_var: x_k
    curves:
      - { f: "0", from: 0, to: 6, discrete: true, color: 0, key: 'u_k = 0' }
      - { f: "(1 - (-1)^k)/2", from: 0, to: 6, discrete: true, color: 1, key: 'u_k = (-1)^k' }
      - { f: "k/2", from: 0, to: 6, discrete: true, color: 2, key: 'u_k = 1/2' }
      - { f: "-k/2", from: 0, to: 6, discrete: true, color: 4, key: 'u_k = -1/2' }
    segments:
      - { from: [-0.5, 1], to: [6.5, 1], color: 6, dash: true, key: '\text{bounds of } \mathbb{X} = [-1, 1]' }
      - { from: [-0.5, -1], to: [6.5, -1], color: 6, dash: true }
      - { from: [-0.5, 2], to: [6.5, 2], color: 3, key: '\text{edge of } X_u = [2, \infty)' }
  alt: "The four trajectories of x(k+1) = x(k) + u(k) from 0 in the examples, for k from 0 to 6, with the bounds −1 and 1 of the state constraint set and the edge 2 of the unsafe set. The trajectory with u = 0 stays at 0; the one with u alternating between 1 and −1 moves between 0 and 1; the one with u = 1/2 rises past 1 and reaches 2; and the one with u = −1/2 falls past −1."
examples_note: >-
  Each row is a trajectory of $x_{k + 1} = x_k + u_k$ from $x_0 = 0$, with the state constraint set $\mathbb{X} = [-1, 1]$, the input constraint set $\mathbb{U} = [-1/2, 1/2]$, and the unsafe set $X_u = [2, \infty)$.
  Admissible means admissible up to every horizon $N$, and viable means viable in $K = \mathbb{X}$.
examples:
  - example: the_trajectory_of_x_k_plus_1_eq_x_k_plus_u_k_from_0_with_u_k_eq_0
  - example: the_trajectory_of_x_k_plus_1_eq_x_k_plus_u_k_from_0_with_u_k_eq_minus_1_to_the_k
  - example: the_trajectory_of_x_k_plus_1_eq_x_k_plus_u_k_from_0_with_u_k_eq_minus_1_over_2
  - example: the_trajectory_of_x_k_plus_1_eq_x_k_plus_u_k_from_0_with_u_k_eq_1_over_2
see_also:
  - forward_invariant_vs_weakly_forward_invariant_vs_controlled_invariant
  - types_of_dynamic_set_invariance
---
## Inputs and horizons

Admissibility checks the inputs as well as the states, so a [trajectory](/dictionary/definitions/trajectory) that stays in the [state constraint set](/dictionary/definitions/admissible-set) with inputs that are too large is viable but not admissible.
Admissibility up to a horizon $N$ says nothing about the states after step $N$, so [model predictive control](/dictionary/definitions/model-predictive-control) adds a terminal constraint, such as a [controlled invariant](/dictionary/definitions/controlled-invariant) terminal set, to make sure that admissible trajectories can be continued forever.

## Constraint sets and unsafe sets

A [viability](/dictionary/definitions/viable-trajectory) problem names the set $K$ where the state must stay, and a safety problem names the set $X_u$ where it must not go.
Taking $K$ to be the [complement](/dictionary/definitions/complement-of-set) of $X_u$ turns one into the other.
