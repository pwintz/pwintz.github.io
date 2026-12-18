---
published: false
title: Forward Invariant vs. Weakly Forward Invariant vs. Controlled Invariant
kind: siblings
areas: [dynamics, control, set-valued-analysis]
summary: >
  Forward invariance, weak forward invariance, and controlled invariance each say that solutions starting in a set $S$ can stay in $S$, but they differ in which solutions must stay.
  A set is [forward invariant](/dictionary/definitions/forward-invariant) if every solution that starts in it stays in it.
  A set is [weakly forward invariant](/dictionary/definitions/weakly-forward-invariant) if, from each of its points, at least one solution stays in it, which is weaker when solutions are not unique.
  A set is [controlled invariant](/dictionary/definitions/controlled-invariant) for a control system if, from each of its points, some admissible input keeps the solution in it.
relation: >-
  For a system with unique, complete solutions, forward invariance and weak forward invariance are the same.
  A set is controlled invariant for $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with $\vect{u} \in U$ if and only if it is weakly forward invariant for the differential inclusion $\dot{\vect{x}} \in f(\vect{x}, U)$, under mild conditions on $f$ and $U$.
terms:
  - forward_invariant
  - weakly_forward_invariant
  - controlled_invariant
examples_note: >-
  For a control system with inputs in $U$, forward invariance and weak forward invariance are those of the differential inclusion $\dot{\vect{x}} \in f(\vect{x}, U)$.
examples:
  - example: minus_1_1_for_xdot_eq_minus_x
  - example: 1_2_for_xdot_eq_minus_x
  - example: k_eq_minus_1_0_for_xdot_eq_sqrt_abs_x
  - example: 0_1_for_xdot_eq_u_with_u_leq_1
  - example: 0_1_for_xdot_eq_1_plus_u_with_u_leq_1_over_2
see_also:
  - types_of_dynamic_set_invariance
  - admissible_vs_viable_vs_safe_trajectory
---
## Strong and weak

Authors who study systems with nonunique solutions, such as differential inclusions and [hybrid systems](/dictionary/definitions/hybrid-system), often say _strongly forward invariant_ for [forward invariant](/dictionary/definitions/forward-invariant), to contrast it with [weakly forward invariant](/dictionary/definitions/weakly-forward-invariant).
In [viability theory](/dictionary/definitions/viability-kernel), a weakly forward invariant set is said to be _viable_ under the system, and a strongly forward invariant set is said to be _invariant_ under it.

## Choosing the input

Controlled invariance asks for an input for each initial state, and in control design the goal is usually a single feedback law $\vect{u} = k(\vect{x})$ that makes $S$ forward invariant for the [closed-loop](/dictionary/definitions/closed-loop) system.
A feedback law that makes $S$ forward invariant shows that $S$ is [controlled invariant](/dictionary/definitions/controlled-invariant).
