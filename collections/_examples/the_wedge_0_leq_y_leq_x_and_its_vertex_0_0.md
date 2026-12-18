---
published: false
title: 'The wedge $K = \setdef{(x, y) \suchthat 0 \leq y \leq x}$ and its vertex $\vect{0} = (0, 0)$'
level: undergraduate
description: >-
  The wedge $K$ is the [cone](/dictionary/definitions/cone) between the rays from the origin through $(1, 0)$ and through $(1, 1)$.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-3, 3]
    y: [-3, 3]
    shapes:
      - { polygon: [[0, 0], [6, -6], [6, 6], [0, 6]], color: 2, label: 'K^{\ast}', label_at: [0.6, 2.2], label_side: "center" }
      - { polygon: [[0, 0], [-6, 6], [-6, -6], [0, -6]], color: 1, label: 'K^{\circ} = N_K(\vect{0})', label_at: [-1.6, -1], label_side: "center" }
      - { polygon: [[0, 0], [6, 0], [6, 6]], color: 0, label: 'K', label_at: [2.4, 1], label_side: "center" }
  alt: "The wedge K between the rays from the origin through (1, 0) and (1, 1); its dual cone, between the rays through (1, −1) and (0, 1), which contains K; and its polar cone, between the rays through (−1, 1) and (0, −1), which is the negative of the dual cone and is also the normal cone of K at the origin."
values:
  polar_set: '$K^{\circ} = \setdef{(u, v) \suchthat u \leq 0 \text{ and } u + v \leq 0}$'
  dual_cone: '$K^{\ast} = \setdef{(u, v) \suchthat u \geq 0 \text{ and } u + v \geq 0}$'
  normal_cone: '$N_K(\vect{0}) = K^{\circ}$'
  contingent_cone: '$T_K(\vect{0}) = K$'
why:
  polar_set: >-
    The polar set of the wedge $K = \setdef{(x, y) \suchthat 0 \leq y \leq x}$ is the cone $u \leq 0$, $u + v \leq 0$, because $K$ is a cone, so its polar set is the set of vectors $(u, v)$ such that $\ip{(x, y)}{(u, v)} \leq 0$ for every point of $K$, and it is enough to check the points $(1, 0)$ and $(1, 1)$ on the edges of $K$.
  dual_cone: >-
    The dual cone of the wedge $K = \setdef{(x, y) \suchthat 0 \leq y \leq x}$ is the cone $u \geq 0$, $u + v \geq 0$, because these are the vectors $(u, v)$ such that $\ip{(1, 0)}{(u, v)} \geq 0$ and $\ip{(1, 1)}{(u, v)} \geq 0$, with $(1, 0)$ and $(1, 1)$ on the edges of $K$.
  normal_cone: >-
    The normal cone of the wedge $K = \setdef{(x, y) \suchthat 0 \leq y \leq x}$ at its vertex $\vect{0}$ is the polar cone $K^{\circ}$, because $\ip{\vect{v}}{\vect{y} - \vect{0}} \leq 0$ for every $\vect{y} \in K$ is the condition that defines $K^{\circ}$.
  contingent_cone: >-
    The tangent cone of the wedge $K = \setdef{(x, y) \suchthat 0 \leq y \leq x}$ at its vertex $\vect{0}$ is $K$ itself, because $K$ is a closed convex cone, so the directions in which a point can move from $\vect{0}$ and stay in $K$ are the vectors of $K$.
---
