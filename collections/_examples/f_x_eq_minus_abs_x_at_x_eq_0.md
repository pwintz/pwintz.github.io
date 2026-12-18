---
published: false
title: 'The function $f(x) = -\abs{x}$ at $x = 0$'
level: undergraduate
description: >-
  The epigraph of $f$ is the set $\setdef{(x, y) \suchthat y \geq -\abs{x}}$ of points on or above its graph, which is not convex.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-2, 2]
    y: [-2, 1]
    curves:
      - { f: "-abs(x)", color: 0, label: 'y = -\abs{x}' }
    points:
      - { at: [0, 0] }
  alt: "The graph of y = −|x|, which has a corner pointing up at the origin."
values:
  supporting_hyperplane: 'None'
  subgradient: 'None'
  contingent_cone: '$\setdef{(u, v) \suchthat v \geq -\abs{u}}$'
why:
  supporting_hyperplane: >-
    The epigraph of $f(x) = -\abs{x}$ has no supporting line at $(0, 0)$, because every line through $(0, 0)$ has points of the epigraph on both of its sides.
  subgradient: >-
    The function $f(x) = -\abs{x}$ has no subgradient at $0$, because no line through $(0, 0)$ stays below the graph on both sides of $0$.
  contingent_cone: >-
    The tangent cone of the epigraph of $f(x) = -\abs{x}$ at $(0, 0)$ is the epigraph itself, a cone that is not convex, because the epigraph is a closed cone.
---
