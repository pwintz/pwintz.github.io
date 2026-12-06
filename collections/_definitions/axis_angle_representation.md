---
title: Axis–Angle Representation
term: axis–angle representation
applies_to: rotations of three-dimensional space
synonyms: [axis and angle of a rotation]
levels:
  undergraduate:
    text: |-
      Consider a [rotation](/dictionary/definitions/rotation) $R$ of $\reals^3$ about the origin.
      An _axis–angle representation_ of $R$ is a pair $(\vect{u}, \theta)$ of a [unit vector](/dictionary/definitions/unit-vector) $\vect{u}$ and an [angle of rotation](/dictionary/definitions/angle-of-rotation) $\theta$ such that $R$ turns space by $\theta$ about the [line](/dictionary/definitions/line) through the origin in the direction of $\vect{u}$, counterclockwise when viewed from the tip of $\vect{u}$ (the right-hand rule).
    figure:
      widget: rotation
      params:
        axis: [1, 1, 1]
        angle: 120
      caption: |-
        An airplane before a rotation (faint) and after it, with the axis of rotation $\vect{u}$ and the angle of rotation.
properties:
  - |-
    Every [rotation](/dictionary/definitions/rotation) of $\reals^3$ has an axis–angle representation, by Euler's rotation theorem.
  - |-
    The pairs $(\vect{u}, \theta)$ and $(-\vect{u}, -\theta)$ represent the same [rotation](/dictionary/definitions/rotation), and so do $(\vect{u}, \theta)$ and $(\vect{u}, \theta + 2\pi)$.
    For the identity rotation, $\theta = 0$ and every [unit vector](/dictionary/definitions/unit-vector) $\vect{u}$ gives an axis–angle representation.
  - |-
    The [rotation matrix](/dictionary/definitions/rotation-matrix) of the [rotation](/dictionary/definitions/rotation) represented by $(\vect{u}, \theta)$ is given by Rodrigues' formula,

    $$R = I + (\sin \theta) K + (1 - \cos \theta) K^2,$$

    where $K$ is the [skew-symmetric matrix](/dictionary/definitions/skew-symmetric-matrix) such that $K \vect{v} = \vect{u} \times \vect{v}$ for every vector $\vect{v}$.
  - |-
    The [unit quaternions](/dictionary/definitions/unit-quaternion) of the [rotation](/dictionary/definitions/rotation) represented by $(\vect{u}, \theta)$ are

    $$q = \pm \left( \cos\frac{\theta}{2} + \sin\frac{\theta}{2} \, (u_1 \mathbf{i} + u_2 \mathbf{j} + u_3 \mathbf{k}) \right).$$
  - |-
    The axis–angle representation describes a [rotation](/dictionary/definitions/rotation) with four numbers and one condition ($\norm{\vect{u}} = 1$).
    Composing two rotations given by axis–angle representations has no simple formula in the axes and angles; the rotation matrices or [unit quaternions](/dictionary/definitions/unit-quaternion) are multiplied instead.
---
The vector $\theta \vect{u}$ is called the _rotation vector_.
It describes the [rotation](/dictionary/definitions/rotation) with three numbers and no condition, and the rotation vectors $\theta \vect{u}$ and $(\theta + 2\pi) \vect{u}$ represent the same rotation.
