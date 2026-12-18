---
published: false
title: Accessible vs. Small-Time Locally Controllable
kind: hierarchy
areas: [control]
summary: >
  Accessibility and small-time local controllability describe how much of the state space a nonlinear control system can reach from a point $\vect{x}_0$ in a short time.
  A system is [accessible](/dictionary/definitions/accessible-control-system) from $\vect{x}_0$ if the set of states it can reach has a nonempty interior, so it can move in every direction of the state space, though perhaps only to one side.
  A system is [small-time locally controllable](/dictionary/definitions/small-time-locally-controllable) (STLC) from $\vect{x}_0$ if, within every positive time, it can reach every state near $\vect{x}_0$, including the states behind it.
relation: STLC ⇒ accessible
terms:
  - accessible_control_system
  - small_time_locally_controllable
examples_note: >-
  Each row is a control system with inputs $\abs{u} \leq 1$, at the origin.
examples:
  - example: xdot_eq_u
  - example: dot_x_1_eq_x_2_dot_x_2_eq_u_double_integrator
  - example: dot_x_1_eq_u_dot_x_2_eq_x_1_squared
  - example: xdot_eq_x_plus_0_cdot_u
see_also:
  - kalman_rank_condition_vs_lie_algebra_rank_condition
---
## Checking each property

[Accessibility](/dictionary/definitions/accessible-control-system) of a [control-affine](/dictionary/definitions/control-affine) system with [analytic](/dictionary/definitions/analytic) fields is checked by the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition): the fields and their [Lie brackets](/dictionary/definitions/lie-bracket) at $\vect{x}_0$ must span the state space.
[Small-time local controllability](/dictionary/definitions/small-time-locally-controllable) needs more, because some brackets push the state only one way, like the bracket $(0, 2)$ of the system $\dot x_1 = u$, $\dot x_2 = x_1^2$, which comes from $\dot x_2 = x_1^2 \geq 0$.
See [this example](/dictionary/examples/dot-x-1-eq-u-dot-x-2-eq-x-1-squared).
Sufficient conditions for STLC, such as Sussmann's condition, require such "bad" brackets to be balanced by other brackets.

## Systems without drift

For a system $\dot{\vect{x}} = g_1(\vect{x}) u_1 + \dots + g_m(\vect{x}) u_m$ without drift and with analytic fields $g_i$, with inputs in a set that contains $\vect{0}$ in its interior and is symmetric about $\vect{0}$, accessibility from $\vect{x}_0$ implies small-time local controllability from $\vect{x}_0$.
