---
title: 'The vectors $(1, 0)$ and $(0, 0)$ in $\reals^2$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 1.6]
    y: [-0.6, 1.6]
    shapes:
      - { vector: [1, 0], label: "(1, 0)" }
      - { point: [0, 0], color: 1, label: "(0, 0)", label_side: "nw" }
  caption: |-
    The vector $(1, 0)$ (blue) and the zero vector $(0, 0)$ (orange).
  alt: "The vector (1, 0) as an arrow from the origin, and the zero vector, a single point at the origin with no direction."
is: [orthogonal_vectors]
is_not: [
  linearly_independent,
  perpendicular,
  pairwise_linearly_independent,
  orthonormal,
  right_angle
]
why:
  linearly_independent: >-
    The vectors $(1, 0)$ and $(0, 0)$ are not linearly independent, because $0 (1, 0) + 1 (0, 0) = (0, 0)$ is a linear combination with a nonzero coefficient that equals the zero vector.
  orthogonal_vectors: >-
    The vectors $(1, 0)$ and $(0, 0)$ are orthogonal, because their dot product is $(1)(0) + (0)(0) = 0$.
  perpendicular: >-
    The vectors $(1, 0)$ and $(0, 0)$ are not perpendicular, because the zero vector has no direction, so the vectors form no angle.
  pairwise_linearly_independent: >-
    The vectors $(1, 0)$ and $(0, 0)$ are not pairwise linearly independent, because $(0, 0) = 0 (1, 0)$ is a scalar multiple of $(1, 0)$.
  orthonormal: >-
    The vectors $(1, 0)$ and $(0, 0)$ are not orthonormal, because $(0, 0)$ has length $0$.
  right_angle: >-
    The vectors $(1, 0)$ and $(0, 0)$ do not form a right angle, because the zero vector has no direction, so the vectors form no angle, even though they are orthogonal.
---
