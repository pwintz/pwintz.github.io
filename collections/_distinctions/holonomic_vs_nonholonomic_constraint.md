---
published: false
title: Holonomic Constraint vs. Nonholonomic Constraint
kind: siblings
areas: [physics, control, geometry]
summary: >
  Holonomic and nonholonomic constraints restrict how a mechanical system can move, and they differ in whether the restriction is on where the system can be or only on how it can move.
  A [holonomic constraint](/dictionary/definitions/holonomic-constraint) is an equation $h(\vect{q}) = 0$ in the configuration $\vect{q}$, such as a bead on a wire, so it confines the system to a smaller set of configurations.
  A [nonholonomic constraint](/dictionary/definitions/nonholonomic-constraint) restricts the velocities, such as a wheel that cannot slide sideways, and it cannot be integrated to an equation in the configuration, so the system can still reach every configuration by maneuvering.
terms:
  - holonomic_constraint
  - nonholonomic_constraint
examples:
  - example: a_bead_on_the_straight_wire_x_plus_y_eq_1
  - example: a_pendulum_with_a_rigid_rod_of_length_l
  - example: the_velocity_constraint_xdot_plus_ydot_eq_0
  - example: a_unicycle_rolling_without_slipping
see_also:
  - pfaffian_constraint_vs_linear_constraint
---
## Velocity constraints that are holonomic

A constraint on velocities, such as $\dot{x} + \dot{y} = 0$, can still be holonomic, if it is the time derivative of an equation in the configuration, such as $x + y = c$.
A [Pfaffian constraint](/dictionary/definitions/pfaffian-constraint) $A(\vect{q}) \dot{\vect{q}} = \vect{0}$ is holonomic if and only if the [distribution](/dictionary/definitions/distribution-differential-geometry) of allowed velocities is [integrable](/dictionary/definitions/integrable-distribution), and, by the Frobenius theorem, this holds if and only if the distribution is closed under [Lie brackets](/dictionary/definitions/lie-bracket).

## Parallel parking

A car cannot move sideways, but it can reach a parking spot beside it by moving forward and backward while turning.
The sideways motion comes from the Lie bracket of the allowed motions, and it is the reason a [nonholonomic constraint](/dictionary/definitions/nonholonomic-constraint) does not reduce the set of [reachable](/dictionary/definitions/reachable) configurations.
