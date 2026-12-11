---
published: false
title: Nominally Well-Posed vs. Well-Posed Hybrid Systems
kind: hierarchy
areas: [dynamics]
summary: >
  Nominal well-posedness and well-posedness are properties of a [hybrid system](/dictionary/definitions/hybrid-system) that require [graphically convergent](/dictionary/definitions/graphically-convergent) sequences of solutions to converge to solutions.
  A [nominally well-posed](/dictionary/definitions/nominally-well-posed) hybrid system has this property for sequences of its own solutions.
  A [well-posed](/dictionary/definitions/well-posed-hybrid-system) hybrid system also has this property for sequences of solutions of ever smaller [perturbations](/dictionary/definitions/rho-perturbation) of the system, so properties of a well-posed hybrid system, such as the stability of a [compact](/dictionary/definitions/compact) set, are robust to small [perturbations](/dictionary/definitions/perturbation).
relation: well-posed ⊂ nominally well-posed
terms:
  - nominally_well_posed
  - well_posed_hybrid_system
examples:
  - example: the_bouncing_ball_as_a_hybrid_system
  - example: xdot_eq_f_x_where_f_x_eq_1_for_x_neq_0_and_f_0_eq_minus_1
    why: >-
      The hybrid system $\dot{x} = f(x)$, where $f(x) = 1$ for $x \neq 0$ and $f(0) = -1$, is nominally well-posed but not well-posed.
      The system's own solutions $x(t) = x(0) + t$ pass through $0$ without stopping, so the value $f(0)$ does not affect them, and their graphical limits are solutions.
      Every perturbation, however small, mixes the values $1$ and $-1$ of $f$ near $0$, which lets solutions of the perturbations stay at $0$, and their limit $x(t) = 0$ is not a solution.
  - example: the_timer_dot_tau_eq_1_on_c_eq_0_1_tau_plus_eq_0_on_d_eq_open_1_2_1
see_also:
  - hybrid_arc_vs_solution_hybrid_system
  - complete_vs_maximal_solutions
  - hybrid_vs_switched_systems
---
## Notes

### Graphical convergence

Solutions of a hybrid system from nearby initial states jump at nearby but different times, so the solutions need not share a domain, and the solutions are compared through their graphs.
The definitions of nominal well-posedness and well-posedness use [graphical convergence](/dictionary/definitions/graphically-convergent): a sequence of solutions converges if the graphs of the solutions converge as sets.
For example, see [the maximal solutions $\phi_i$ of the timer $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = \setdef{1}$ from $\tau = 1/i$](/dictionary/examples/the-maximal-solutions-of-the-timer-from-tau-eq-1-over-i).

### Why perturbations matter

A [nominally well-posed](/dictionary/definitions/nominally-well-posed) hybrid system can still change completely under arbitrarily small [perturbations](/dictionary/definitions/perturbation), such as noise in the measured state that decides whether the system flows or jumps.
Well-posedness rules this out: if a hybrid system is well-posed, then limits of solutions of vanishing perturbations are solutions of the system itself, and a [compact](/dictionary/definitions/compact) set that is [pre-asymptotically stable](/dictionary/definitions/pre-asymptotically-stable) stays pre-asymptotically stable under small enough perturbations.

### The hybrid basic conditions

If a hybrid system satisfies the [hybrid basic conditions](/dictionary/definitions/hybrid-basic-conditions), then the system is well-posed, and so the system is nominally well-posed.
The hybrid basic conditions are easy to check, so the hybrid basic conditions are the usual way to show that a hybrid system is well-posed.
For example, see [the bouncing ball as a hybrid system](/dictionary/examples/the-bouncing-ball-as-a-hybrid-system), which satisfies the hybrid basic conditions.

### Source

Nominally well-posed and well-posed [hybrid systems](/dictionary/definitions/hybrid-system) are defined in Goebel, Sanfelice, and Teel, _Hybrid Dynamical Systems_ (2012), Chapter 6.
