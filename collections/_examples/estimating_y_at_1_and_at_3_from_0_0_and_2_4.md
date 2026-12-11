---
published: false
title: 'Estimating $y$ at $x = 1$ and at $x = 3$ from the data points $(0, 0)$ and $(2, 4)$, using the line $y = 2x$ through the data points'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-0.5, 3.5]
    y: [-1, 7.5]
    curves:
      - { f: "2x", label: 'y = 2x' }
    points:
      - { at: [0, 0], color: 6, label: '(0, 0)', label_side: se }
      - { at: [2, 4], color: 6, label: '(2, 4)', label_side: se }
      - { at: [1, 2], open: true, color: 1, label: '(1, 2)', label_side: nw }
      - { at: [3, 6], open: true, color: 1, label: '(3, 6)', label_side: nw }
  caption: |-
    The data points $(0, 0)$ and $(2, 4)$ (filled), the line $y = 2x$ through them, and the estimates at $x = 1$ and $x = 3$ (hollow).
  alt: "Two data points, (0, 0) and (2, 4), and the line y = 2x through them. The estimate (1, 2) lies between the data points, and the estimate (3, 6) lies beyond the last data point."
values:
  interpolation: '$y(1) = 2$'
  extrapolation: '$y(3) = 6$'
why:
  interpolation: >-
    Estimating $y(1) = 2$ from the data points $(0, 0)$ and $(2, 4)$ is interpolation, because $x = 1$ lies between the data points $x = 0$ and $x = 2$.
  extrapolation: >-
    Estimating $y(3) = 6$ from the data points $(0, 0)$ and $(2, 4)$ is extrapolation, because $x = 3$ lies beyond the largest data point $x = 2$.
---
