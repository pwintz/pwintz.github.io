---
published: false
title: 'The closed unit disk $D = \setdef{(x, y) \suchthat x^2 + y^2 \leq 1}$ and its boundary point $\vect{x} = (1, 0)$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 2.6]
    y: [-2.1, 2.1]
    grid: false
    shapes:
      - { polygon: [[1, -4], [1, 4], [-4, 4], [-4, -4]], color: 1, label: '\vect{x} + T_D(\vect{x})', label_at: [-0.6, 1.5], label_side: "center" }
      - { disk: [0, 0, 1], color: 0, label: 'D', label_at: [-0.2, 0], label_side: "center" }
      - { ray: [[1, 0], [2, 0]], color: 2, label: '\vect{x} + N_D(\vect{x})', label_at: [1.8, 0], label_side: "n" }
      - { point: [1, 0], label: '\vect{x}', label_side: "s" }
  alt: "The closed unit disk D, its boundary point x = (1, 0), the tangent cone of D at x moved to x, which is the half-plane of points to the left of the vertical line through x, and the normal cone of D at x moved to x, which is the horizontal ray from x pointing away from the disk."
values:
  polar_set: '$D^{\circ} = D$'
  dual_cone: '$D^{\ast} = \setdef{\vect{0}}$'
  normal_cone: '$N_D(\vect{x}) = \setdef{(t, 0) \suchthat t \geq 0}$'
  contingent_cone: '$T_D(\vect{x}) = \setdef{(u, v) \suchthat u \leq 0}$'
  dubovitskii_milyutin_cone: '$\setdef{(u, v) \suchthat u < 0}$'
why:
  polar_set: >-
    The polar set of the closed unit disk $D$ is $D$ itself, because the largest value of $\ip{\vect{x}}{\vect{y}}$ over the points $\vect{x}$ of $D$ is $\norm{\vect{y}}$, which is at most $1$ exactly when $\vect{y} \in D$.
  dual_cone: >-
    The dual cone of the closed unit disk $D$ is $\setdef{\vect{0}}$, because $D$ contains $-\vect{y}$ for every vector $\vect{y} \neq \vect{0}$, and $\ip{-\vect{y}}{\vect{y}} < 0$.
  normal_cone: >-
    The normal cone of the closed unit disk $D$ at $(1, 0)$ is the ray of vectors $(t, 0)$ with $t \geq 0$, which point straight out of the disk, because the vertical line through $(1, 0)$ is the only supporting line of $D$ at $(1, 0)$.
  contingent_cone: >-
    The tangent cone of the closed unit disk $D$ at $(1, 0)$ is the half-plane $u \leq 0$, the directions that point into the disk or along its tangent line at $(1, 0)$.
  dubovitskii_milyutin_cone: >-
    The Dubovitskii–Milyutin cone of the closed unit disk $D$ at $(1, 0)$ is the open half-plane $u < 0$, because a direction along the tangent line, such as $(0, 1)$, leaves the disk at once, while every direction with $u < 0$ and the directions near it enter the disk.
---
