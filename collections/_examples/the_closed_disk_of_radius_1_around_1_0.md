---
title: 'The closed disk of radius $1$ around $(1, 0)$, as a subset of $\reals^2$'
level: undergraduate
description: >-
  The set $D = \setdef{(x, y) \suchthat (x - 1)^2 + y^2 \leq 1}$, which is a disk of radius $1$ with the origin on its boundary.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.2, 2.4]
    y: [-1.8, 1.8]
    grid: false
    shapes:
      - { halfplane: [[0, 0], [-1, 0]], color: 1, open: true, label: '\operatorname{cone} D', label_at: [1.8, 1.4], label_side: "center" }
      - { disk: [1, 0, 1], label: 'D', label_at: [1, 0], label_side: "center" }
      - { point: [0, 0], color: 1, label: '(0, 0)', label_side: "w" }
  alt: "The closed disk D of radius 1 around (1, 0), which touches the origin, and its conical hull: the points (x, y) such that x > 0, together with the origin. The conical hull does not contain the other points of the y-axis."
values:
  convex_hull: '$D$'
  conical_hull: '$\setdef{(x, y) \suchthat x > 0} \cup \setdef{(0, 0)}$'
  affine_hull: '$\reals^2$'
  span: '$\reals^2$'
is:
  - closed_set
  - convex_set
why:
  closed_set: >-
    The closed disk of radius $1$ around $(1, 0)$ is closed, because it contains every point at distance $1$ from $(1, 0)$, which are the points of its boundary.
  convex_set: >-
    The closed disk of radius $1$ around $(1, 0)$ is convex, because every segment between two points of the disk stays in the disk.
  convex_hull: >-
    The convex hull of the closed disk of radius $1$ around $(1, 0)$ is the disk itself, because the disk is convex.
  conical_hull: >-
    The conical hull of the closed disk of radius $1$ around $(1, 0)$ is the set of the multiples $t \vect{d}$ of points $\vect{d}$ of the disk such that $t \geq 0$.
    Every ray from the origin into the half-plane $x > 0$ passes through the disk, but the only point of the disk on the $y$-axis is the origin.
    So the conical hull is the half-plane $x > 0$ together with the origin, which is not closed, even though the disk is closed.
  affine_hull: >-
    The affine hull of the closed disk of radius $1$ around $(1, 0)$ is $\reals^2$, because the disk contains the three points $(0, 0)$, $(1, 0)$, and $(1, 1)$, which are not on one line.
  span: >-
    The span of the closed disk of radius $1$ around $(1, 0)$ is $\reals^2$, because the disk contains $(1, 0)$ and $(1, 1)$, which are linearly independent.
---
