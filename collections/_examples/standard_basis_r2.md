---
title: 'The vectors $(1, 0)$ and $(0, 1)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 1.6]
    y: [-0.6, 1.6]
    shapes:
      - { vector: [1, 0], color: 0, label: "(1, 0)" }
      - { vector: [0, 1], color: 1, label: "(0, 1)" }
  caption: |-
    The vectors $(1, 0)$ (blue) and $(0, 1)$ (orange).
  alt: "The vectors (1, 0) and (0, 1) as arrows from the origin, along the two axes, at a right angle to each other."
is: [
  vector_basis,
  coordinate_system,
  linearly_independent,
  spanning_set,
  orthogonal_vectors,
  pairwise_linearly_independent,
  orthonormal
]
why:
  vector_basis: >-
    The vectors $(1, 0)$ and $(0, 1)$ form a basis of $\reals^2$, because every vector $(x, y)$ is $x (1, 0) + y (0, 1)$, in exactly one way.
    This basis is the _standard basis_.
  orthogonal_vectors: >-
    The vectors $(1, 0)$ and $(0, 1)$ are orthogonal, because their dot product is $(1)(0) + (0)(1) = 0$.
  pairwise_linearly_independent: >-
    The vectors $(1, 0)$ and $(0, 1)$ are pairwise linearly independent, because neither vector is a scalar multiple of the other.
  orthonormal: >-
    The vectors $(1, 0)$ and $(0, 1)$ are orthonormal, because both vectors have length $1$ and their dot product is $0$.
  coordinate_system: >-
    The vectors $(1, 0)$ and $(0, 1)$ are not a coordinate system for $\reals^2$ (as a vector space) because they are a basis, so they uniquely label each vector $x (1, 0) + y (0, 1)$ with the pair $(x, y)$.
---
