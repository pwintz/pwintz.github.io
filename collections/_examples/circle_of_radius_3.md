---
title: 'The circle $x^2 + y^2 = 9$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-4, 4]
    y: [-4, 4]
    grid: false
    shapes:
      - { circle: [0, 0, 3] }
      - { segment: [[-3, 0], [3, 0]], color: 1, label: "6" }
      - { segment: [[0, 0], [1.5, 2.598]], color: 2, label: "3" }
      - { point: [0, 0], label: "center", words: true, label_at: [0.15, -0.6] }
  caption: |-
    The circle $x^2 + y^2 = 9$, with its center, a radius (green), and a diameter (orange).
  alt: "A circle of radius 3 with its center, a radius of length 3, and a diameter of length 6."
is: [circle]
values:
  radius: '$r = 3$'
  diameter: '$d = 6$'
  arc_length: '$L = 6 \pi$'
why:
  circle: >-
    The set of points $(x, y)$ such that $x^2 + y^2 = 9$ is a circle, because $\sqrt{x^2 + y^2}$ is the distance from $(x, y)$ to the origin, so the equation says that the distance is $\sqrt{9} = 3$.
  radius: >-
    The radius of the circle $x^2 + y^2 = 9$ is $3$, because the points of the circle are at the distance $\sqrt{9} = 3$ from the center $(0, 0)$.
  diameter: >-
    The diameter of the circle $x^2 + y^2 = 9$ is $6$, which is twice the radius $3$.
  arc_length: >-
    The arc length of the circle of radius $3$ is its circumference $2 \pi r = 6 \pi$.
---
