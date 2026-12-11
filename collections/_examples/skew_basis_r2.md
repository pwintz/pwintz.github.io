---
title: 'The vectors $(1, 0)$ and $(1, 1)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 1.6]
    y: [-0.6, 1.6]
    shapes:
      - { vector: [1, 0], color: 0, label: "(1, 0)" }
      - { vector: [1, 1], color: 1, label: "(1, 1)" }
  caption: |-
    The vectors $(1, 0)$ (blue) and $(1, 1)$ (orange).
  alt: "The vectors (1, 0) and (1, 1) as arrows from the origin, at an angle of 45 degrees to each other."
is: [
  vector_basis,
  linearly_independent,
  spanning_set,
  pairwise_linearly_independent
]
is_not: [
  orthogonal_vectors,
  orthonormal
]
why:
  vector_basis: >-
    The vectors $(1, 0)$ and $(1, 1)$ form a basis of $\reals^2$, because they are linearly independent and they span $\reals^2$.
    So every vector of $\reals^2$ is a combination of them in exactly one way: $(x, y) = (x - y)(1, 0) + y (1, 1)$.
    A basis need not be perpendicular.
  linearly_independent: >-
    The vectors $(1, 0)$ and $(1, 1)$ are linearly independent, because $a (1, 0) + b (1, 1) = (a + b, b)$ is $(0, 0)$ only when $b = 0$ and then $a = 0$.
  spanning_set: >-
    The vectors $(1, 0)$ and $(1, 1)$ span $\reals^2$, because every vector $(x, y)$ is the combination $(x - y)(1, 0) + y (1, 1)$.
  orthogonal_vectors: >-
    The vectors $(1, 0)$ and $(1, 1)$ are not orthogonal, because their dot product is $(1)(1) + (0)(1) = 1$.
  pairwise_linearly_independent: >-
    The vectors $(1, 0)$ and $(1, 1)$ are pairwise linearly independent, because neither vector is a scalar multiple of the other.
  orthonormal: >-
    The vectors $(1, 0)$ and $(1, 1)$ are not orthonormal, because their dot product is $1$ and $(1, 1)$ has length $\sqrt{2}$.
---
