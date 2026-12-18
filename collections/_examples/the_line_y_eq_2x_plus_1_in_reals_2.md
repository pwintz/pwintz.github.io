---
published: false
title: 'The line $y = 2x + 1$, as a subset of $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    shapes:
      - { line: [[0, 0], [1, 2]], color: 6, dash: true, label: 'y = 2x', label_at: [1.1, 2.2], label_side: "e" }
      - { line: [[0, 1], [1, 2]], color: 0, label: 'y = 2x + 1', label_at: [0.6, 2.2], label_side: "w" }
      - { point: [0, 0], label: '(0, 0)', label_side: "e" }
  alt: "The line y = 2x + 1, which misses the origin, and the parallel line y = 2x through the origin, which is the line y = 2x + 1 moved down by 1."
is: [affine_set]
is_not: [linear_subspace]
why:
  linear_subspace: >-
    The line $y = 2x + 1$ is not a linear subspace of $\reals^2$, because it does not contain $(0, 0)$.
  affine_set: >-
    The line $y = 2x + 1$ is an affine set, because it is the line $y = 2x$ through the origin moved up by $1$: it is the set $(0, 1) + \setdef{t (1, 2) \suchthat t \in \reals}$.
---
