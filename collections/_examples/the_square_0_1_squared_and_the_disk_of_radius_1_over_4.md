---
published: false
title: 'The square $A = [0, 1]^2$ and the disk $B$ of radius $1/4$ centered at the origin'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-0.6, 1.6]
    y: [-0.6, 1.6]
    shapes:
      - { polygon: [[-0.25, 0], [1.25, 0], [1.25, 1], [-0.25, 1]], color: 2 }
      - { polygon: [[0, -0.25], [1, -0.25], [1, 1.25], [0, 1.25]], color: 2 }
      - { disk: [0, 0, 0.25], color: 2 }
      - { disk: [1, 0, 0.25], color: 2 }
      - { disk: [1, 1, 0.25], color: 2 }
      - { disk: [0, 1, 0.25], color: 2, label: 'A + B', label_at: [0.5, 1.125], label_side: "center" }
      - { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]], color: 0, name: A, label: 'A', label_at: [0.5, 0.5], label_side: "center" }
      - { disk: [0, 0, 0.25], color: 1, label: 'B', label_at: [-0.42, -0.14], label_side: "center" }
      - { disk: [0, 0, 0.25], center: a, color: 1, label: '\vect{a} + B' }
      - { point: [0.75, 0.3], name: a, drag: true, within: A, label: '\vect{a}' }
  alt: "The square A from (0, 0) to (1, 1), the disk B of radius one quarter around the origin, which overlaps a corner of A, and their Minkowski sum A + B, which is the square with each side pushed out by one quarter and its corners rounded. A point a of A and the disk a + B of radius one quarter around it, which lies in A + B. The reader can drag a within A."
values:
  set_union: 'The square together with the disk'
  minkowski_sum: 'The square with its sides pushed out by $1/4$ and its corners rounded'
why:
  set_union: >-
    The union of the square $A = [0, 1]^2$ and the disk $B$ of radius $1/4$ around the origin is the set of points in the square or in the disk: the square with a piece of the disk sticking out at its corner $(0, 0)$.
  minkowski_sum: >-
    The Minkowski sum of the square $A = [0, 1]^2$ and the disk $B$ of radius $1/4$ around the origin is the set of points within distance $1/4$ of the square, because adding the disk to a point $\vect{a}$ of the square gives the disk of radius $1/4$ around $\vect{a}$.
---
