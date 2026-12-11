---
title: 'The vectors $(1, 0)$ and $(2, 0)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 3 / 2
  params:
    x: [-0.5, 2.5]
    y: [-1, 1]
    shapes:
      - { vector: [2, 0], color: 1, label: "(2, 0)", label_at: [1.5, 0], label_side: n }
      - { vector: [1, 0], color: 0, label: "(1, 0)", label_at: [0.5, 0], label_side: n }
  caption: |-
    The vectors $(1, 0)$ (blue) and $(2, 0)$ (orange).
  alt: "The vectors (1, 0) and (2, 0) as arrows from the origin, both along the x-axis and pointing the same way, one twice as long as the other."
is_not: [
  vector_basis,
  linearly_independent,
  orthogonal_vectors,
  pairwise_linearly_independent,
  orthonormal,
  spanning_set
]
why:
  linearly_independent: >-
    The vectors $(1, 0)$ and $(2, 0)$ are not linearly independent, because $(2, 0) = 2 (1, 0)$.
  vector_basis: >-
    The vectors $(1, 0)$ and $(2, 0)$ do not form a basis of $\reals^2$, because both vectors point along the $x$-axis, so no linear combination of the vectors gives $(0, 1)$.
  orthogonal_vectors: >-
    The vectors $(1, 0)$ and $(2, 0)$ are not orthogonal, because their dot product is $(1)(2) + (0)(0) = 2$.
  pairwise_linearly_independent: >-
    The vectors $(1, 0)$ and $(2, 0)$ are not pairwise linearly independent, because $(2, 0) = 2 (1, 0)$.
  orthonormal: >-
    The vectors $(1, 0)$ and $(2, 0)$ are not orthonormal, because their dot product is $2$.
  spanning_set: >-
    The vectors $(1, 0)$ and $(2, 0)$ do not span $\reals^2$, because every combination $a (1, 0) + b (2, 0) = (a + 2b, 0)$ lies on the $x$-axis, so no combination gives $(0, 1)$.
---
