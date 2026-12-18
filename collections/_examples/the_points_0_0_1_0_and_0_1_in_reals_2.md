---
published: false
title: 'The three points $(0, 0)$, $(1, 0)$, and $(0, 1)$, as a subset of $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1, 2]
    y: [-1, 2]
    shapes:
      - { hull: [[0, 0], [1, 0], [0, 1]], kind: conic, color: 2, label: '\operatorname{cone} S', label_at: [1.4, 1.4], label_side: "center" }
      - { polygon: [[0, 0], [1, 0], [0, 1]], color: 1, label: '\operatorname{conv} S', label_at: [0.3, 0.3], label_side: "center" }
      - { point: [0, 0], label: '(0, 0)', label_side: "sw" }
      - { point: [1, 0], label: '(1, 0)', label_side: "s" }
      - { point: [0, 1], label: '(0, 1)', label_side: "w" }
  alt: "The three points (0, 0), (1, 0), and (0, 1), their convex hull, the filled triangle with these corners, and their conical hull, the quadrant of the points with both coordinates at least 0."
values:
  convex_hull: 'The triangle with these corners'
  conical_hull: 'The quadrant $\setdef{(x, y) \suchthat x \geq 0, \ y \geq 0}$'
  affine_hull: '$\reals^2$'
  span: '$\reals^2$'
why:
  convex_hull: >-
    The convex hull of the points $(0, 0)$, $(1, 0)$, and $(0, 1)$ is the filled triangle with these corners, the set of points $(a, b)$ such that $a \geq 0$, $b \geq 0$, and $a + b \leq 1$.
  conical_hull: >-
    The conical hull of the points $(0, 0)$, $(1, 0)$, and $(0, 1)$ is the quadrant of the points $(a, b)$ such that $a \geq 0$ and $b \geq 0$, because the conic combinations of the three points are the points $c (0, 0) + a (1, 0) + b (0, 1) = (a, b)$ such that $a$, $b$, and $c$ are at least $0$.
  affine_hull: >-
    The affine hull of the points $(0, 0)$, $(1, 0)$, and $(0, 1)$ is $\reals^2$, because the three points are not on one line, and every point $(a, b)$ is the affine combination $(1 - a - b)(0, 0) + a (1, 0) + b (0, 1)$.
  span: >-
    The span of the points $(0, 0)$, $(1, 0)$, and $(0, 1)$ is $\reals^2$, because every vector $(a, b)$ is $a (1, 0) + b (0, 1)$.
---
