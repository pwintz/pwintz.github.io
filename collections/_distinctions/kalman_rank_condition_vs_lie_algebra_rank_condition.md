---
published: false
title: Kalman Rank Condition vs. Lie Algebra Rank Condition
kind: siblings
areas: [control]
summary: >
  The Kalman rank condition and the Lie algebra rank condition are rank tests on the directions in which a control system can move.
  The [Kalman rank condition](/dictionary/definitions/kalman-rank-condition) is for linear systems $\dot{\vect{x}} = A \vect{x} + B \vect{u}$: the columns of $B, A B, \dots, A^{n - 1} B$ must span $\reals^n$, and then the system is [controllable](/dictionary/definitions/controllable).
  The [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition) is for nonlinear [control-affine](/dictionary/definitions/control-affine) systems: the [vector fields](/dictionary/definitions/vector-field) and their iterated [Lie brackets](/dictionary/definitions/lie-bracket) must span $\reals^n$ at a point, and then the system is [accessible](/dictionary/definitions/accessible-control-system) from that point.
relation: >-
  For a linear system, the Kalman rank condition holds if and only if the Lie algebra rank condition holds at the origin.
terms:
  - kalman_rank_condition
  - lie_algebra_rank_condition
examples_note: >-
  The Lie algebra rank condition is checked at the origin, and the Kalman rank condition of a nonlinear system is checked on its linearization at the origin.
examples:
  - example: dot_x_1_eq_x_2_dot_x_2_eq_u_double_integrator
  - example: dot_x_1_eq_minus_x_1_dot_x_2_eq_x_2_plus_u
  - example: dot_x_1_eq_u_dot_x_2_eq_x_1_squared
see_also:
  - accessible_vs_small_time_locally_controllable
---
## Why the brackets are the products $A^k B$

For a linear system, the drift is $\vect{x} \mapsto A \vect{x}$ and the input fields are the constant columns $\vect{b}_i$ of $B$.
The [Lie bracket](/dictionary/definitions/lie-bracket) of the drift with $\vect{b}_i$ is the constant field $\pm A \vect{b}_i$, bracketing again gives $\pm A^2 \vect{b}_i$, and brackets of constant fields with each other are $\vect{0}$.
So at the origin, where the drift is $\vect{0}$, the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition) asks exactly for the columns of $B, A B, A^2 B, \dots$ to span $\reals^n$.

## Accessible but not controllable

The Lie algebra rank condition gives [accessibility](/dictionary/definitions/accessible-control-system), which is weaker than [controllability](/dictionary/definitions/controllable).
The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ satisfies it at the origin but cannot decrease $x_2$.
See [this example](/dictionary/examples/dot-x-1-eq-u-dot-x-2-eq-x-1-squared).
