---
published: false
title: 'The line $y = 2x$, as a subset of $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    shapes:
      - { line: [[0, 0], [1, 2]], color: 0, label: 'y = 2x', label_at: [1.1, 2.2], label_side: "e" }
      - { point: [0, 0], label: '(0, 0)', label_side: "e" }
  alt: "The line y = 2x, which passes through the origin."
is: [
  linear_subspace,
  affine_set
]
why:
  linear_subspace: >-
    The line $y = 2x$ is a linear subspace of $\reals^2$, because it is the set of multiples $t (1, 2)$ of one vector, so it contains $(0, 0)$, and sums and multiples of its points stay on it.
  affine_set: >-
    The line $y = 2x$ is an affine set, because every line in $\reals^2$ is affine.
---
