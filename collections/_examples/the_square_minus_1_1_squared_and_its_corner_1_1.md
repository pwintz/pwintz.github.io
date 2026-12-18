---
published: false
title: 'The square $C = [-1, 1]^2$ and its corner $\vect{x} = (1, 1)$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2, 3]
    y: [-2, 3]
    shapes:
      - { polygon: [[1, 1], [1, -5], [-5, -5], [-5, 1]], color: 1, label: '\vect{x} + T_C(\vect{x})', label_at: [-1.5, -1.5], label_side: "center" }
      - { polygon: [[1, 1], [6, 1], [6, 6], [1, 6]], color: 2, label: '\vect{x} + N_C(\vect{x})', label_at: [2, 2], label_side: "center" }
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 0, label: 'C', label_at: [0, 0], label_side: "center" }
      - { point: [1, 1], label: '\vect{x}', label_side: "nw" }
  alt: "The square C from (−1, −1) to (1, 1), its corner x = (1, 1), the tangent cone of C at x moved to x, which is the quarter-plane of points below and to the left of x and contains C, and the normal cone of C at x moved to x, which is the quarter-plane of points above and to the right of x."
values:
  polar_set: '$C^{\circ} = \setdef{(u, v) \suchthat \abs{u} + \abs{v} \leq 1}$'
  dual_cone: '$C^{\ast} = \setdef{\vect{0}}$'
  normal_cone: '$N_C(\vect{x}) = \setdef{(u, v) \suchthat u \geq 0 \text{ and } v \geq 0}$'
  contingent_cone: '$T_C(\vect{x}) = \setdef{(u, v) \suchthat u \leq 0 \text{ and } v \leq 0}$'
  supporting_hyperplane: 'The lines through $(1, 1)$ with normal vectors $(u, v) \neq \vect{0}$ such that $u \geq 0$ and $v \geq 0$'
  dubovitskii_milyutin_cone: '$\setdef{(u, v) \suchthat u < 0 \text{ and } v < 0}$'
why:
  polar_set: >-
    The polar set of the square $C = [-1, 1]^2$ is the diamond $\abs{u} + \abs{v} \leq 1$, because the largest value of $\ip{(x_1, x_2)}{(u, v)} = x_1 u + x_2 v$ over the square is $\abs{u} + \abs{v}$, at the corner $(\operatorname{sign} u, \operatorname{sign} v)$.
  dual_cone: >-
    The dual cone of the square $C = [-1, 1]^2$ is $\setdef{\vect{0}}$, because the square contains both $\vect{x}$ and $-\vect{x}$ for each of its points, so a vector $\vect{y}$ in the dual cone satisfies $\ip{\vect{x}}{\vect{y}} = 0$ for every $\vect{x}$ in the square, which forces $\vect{y} = \vect{0}$.
  normal_cone: >-
    The normal cone of the square $C = [-1, 1]^2$ at its corner $(1, 1)$ is the quarter-plane $u \geq 0$, $v \geq 0$, because these are the vectors $(u, v)$ such that $u (y_1 - 1) + v (y_2 - 1) \leq 0$ for every point $(y_1, y_2)$ of the square.
  contingent_cone: >-
    The tangent cone of the square $C = [-1, 1]^2$ at its corner $(1, 1)$ is the quarter-plane $u \leq 0$, $v \leq 0$, because these are the directions in which a point can move from the corner and stay in the square.
  supporting_hyperplane: >-
    The supporting lines of the square $C = [-1, 1]^2$ at its corner $(1, 1)$ are the lines through $(1, 1)$ whose normal vectors $(u, v)$ point out of the square, with $u \geq 0$ and $v \geq 0$, which are the nonzero vectors of the normal cone.
  dubovitskii_milyutin_cone: >-
    The Dubovitskii–Milyutin cone of the square $C = [-1, 1]^2$ at its corner $(1, 1)$ is the open quarter-plane $u < 0$, $v < 0$, because a small cone of directions around $(u, v)$ points into the square from the corner exactly when both entries are negative.
---
