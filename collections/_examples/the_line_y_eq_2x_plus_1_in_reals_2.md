---
title: 'The line $L = \setdef{(x, y) \suchthat y = 2x + 1}$, as a subset of $\reals^2$'
level: high-school
detail: >-
  The line $L$ does not pass through the origin.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    shapes:
      - { line: [[0, 0], [1, 2]], color: 6, dash: true, label: 'y = 2x', label_at: [1.1, 2.2], label_side: "e" }
      - { line: [[0, 1], [1, 2]], color: 0, label: 'y = 2x + 1', label_at: [0.6, 2.2], label_side: "w" }
      - { point: [0, 0], color: 9, label: '(0, 0)', label_side: "e" }
  alt: "The line y = 2x + 1, which misses the origin, and the parallel line y = 2x through the origin, which is the line y = 2x + 1 moved down by 1."
is: [
  affine_set,
  affine_variety
]
is_not: [linear_subspace]
why:
  linear_subspace: >-
    The line $L$ is not a linear subspace of $\reals^2$, because $L$ does not contain $(0, 0)$.
  affine_set: >-
    The line $L$ is an affine set, because every line in $\reals^2$ is affine.
    In particular, $L$ is the linear subspace $y = 2x$ moved up by $1$.
  affine_variety: >-
    The line $L$ is an affine variety, because $L$ is the set of all points $(x, y)$ in $\reals^2$ such that the polynomial $y - 2x - 1$ is $0$.
---
