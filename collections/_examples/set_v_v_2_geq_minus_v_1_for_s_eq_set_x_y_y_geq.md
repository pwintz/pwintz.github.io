---
published: false
title: '$\setdef{v \suchthat v_2 \geq -\abs{v_1}}$, for $S = \setdef{(x, y) \suchthat y \geq -\abs{x}}$ at the origin'
level: graduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2, 2]
    y: [-2, 2]
    shapes:
      - { polygon: [[-2.5, -2.5], [0, 0], [2.5, -2.5], [2.5, 2.5], [-2.5, 2.5]], label: S, label_at: [-1.4, 1.4] }
      - { polygon: [[-2.5, -2.5], [0, 0], [2.5, -2.5], [2.5, 2.5], [-2.5, 2.5]], fill: false, color: 1 }
      - { point: [0, 0] }
  caption: |-
    The set $S = \setdef{(x, y) \suchthat y \geq -\abs{x}}$ (blue) and its contingent cone at the origin (orange outline), which is $S$ itself.
  alt: "The set of points on or above the graph of y = -|x|, a downward V with its corner at the origin. Its contingent cone at the origin is the same set."
is: [contingent_cone]
is_not: [
  clarke_tangent_cone,
  tangent_space
]
why:
  contingent_cone: >-
    $\setdef{v \suchthat v_2 \geq -\abs{v_1}}$ is the contingent cone of $S$ at the origin, because $S$ is a cone, so its contingent cone there is $S$ itself.
  clarke_tangent_cone: >-
    The cone $\setdef{v \suchthat v_2 \geq -\abs{v_1}}$ is not the Clarke tangent cone of $S$, because $S$ is not convex, and the Clarke tangent cone is smaller.
  tangent_space: >-
    The cone $\setdef{v \suchthat v_2 \geq -\abs{v_1}}$ is not a tangent space, because it is not a vector space.
---
