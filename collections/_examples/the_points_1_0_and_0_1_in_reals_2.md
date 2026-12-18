---
published: false
title: 'The two points $(1, 0)$ and $(0, 1)$, as a subset of $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.5, 2.5]
    y: [-1.5, 2.5]
    shapes:
      - { hull: [[1, 0], [0, 1]], kind: conic, color: 2, label: '\operatorname{cone} S', label_at: [1.7, 1.7], label_side: "center" }
      - { line: [[1, 0], [-1, 1]], color: 0, dash: true, label: '\operatorname{aff} S', label_at: [-0.9, 1.9], label_side: "e" }
      - { segment: [[1, 0], [0, 1]], color: 1, label: '\operatorname{conv} S', label_at: [0.5, 0.5], label_side: "sw" }
      - { point: [1, 0], label: '(1, 0)', label_side: "s" }
      - { point: [0, 1], label: '(0, 1)', label_side: "w" }
  alt: "The two points (1, 0) and (0, 1), their convex hull, which is the segment between them, their conical hull, which is the quadrant of the points with both coordinates at least 0, and their affine hull, which is the whole line x + y = 1 through them."
values:
  convex_hull: 'The segment from $(1, 0)$ to $(0, 1)$'
  conical_hull: 'The quadrant $\setdef{(x, y) \suchthat x \geq 0, \ y \geq 0}$'
  affine_hull: 'The line $x + y = 1$'
  span: '$\reals^2$'
why:
  convex_hull: >-
    The convex hull of the points $(1, 0)$ and $(0, 1)$ is the segment between them, the set of points $\theta (1, 0) + (1 - \theta)(0, 1)$ with $0 \leq \theta \leq 1$.
  conical_hull: >-
    The conical hull of the points $(1, 0)$ and $(0, 1)$ is the quadrant of the points $(a, b)$ such that $a \geq 0$ and $b \geq 0$, because the conic combinations of the two points are the points $a (1, 0) + b (0, 1) = (a, b)$ such that $a \geq 0$ and $b \geq 0$.
  affine_hull: >-
    The affine hull of the points $(1, 0)$ and $(0, 1)$ is the line $x + y = 1$ through them, the set of points $\theta (1, 0) + (1 - \theta)(0, 1)$ for every number $\theta$.
  span: >-
    The span of the points $(1, 0)$ and $(0, 1)$ is $\reals^2$, because every vector $(a, b)$ is $a (1, 0) + b (0, 1)$.
---
