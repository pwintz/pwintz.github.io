---
title: '$\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 1.6]
    y: [-1.6, 1.6]
    shapes:
      - { polygon: [[1, 1], [-1, 1], [-1, -1], [1, -1]], fill: false }
  caption: |-
    The set $\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$.
  alt: "The boundary of the square with corners (1, 1), (-1, 1), (-1, -1), and (1, -1): the points whose largest coordinate in absolute value is 1."
is: [
  sphere,
  sphere_topological
]
is_not: [
  circle,
  closed_ball
]
why:
  sphere: >-
    The square $\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$ is not a sphere for the Euclidean norm, but is the unit sphere for the [max-norm distance](/dictionary/definitions/chebyshev-distance), so it is a sphere in that metric space.
  sphere_topological: >-
    The square $\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$ is a topological sphere, because the map $p \mapsto p / \norm{p}$ that pushes each point straight out (or in) to the unit circle $S^1$ is a homeomorphism.
  circle: >-
    The square $\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$ is not a circle, because its points are not all at the same Euclidean distance from the origin.
  closed_ball: >-
    The square $\setdef{(x, y) \suchthat \max(\abs{x}, \abs{y}) = 1}$ is not a closed ball for the max-norm distance, because it contains only the points at distance exactly $1$ from the origin, not the points inside the square.
---
