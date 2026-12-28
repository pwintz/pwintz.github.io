---
title: 'The line $L = \setdef{(x, y) \suchthat y = 2x}$, as a subset of $\reals^2$'
level: high-school
detail: >-
  The line $L$ passes through the origin.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.5, 2.5]
    y: [-2.5, 2.5]
    shapes:
      - { line: [[0, 0], [1, 2]], color: 0, label: 'y = 2x', label_at: [1.1, 2.2], label_side: "e" }
      - { point: [0, 0], color: 9, label: '(0, 0)', label_side: "e" }
  alt: "The line y = 2x, which passes through the origin."
is: [
  linear_subspace,
  affine_set, 
  hyperplane
]
why:
  linear_subspace: >-
    The line $L$ is a linear subspace of $\reals^2$, because $L$ contains $(0, 0)$, and every sum and multiple of points of the form $(x, 2x)$ also has the form $(x, 2x)$.
  affine_set: >-
    The line $L$ is an affine set, because every line in $\reals^2$ is affine.
  hyperplane: >-
    The line $L$ is a hyperplane in $\reals^2$, because the hyperplanes in a two-dimensional space are its lines.
---
