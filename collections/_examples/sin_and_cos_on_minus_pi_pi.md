---
title: 'The functions $\sin$ and $\cos$ on $[-\pi, \pi]$, with the $L^2$ inner product $\ip{f}{g} = \int_{-\pi}^{\pi} f(x) g(x) \dx$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-3.6, 3.6]
    y: [-1.4, 1.4]
    curves:
      - {"f": "sin x", "label": "\\sin", "from": -3.14159265, "to": 3.14159265, "ends": "[]"}
      - {"f": "cos x", "label": "\\cos", "from": -3.14159265, "to": 3.14159265, "ends": "[]"}
  caption: |-
    The graphs of $\sin$ and $\cos$ on $[-\pi, \pi]$.
  alt: "The graphs of sine and cosine on the interval from -pi to pi, which oscillate between -1 and 1: sine passes through the origin, and cosine has its maximum at x = 0."
is: [orthogonal_vectors]
is_not: [
  perpendicular,
  right_angle
]
why:
  orthogonal_vectors: >-
    The functions $\sin$ and $\cos$ are orthogonal in the $L^2$ inner product on $[-\pi, \pi]$, because $\int_{-\pi}^{\pi} \sin(x) \cos(x) \dx = 0$, since the integrand is odd.
  perpendicular: >-
    The functions $\sin$ and $\cos$ are not called perpendicular, because perpendicularity describes lines and planes in geometry, and functions are not lines.
  right_angle: >-
    The functions $\sin$ and $\cos$ do not form a right angle, because functions are not lines or rays in the plane, so no corner is formed between them, even though $\sin$ and $\cos$ are orthogonal in the $L^2$ inner product.
---
