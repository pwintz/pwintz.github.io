---
published: false
title: Pfaffian Constraint vs. Linear Constraint
kind: siblings
areas: [control, physics]
summary: >
  Constraints limit how a mechanical system can be placed or how it can move, and both of these kinds of constraints are described as "linear."
  A [linear constraint](/dictionary/definitions/linear-constraint) is linear in its [variables](/dictionary/definitions/variable), as in the constraint $x + y = 1$ on the configuration $(x, y)$, and its coefficients are constants.
  A [Pfaffian constraint](/dictionary/definitions/pfaffian-constraint) $A(\vect{q}) \, \dot{\vect{q}} = \vect{0}$ is a constraint on the [velocity](/dictionary/definitions/velocity) $\dot{\vect{q}}$ that is linear in the velocity, but its coefficients $A(\vect{q})$ can depend on the configuration $\vect{q}$ in a nonlinear way, as in $x \dot{x} + y \dot{y} = 0$.
figure:
  widget: pfaffian-constraint
  params:
    q: [1.2, 0.6]
  alt: "The plane of configurations q = (x, y), with three constraints to choose from. For the linear constraint x + y = 1, q must stay on a line. For the Pfaffian constraint x ẋ + y ẏ = 0, every q is allowed, but the allowed velocities at q form a line perpendicular to the row A(q) = [x y], which turns as q moves, and q moves on circles. For the Pfaffian constraint ẋ + ẏ = 0, the allowed velocities are parallel everywhere, and q moves on lines x + y = c. The configuration q can be moved."
terms:
  - linear_constraint
  - pfaffian_constraint
examples:
  - example: a_bead_on_the_straight_wire_x_plus_y_eq_1
  - example: the_velocity_constraint_xdot_plus_ydot_eq_0
    why: >-
      The constraint $\dot{x} + \dot{y} = 0$ is both a linear constraint and a Pfaffian constraint, because its coefficients, $1$ and $1$, are constants.
      It is equivalent to the linear constraint $x + y = c$ on the configuration, for the constant $c$ set by the starting configuration.
  - example: a_pendulum_with_a_rigid_rod_of_length_l
  - example: a_unicycle_rolling_without_slipping
  - example: the_speed_limit_xdot_squared_plus_ydot_squared_leq_1
see_also: []
---
### What is linear

"Linear" means different things for the two kinds of constraints.
A Pfaffian constraint is linear in the [velocity](/dictionary/definitions/velocity) alone: at each configuration $\vect{q}$, the allowed velocities form a vector subspace, the [null space](/dictionary/definitions/kernel) of $A(\vect{q})$.
That subspace can turn as $\vect{q}$ changes, so the Pfaffian constraint $A(\vect{q}) \, \dot{\vect{q}} = \vect{0}$ need not be linear in the pair $(\vect{q}, \dot{\vect{q}})$.
For this reason, books on mechanics and robotics often call [Pfaffian constraints](/dictionary/definitions/pfaffian-constraint) "linear velocity constraints" or constraints "linear in the velocities."

### From one to the other

Differentiating a [linear constraint](/dictionary/definitions/linear-constraint) $A \vect{q} = \vect{b}$ on the configuration gives the Pfaffian constraint $A \dot{\vect{q}} = \vect{0}$, with a constant matrix $A$.
Conversely, a Pfaffian constraint with a constant matrix $A$ is equivalent to the linear constraint $A \vect{q} = \vect{b}$, where $\vect{b} = A \vect{q}(0)$ is set by the starting configuration.
A Pfaffian constraint whose coefficients depend on $\vect{q}$ can still be equivalent to a constraint $h(\vect{q}) = \vect{c}$ on the configuration (a holonomic constraint), as for the pendulum, or it can be a [nonholonomic constraint](/dictionary/definitions/nonholonomic-constraint), as for the rolling unicycle.
