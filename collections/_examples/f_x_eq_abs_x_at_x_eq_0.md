---
published: false
title: 'The function $f(x) = \abs{x}$ at $x = 0$'
level: undergraduate
description: >-
  The epigraph of $f$ is the set $\setdef{(x, y) \suchthat y \geq \abs{x}}$ of points on or above its graph.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-2, 2]
    y: [-1, 2]
    curves:
      - { f: "abs(x)", color: 0, label: 'y = \abs{x}' }
      - { f: "x/2", color: 1, dash: true, key: 'y = g x \text{ such that } {-1} \leq g \leq 1' }
      - { f: "-x/2", same: true, dash: true }
      - { f: "0", same: true, dash: true }
    points:
      - { at: [0, 0] }
  alt: "The graph of y = |x|, which has a corner at the origin, and three of the lines y = g x through the origin with slopes g between −1 and 1, each of which stays on or below the graph."
values:
  supporting_hyperplane: 'The lines $y = g x$ such that $-1 \leq g \leq 1$'
  subgradient: 'Each $g$ such that $-1 \leq g \leq 1$'
  contingent_cone: '$\setdef{(u, v) \suchthat v \geq \abs{u}}$'
why:
  supporting_hyperplane: >-
    The supporting lines of the epigraph of $f(x) = \abs{x}$ at $(0, 0)$ are the lines $y = g x$ such that $-1 \leq g \leq 1$, because these are the lines through $(0, 0)$ that stay on or below the graph of $\abs{x}$.
  subgradient: >-
    The subgradients of $f(x) = \abs{x}$ at $0$ are the numbers $g$ such that $-1 \leq g \leq 1$, because $\abs{y} \geq g y$ for every $y$ exactly when $\abs{g} \leq 1$.
  contingent_cone: >-
    The tangent cone of the epigraph of $f(x) = \abs{x}$ at $(0, 0)$ is the epigraph itself, because the epigraph is a closed convex cone.
---
