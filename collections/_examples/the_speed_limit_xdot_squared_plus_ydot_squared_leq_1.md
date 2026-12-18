---
published: false
title: 'The speed limit $\dot{x}^2 + \dot{y}^2 \leq 1$'
level: undergraduate
description: >-
  A constraint on a robot that moves in the plane with the position $(x, y)$: its speed is at most $1$.
is_not: [
  linear_constraint,
  pfaffian_constraint
]
why:
  linear_constraint: >-
    The speed limit $\dot{x}^2 + \dot{y}^2 \leq 1$ is not a linear constraint, because it is quadratic in the velocity.
  pfaffian_constraint: >-
    The speed limit $\dot{x}^2 + \dot{y}^2 \leq 1$ is not a Pfaffian constraint, because it is an inequality that is quadratic in the velocity, not an equation $A(\vect{q}) \dot{\vect{q}} = \vect{0}$.
    The velocities that it allows form a disk, not a vector subspace.
---
