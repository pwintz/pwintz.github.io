---
published: false
title: 'The unit circle $S = \setdef{(x, y) \suchthat x^2 + y^2 = 1}$ and its point $\vect{x} = (1, 0)$'
level: graduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 2.4]
    y: [-2, 2]
    grid: false
    shapes:
      - { circle: [0, 0, 1], label: 'S', label_at: [-0.71, 0.71], label_side: "nw" }
      - { line: [[1, 0], [0, 1]], color: 1, label: '\vect{x} + T_S(\vect{x})', label_at: [1, 1.5], label_side: "e" }
      - { point: [1, 0], label: '\vect{x}', label_side: "e" }
  alt: "The unit circle S, its point x = (1, 0), and the tangent cone of S at x moved to x, which is the vertical line through x, tangent to the circle. The Dubovitskii–Milyutin cone of S at x is empty, so it does not appear."
values:
  contingent_cone: '$T_S(\vect{x}) = \setdef{(0, v) \suchthat v \in \reals}$'
  dubovitskii_milyutin_cone: '$\emptyset$'
why:
  contingent_cone: >-
    The tangent cone of the unit circle at $(1, 0)$ is the vertical line through the origin, the directions along the tangent line of the circle at $(1, 0)$.
  dubovitskii_milyutin_cone: >-
    The Dubovitskii–Milyutin cone of the unit circle at $(1, 0)$ is empty, because the circle has no interior points, so no set $\vect{x} + t (\vect{v} + \varepsilon \mathbb{B})$ with $t > 0$ fits inside it.
---
