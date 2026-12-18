---
published: false
title: 'The function $f(x) = x^2$ at $x = 1$'
level: undergraduate
description: >-
  The epigraph of $f$ is the set $\setdef{(x, y) \suchthat y \geq x^2}$ of points on or above its graph.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-1.5, 2.5]
    y: [-1.5, 4]
    curves:
      - { f: "x^2", color: 0, label: 'y = x^2' }
      - { f: "2x - 1", color: 1, dash: true, label: 'y = 2x - 1', label_at: 2.2 }
    points:
      - { at: [1, 1], label: '(1, 1)', label_side: "w" }
  alt: "The parabola y = x squared and its tangent line y = 2x − 1 at the point (1, 1), which stays below the parabola."
values:
  supporting_hyperplane: 'Only the tangent line $y = 2x - 1$'
  subgradient: 'Only $g = 2$'
  contingent_cone: '$\setdef{(u, v) \suchthat v \geq 2u}$'
why:
  supporting_hyperplane: >-
    The only supporting line of the epigraph of $f(x) = x^2$ at $(1, 1)$ is the tangent line $y = 2x - 1$, because every other line through $(1, 1)$ crosses the parabola there.
  subgradient: >-
    The only subgradient of $f(x) = x^2$ at $1$ is its derivative $f^{\prime}(1) = 2$, because a convex function that is differentiable at a point has its derivative as its only subgradient there.
  contingent_cone: >-
    The tangent cone of the epigraph of $f(x) = x^2$ at $(1, 1)$ is the half-plane $v \geq 2u$, the directions on or above the tangent line.
---
