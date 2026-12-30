---
title: 'The unit circle $\setdef{(x, y) \suchthat x^2 + y^2 = 1}$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 1.6]
    y: [-1.6, 1.6]
    shapes:
      - { circle: [0, 0, 1] }
  caption: |-
    The unit circle $x^2 + y^2 = 1$.
  alt: "The unit circle, the circle of radius 1 around the origin."
is: [
  curve,
  circle,
  sphere,
  connected,
  path_connected,
  sphere_topological,
  circle_topological,
  manifold,
  affine_variety
]
is_not: [
  graph_of_function,
  function,
  ball,
  closed_ball,
  simply_connected
]
values:
  interior: '$\emptyset$'
  boundary: '$\partial S = S$, the circle itself'
  exterior: '$\operatorname{ext} S = \setdef{(x, y) \suchthat x^2 + y^2 \neq 1}$'
  closure: '$\closureOf{S} = S$'
  arc_length: '$2 \pi$'
  area: '$0$'
  diameter: '$2$'
  cardinality: '$\mathfrak{c}$'
  lebesgue_measure: '$0$'
  hausdorff_dimension: '$1$'
  dimension_manifold: '$1$'
  dimension_vector_space: 'None'
why:
  curve: >-
    The unit circle is a curve, because the unit circle is the image of the continuous map $t \mapsto (\cos t, \sin t)$ on $[0, 2\pi]$.
  circle: >-
    The unit circle $\setdef{(x, y) \suchthat x^2 + y^2 = 1}$ is a circle, because the unit circle consists of the points at distance $1$ from the origin.
  sphere: >-
    The unit circle $\setdef{(x, y) \suchthat x^2 + y^2 = 1}$ is a sphere, the unit sphere in $\reals^2$, because the unit circle consists of the points at distance $1$ from the origin.
  connected: >-
    The unit circle is connected, because the unit circle is path-connected, and every path-connected set is connected.
  path_connected: >-
    The unit circle is path-connected, because every two points of the circle are joined by an arc of the circle.
  sphere_topological: >-
    The unit circle is a topological sphere, the $1$-sphere $S^1$, because the unit circle is the unit sphere in $\reals^2$.
  circle_topological: >-
    The unit circle is a topological circle, because the unit circle is a circle.
  manifold: >-
    The unit circle is a manifold of dimension $1$, because each point has a neighborhood in the circle that is homeomorphic to an open interval.
  affine_variety: >-
    The unit circle is an affine variety, because the unit circle is the set of all points $(x, y)$ in $\reals^2$ such that the polynomial $x^2 + y^2 - 1$ is $0$.
  graph_of_function: >-
    The unit circle $x^2 + y^2 = 1$ is not the graph of a function of $x$, because the unit circle fails the vertical line test: the line $x = 0$ meets the circle at $(0, 1)$ and $(0, -1)$.
  function: >-
    The unit circle $x^2 + y^2 = 1$ is not a function, because the unit circle is a set of points, not a rule.
  ball: >-
    The unit circle $\setdef{(x, y) \suchthat x^2 + y^2 = 1}$ is not a ball, because the unit circle does not include the inside.
  closed_ball: >-
    The unit circle $\setdef{(x, y) \suchthat x^2 + y^2 = 1}$ is not a closed ball, because the unit circle does not include the points inside, such as the center $(0, 0)$; the closed ball is the closed disk $\setdef{(x, y) \suchthat x^2 + y^2 \leq 1}$.
  simply_connected: >-
    The unit circle is not simply connected, because the circle itself is a loop that cannot be shrunk to a point within the circle.
  interior: >-
    The interior of the unit circle $S = \setdef{(x, y) \suchthat x^2 + y^2 = 1}$ is empty, because the circle is a curve, so no open ball around a point of the circle is contained in the circle.
    The open disk $\setdef{(x, y) \suchthat x^2 + y^2 < 1}$ that the circle encloses is the interior of the closed disk, not of the circle.
  boundary: >-
    The boundary of the unit circle $S$ is $S$ itself, because every open ball around a point of the circle contains points on the circle and points off of the circle.
  exterior: >-
    The exterior of the unit circle $S$ is every point off of the circle, both inside and outside, because every such point has an open ball around it that misses the circle.
  closure: >-
    The closure of the unit circle $S$ is $S$ itself, because the circle is closed: the circle contains its boundary.
  arc_length: >-
    The arc length of the unit circle is its circumference, $2 \pi r = 2 \pi$ with $r = 1$.
  area: >-
    The area of the unit circle, as a set of points in the plane, is $0$, because a curve has no thickness.
    The area of the disk inside the unit circle is $\pi$.
  diameter: >-
    The diameter of the unit circle is $2$, because $2$ is the distance between two opposite points, the largest distance between two points of the circle.
  cardinality: >-
    The cardinality of the unit circle is $\mathfrak{c}$, because the points of the circle correspond to the angles in $[0, 2\pi)$.
  lebesgue_measure: >-
    The two-dimensional Lebesgue measure of the unit circle is $0$, the same as its area.
  hausdorff_dimension: >-
    The Hausdorff dimension of the unit circle is $1$, because the unit circle is a smooth curve, and every smooth curve has Hausdorff dimension $1$.
  dimension_manifold: >-
    The dimension of the unit circle as a manifold is $1$, because the angle $\theta$ is a coordinate on each arc of the circle shorter than the full circle.
  dimension_vector_space: >-
    The unit circle has no dimension as a vector space, because the unit circle is not a vector space: the unit circle does not contain the zero vector.
---
