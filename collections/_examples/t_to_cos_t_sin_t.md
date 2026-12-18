---
title: '$t \mapsto (\cos t, \sin t)$'
level: undergraduate
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.6, 1.6]
    y: [-1.6, 1.6]
    shapes:
      - { curve: ["cos(t)", "sin(t)"], t: [0, "1.9 pi"], arrow: true }
      - { segment: [[0, 0], [0.6216, 0.7833]], color: 1, dash: true }
      - { point: [0.6216, 0.7833], color: 1, label: '(\cos t, \sin t)', label_side: ne }
      - { point: [1, 0], label: 't = 0', label_side: e }
  alt: "The unit circle traced counterclockwise by the point (cos t, sin t), starting at (1, 0) when t = 0."
is: [
  function,
  curve
]
is_not: [graph_of_function]
why:
  graph_of_function: >-
    $t \mapsto (\cos t, \sin t)$ is not a graph of a function, because it is the function itself, not the set of its input–output pairs.
    The graph of $t \mapsto (\cos t, \sin t)$ is the set of points $(t, \cos t, \sin t)$, a helix in $\reals^3$.
  function: >-
    $t \mapsto (\cos t, \sin t)$ is a function from $\reals$ into the plane $\reals^2$, because it assigns one point to each $t$.
  curve: >-
    $t \mapsto (\cos t, \sin t)$ is a curve (a parametrized curve), because it is a continuous map from the interval $\reals$ into the plane.
    The range of $t \mapsto (\cos t, \sin t)$, the unit circle, is also called a curve.
---
