---
title: 'The vectors $(2, 0)$ and $(0, 2)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 2.6]
    y: [-0.6, 2.6]
    shapes:
      - { vector: [2, 0], color: 0, label: "(2, 0)" }
      - { vector: [0, 2], color: 1, label: "(0, 2)" }
  caption: |-
    The vectors $(2, 0)$ (blue) and $(0, 2)$ (orange).
  alt: "The vectors (2, 0) and (0, 2) as arrows from the origin, along the two axes, at a right angle to each other, each of length 2."
is: [
  pairwise_linearly_independent,
  linearly_independent,
  orthogonal_vectors,
  spanning_set,
  vector_basis
]
is_not: [orthonormal]
why:
  pairwise_linearly_independent: >-
    The vectors $(2, 0)$ and $(0, 2)$ are pairwise linearly independent, because neither vector is a scalar multiple of the other.
  linearly_independent: >-
    The vectors $(2, 0)$ and $(0, 2)$ are linearly independent, because $a (2, 0) + b (0, 2) = (2a, 2b)$ is the zero vector only if $a = b = 0$.
  orthogonal_vectors: >-
    The vectors $(2, 0)$ and $(0, 2)$ are orthogonal, because their dot product is $(2)(0) + (0)(2) = 0$.
  orthonormal: >-
    The vectors $(2, 0)$ and $(0, 2)$ are not orthonormal, because both vectors have length $2$, not $1$; dividing each vector by $2$ gives the orthonormal vectors $(1, 0)$ and $(0, 1)$.
  spanning_set: >-
    The vectors $(2, 0)$ and $(0, 2)$ span $\reals^2$, because every vector $(x, y)$ equals $(x/2)(2, 0) + (y/2)(0, 2)$.
  vector_basis: >-
    The vectors $(2, 0)$ and $(0, 2)$ form a basis of $\reals^2$, because the vectors are linearly independent and span $\reals^2$.
---
