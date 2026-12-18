---
title: 'A linear map $T : \reals^2 \to \reals^2$'
level: undergraduate
figure:
  widget: plane
  aspect: 4 / 3
  params:
    x: [-0.6, 3.4]
    y: [-0.5, 2.3]
    shapes:
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: F }
      - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[1, 1], [0, 1]], color: 1, label: "T(F)" }
  alt: "A letter F and its image T(F) under the linear map T(x, y) = (x + y, y), which slants F to the right."
is: [
  function,
  linear_map
]
why:
  function: >-
    $T$ is a function, because it assigns to each vector $x$ in $\reals^2$ exactly one vector $T(x)$ in $\reals^2$.
---
