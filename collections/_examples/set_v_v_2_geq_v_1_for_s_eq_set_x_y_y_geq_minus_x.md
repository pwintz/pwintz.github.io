---
published: false
title: '$\setdef{v \suchthat v_2 \geq \abs{v_1}}$, for $S = \setdef{(x, y) \suchthat y \geq -\abs{x}}$ at the origin'
level: graduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2, 2]
    y: [-2, 2]
    shapes:
      - { polygon: [[-2.5, -2.5], [0, 0], [2.5, -2.5], [2.5, 2.5], [-2.5, 2.5]], label: S, label_at: [-1.4, 1.4] }
      - { polygon: [[0, 0], [2.5, 2.5], [-2.5, 2.5]], color: 1, label: "\\setdef{v \\suchthat v_2 \\geq \\abs{v_1}}", label_at: [0, 1.3], label_side: "center" }
      - { point: [0, 0] }
  caption: |-
    The set $S = \setdef{(x, y) \suchthat y \geq -\abs{x}}$ (blue) and the cone $\setdef{v \suchthat v_2 \geq \abs{v_1}}$ at the origin (orange).
  alt: "The set of points on or above the graph of y = -|x|, a downward V with its corner at the origin, and inside it the cone of directions on or above the graph of y = |x|, an upward V with its corner at the origin."
is: [clarke_tangent_cone]
is_not: [
  contingent_cone,
  tangent_space
]
why:
  clarke_tangent_cone: >-
    $\setdef{v \suchthat v_2 \geq \abs{v_1}}$ is the Clarke tangent cone of $S$ at the origin, because only these directions point into $S$ from every nearby boundary point.
  contingent_cone: >-
    The cone $\setdef{v \suchthat v_2 \geq \abs{v_1}}$ is not the contingent cone of $S$, because the contingent cone of $S$ at the origin is $S$ itself, which is larger.
  tangent_space: >-
    The cone $\setdef{v \suchthat v_2 \geq \abs{v_1}}$ is not a tangent space, because it is not a vector space.
---
