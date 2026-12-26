---
published: false
title: Hybrid Arc vs. Solution of a Hybrid System
kind: hierarchy
areas: [dynamics]
summary: >
  Hybrid arcs and solutions of [hybrid systems](/dictionary/definitions/hybrid-system) are functions of the ordinary time $t$ and the number of jumps $j$, defined on [hybrid time domains](/dictionary/definitions/hybrid-time-domain).
  A [hybrid arc](/dictionary/definitions/hybrid-arc) is such a function that is [locally absolutely continuous](/dictionary/definitions/locally-absolutely-continuous) between jumps, and a hybrid arc satisfies no equations.
  A [solution of a hybrid system](/dictionary/definitions/solution-hybrid-system) is a hybrid arc that satisfies the system's conditions: the arc flows in the flow set $C$ according to the flow map $F$, and the arc jumps from the jump set $D$ according to the jump map $G$.
relation: solutions of a hybrid system ⊂ hybrid arcs
terms:
  - hybrid_arc
  - solution_hybrid_system
examples:
  - example: the_function_on_0_2_times_0_that_steps_from_0_to_1_at_t_eq_1
    why: >-
      The function on $[0, 2] \times \setdef{0}$ that steps from $0$ to $1$ at $t = 1$ changes value without a jump in its domain, so it is not a hybrid arc, and so it is a solution of no hybrid system.
      A function that records the change as a jump, from $(1, 0)$ to $(1, 1)$, can be a hybrid arc and a solution.
  - example: the_function_phi_t_0_eq_t_on_0_2_times_0_compared_with_the_timer
    why: >-
      The function $\phi(t, 0) = t$ on $[0, 2] \times \setdef{0}$ is a hybrid arc, but it is not a solution of the timer with $C = [0, 1]$ and $D = \setdef{1}$, because it flows past the flow set $C$ instead of jumping from $\tau = 1$.
  - example: the_function_that_jumps_from_0_to_1_at_t_eq_1_compared_with_xdot_eq_0_x_plus_eq_x_plus_1
  - example: a_solution_of_the_timer_dot_tau_eq_1_on_c_eq_0_1
see_also:
  - complete_vs_maximal_solutions
  - nominally_well_posed_vs_well_posed
  - hybrid_vs_switched_systems
---
## Notes

- A hybrid arc is to a solution of a [hybrid system](/dictionary/definitions/hybrid-system) what an [absolutely continuous](/dictionary/definitions/absolutely-continuous) function is to a solution of a [differential equation](/dictionary/definitions/differential-equation): being a hybrid arc is a requirement on the kind of function, and being a solution is a requirement that the function satisfy the system's equations.
- A hybrid arc can be a solution of one hybrid system and not of another, so whether a hybrid arc is a solution depends on the system, while whether a function is a hybrid arc does not.
- [Hybrid arcs](/dictionary/definitions/hybrid-arc) that are not solutions come up in the study of solutions.
  The graphical limit of a sequence of solutions can be a hybrid arc that is not a solution, when the hybrid system is not [nominally well-posed](/dictionary/definitions/nominally-well-posed).
  For example, see [the timer $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = (1/2, 1]$](/dictionary/examples/the-timer-dot-tau-eq-1-on-c-eq-0-1-tau-plus-eq-0-on-d-eq-open-1-2-1).
  Generalized solutions are hybrid arcs that satisfy weaker conditions than solutions: [Krasovskii solutions](/dictionary/definitions/krasovskii-solution) are solutions of a regularized system, and [Hermes solutions](/dictionary/definitions/hermes-solution) are limits of solutions under vanishing [perturbations](/dictionary/definitions/perturbation) of the state.
