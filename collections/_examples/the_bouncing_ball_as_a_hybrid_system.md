---
published: false
title: 'The bouncing ball as a hybrid system, with the height $x_1$ and the velocity $x_2$'
level: graduate
description: >-
  A ball that falls under the gravitational acceleration $\gamma > 0$ and bounces on the ground with the coefficient of restitution $\lambda \in (0, 1)$.
detail: |-
  $$\begin{aligned} \dot{\vect{x}} &= \begin{bmatrix} x_2 \\ -\gamma \end{bmatrix}, & \vect{x} \in C &= \setdef{\vect{x} \in \reals^2 \suchthat x_1 \geq 0}, \\ \vect{x}^{+} &= \begin{bmatrix} 0 \\ -\lambda x_2 \end{bmatrix}, & \vect{x} \in D &= \setdef{\vect{x} \in \reals^2 \suchthat x_1 = 0, \ x_2 \leq 0}. \end{aligned}$$
is: [
  hybrid_basic_conditions,
  nominally_well_posed,
  well_posed_hybrid_system
]
why:
  hybrid_basic_conditions: >-
    The bouncing ball as a hybrid system satisfies the hybrid basic conditions, because its flow set $C$ and its jump set $D$ are closed, and its flow map and its jump map are continuous functions.
  nominally_well_posed: >-
    The bouncing ball as a hybrid system is nominally well-posed, because it satisfies the hybrid basic conditions.
  well_posed_hybrid_system: >-
    The bouncing ball as a hybrid system is well-posed, because it satisfies the hybrid basic conditions.
    So small errors, such as errors in measuring the height that decides when the ball bounces, change the solutions only a little over bounded hybrid time.
---
