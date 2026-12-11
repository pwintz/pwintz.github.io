---
title: 'The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 1.6]
    y: [-0.6, 1.6]
    shapes:
      - { vector: [1, 0], label: "(1, 0)" }
      - { vector: [0, 1], color: 1, label: "(0, 1)" }
      - { vector: [1, 1], color: 2, label: "(1, 1)" }
  caption: |-
    The vectors $(1, 0)$ (blue), $(0, 1)$ (orange), and $(1, 1)$ (green).
  alt: "The vectors (1, 0), (0, 1), and (1, 1) as arrows from the origin. The vector (1, 1) is the sum of the other two."
is: [
  spanning_set,
  pairwise_linearly_independent
]
is_not: [
  vector_basis,
  linearly_independent,
  orthogonal_vectors,
  orthonormal
]
why:
  spanning_set: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ form a spanning set of $\reals^2$, because every vector $(x, y)$ is $x (1, 0) + y (0, 1) + 0 (1, 1)$.
  linearly_independent: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ are not linearly independent, because $(1, 1) = (1, 0) + (0, 1)$.
  vector_basis: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ are not a basis of $\reals^2$.
    They span $\reals^2$, but they are not independent: $(1, 1) = (1, 0) + (0, 1)$, so $(1, 1)$ is redundant.
  pairwise_linearly_independent: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ are pairwise linearly independent, because no one of the three vectors is a scalar multiple of another.
  orthogonal_vectors: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ are not orthogonal, because the dot product of $(1, 0)$ and $(1, 1)$ is $1$.
  orthonormal: >-
    The vectors $(1, 0)$, $(0, 1)$, and $(1, 1)$ are not orthonormal, because the vectors are not orthogonal.
---
