---
published: false
title: 'The union of the $x$-axis and the point $(0, 1)$, as a subset of $\reals^2$'
level: undergraduate
description: >-
  The set $S = \setdef{(x, 0) \suchthat x \in \reals} \cup \setdef{(0, 1)}$.
figure:
  widget: plane
  aspect: 2 / 1
  params:
    x: [-3, 3]
    y: [-1, 2]
    grid: false
    shapes:
      - { polygon: [[-10, 0], [10, 0], [10, 1], [-10, 1]], color: 1, open: true, label: '\operatorname{conv} S', label_at: [1.8, 0.5], label_side: "center" }
      - { line: [[0, 0], [1, 0]], label: 'S', label_at: [-2.5, 0], label_side: "s" }
      - { point: [0, 1], label: '(0, 1)', label_side: "n" }
  alt: "The set S, the union of the x-axis and the point (0, 1), and its convex hull: the strip of the points with 0 ≤ y < 1, which does not contain its upper edge, together with the point (0, 1)."
values:
  convex_hull: '$\setdef{(x, y) \suchthat 0 \leq y < 1} \cup \setdef{(0, 1)}$'
  conical_hull: '$\setdef{(x, y) \suchthat y \geq 0}$'
  affine_hull: '$\reals^2$'
  span: '$\reals^2$'
is: [closed_set]
is_not: [convex_set]
why:
  closed_set: >-
    The union of the $x$-axis and the point $(0, 1)$ is closed, because it is the union of two closed sets.
  convex_set: >-
    The union of the $x$-axis and the point $(0, 1)$ is not convex, because it contains $(0, 1)$ and $(1, 0)$ but not the midpoint $(1/2, 1/2)$ of the segment between them.
  convex_hull: >-
    The convex hull of the union of the $x$-axis and the point $(0, 1)$ is the union of the segments from $(0, 1)$ to the points $(x, 0)$ of the $x$-axis.
    Each point $(x, y)$ such that $0 \leq y < 1$ lies on the segment from $(0, 1)$ to $(x / (1 - y), 0)$, but the only point of the line $y = 1$ in the hull is $(0, 1)$.
    So the convex hull is not closed, even though the set is closed.
  conical_hull: >-
    The conical hull of the union of the $x$-axis and the point $(0, 1)$ is the closed upper half-plane of the points $(x, y)$ such that $y \geq 0$.
    Each such point is the conic combination $(x, 0) + y (0, 1)$, and every conic combination of points of the set has a second coordinate of at least $0$.
  affine_hull: >-
    The affine hull of the union of the $x$-axis and the point $(0, 1)$ is $\reals^2$, because the set contains the three points $(0, 0)$, $(1, 0)$, and $(0, 1)$, which are not on one line.
  span: >-
    The span of the union of the $x$-axis and the point $(0, 1)$ is $\reals^2$, because it contains $(1, 0)$ and $(0, 1)$.
---
