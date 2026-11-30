---
published: false
title: Unit Quaternion
term: unit quaternion
applies_to: quaternions
synonyms: [rotation quaternion, versor]
levels:
  undergraduate:
    text: |-
      A _unit quaternion_ is a [quaternion](/dictionary/definitions/quaternion) $q = a + b \, \mathbf{i} + c \, \mathbf{j} + d \, \mathbf{k}$ such that

      $$a^2 + b^2 + c^2 + d^2 = 1.$$
properties:
  - |-
    The [rotation](/dictionary/definitions/rotation) of $\reals^3$ by the angle $\theta$ about the axis in the direction of the [unit vector](/dictionary/definitions/unit-vector) $\vect{u} = (u_1, u_2, u_3)$ is represented by the unit quaternion

    $$q = \cos\frac{\theta}{2} + \sin\frac{\theta}{2} \, (u_1 \mathbf{i} + u_2 \mathbf{j} + u_3 \mathbf{k}).$$

    The rotation moves each vector $\vect{v}$, written as the [quaternion](/dictionary/definitions/quaternion) $v_1 \mathbf{i} + v_2 \mathbf{j} + v_3 \mathbf{k}$, to $q \vect{v} q^{-1}$.
  - |-
    The unit quaternions $q$ and $-q$ represent the same [rotation](/dictionary/definitions/rotation), so each rotation is represented by exactly two unit quaternions.
  - |-
    The product of two unit quaternions is a unit quaternion, and it represents doing one [rotation](/dictionary/definitions/rotation) after the other.
  - |-
    A unit quaternion describes a [rotation](/dictionary/definitions/rotation) of $\reals^3$ with four numbers and one condition, with no gimbal lock.
    After rounding errors, a computed [quaternion](/dictionary/definitions/quaternion) is corrected by dividing it by its [norm](/dictionary/definitions/norm).
---
