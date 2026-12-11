---
published: false
title: 'Estimating $y$ at $x = 1.5$ from the data points $(0, 0)$, $(1, 1)$, and $(2, 4)$, using the parabola $y = x^2$ through the data points and using the least squares line $y = 2x - 1/3$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-0.5, 2.5]
    y: [-1, 5]
    curves:
      - { f: "x^2", label: 'y = x^2' }
      - { f: "2x - 1/3", label: 'y = 2x - 1/3' }
    segments:
      - { from: [1.5, -1], to: [1.5, 5], color: 6, dash: true }
    points:
      - { at: [0, 0], color: 6, label: '(0, 0)', label_side: w }
      - { at: [1, 1], color: 6, label: '(1, 1)', label_side: se }
      - { at: [2, 4], color: 6, label: '(2, 4)', label_side: w }
      - { at: [1.5, 2.25], color: 0, label: '2.25', label_side: e }
      - { at: [1.5, 2.6667], color: 1, label: '2.67', label_side: w }
  caption: |-
    The data points $(0, 0)$, $(1, 1)$, and $(2, 4)$, the parabola $y = x^2$ through them, the least squares line $y = 2x - 1/3$, and the two estimates at $x = 1.5$ (dashed).
  alt: "Three data points, the parabola y = x^2, which passes through all three, and the least squares line y = 2x − 1/3, which passes through none of them. At x = 1.5, the parabola gives the estimate 2.25, and the line gives about 2.67."
is: [
  interpolation,
  regression
]
values:
  interpolation: '$y(1.5) = 1.5^2 = 2.25$, from the parabola $y = x^2$'
  regression: '$y(1.5) = 2(1.5) - 1/3 \approx 2.67$, from the line $y = 2x - 1/3$'
why:
  interpolation: >-
    The parabola $y = x^2$ passes through each of the data points $(0, 0)$, $(1, 1)$, and $(2, 4)$, and $x = 1.5$ is inside the range $[0, 2]$ of the data, so estimating $y(1.5) = 2.25$ from the parabola is interpolation.
  regression: >-
    The line $y = 2x - 1/3$ passes through none of the data points $(0, 0)$, $(1, 1)$, and $(2, 4)$, but among all lines, it has the smallest sum of squared errors, $(1/3)^2 + (2/3)^2 + (1/3)^2 = 2/3$, so estimating $y(1.5) \approx 2.67$ from the line is regression.
---
