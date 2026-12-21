---
title: 'The union of the $x$-axis and the point $(0, 1)$, as a subset of $\reals^2$'
level: undergraduate
description: >-
  The set $S = \setdef{(x, 0) \suchthat x \in \reals} \cup \setdef{(0, 1)}$ is the union of the $x$-axis and the point $(0, 1)$.
figure:
  widget: plane
  aspect: 2 / 1
  params:
    x: [-3, 3]
    y: [-1, 2]
    grid: false
    shapes:
      - { polygon: [[-10, 0], [10, 0], [10, 1], [-10, 1]], color: 2, open: true, label: '\operatorname{conv} S', label_at: [1.8, 0.5], label_side: "center" }
      - { line: [[0, 0], [1, 0]], label: 'S', label_at: [-2.5, 0], label_side: "s" }
      - { point: [0, 1], label: '(0, 1)', label_side: "n" }
  alt: "The set S, the union of the x-axis and the point (0, 1), and its convex hull: the strip of the points with 0 ≤ y < 1, which does not contain its upper edge, together with the point (0, 1)."
values:
  convex_hull: '$\setdef{(x, y) \suchthat 0 \leq y < 1} \cup \setdef{(0, 1)}$'
  conical_hull: 'The closed upper half-plane $\setdef{(x, y) \suchthat y \geq 0}$'
  affine_hull: '$\reals^2$'
  span: '$\reals^2$'
is: [closed_set]
is_not: [convex_set]
why:
  closed_set: >-
    The set $S$ is closed, because it is the union of two closed sets.
  convex_set: >-
    The set $S$ is not convex, because it contains $(0, 1)$ and $(0, 0)$ but $S$ does not contain the midpoint of the segment between them, $(0, 1/2)$.
  convex_hull: >-
    Each point $(x, y)$ such that $0 \leq y < 1$ lies on the segment from $(0, 1)$ to $(x / (1 - y), 0)$.
    Every convex combination of points of $S$ has a second coordinate from $0$ to $1$, and the only one with second coordinate $1$ is $(0, 1)$.
    So the convex hull of $S$ is not closed, even though $S$ is closed.
  conical_hull: >-
    Each point $(x, y)$ such that $y \geq 0$ is the conic combination $(x, 0) + y (0, 1)$ of points of $S$, and every conic combination of points of $S$ has a second coordinate of at least $0$.
  affine_hull: >-
    The affine hull of $S$ is $\reals^2$, because $S$ contains the three points $(0, 0)$, $(1, 0)$, and $(0, 1)$, which are not on one line.
  span: >-
    The span of $S$ is $\reals^2$, because $S$ contains $(1, 0)$ and $(0, 1)$.
---
