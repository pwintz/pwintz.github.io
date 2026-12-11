---
published: false
title: 'A kernel density estimate with a normal kernel and $h = 0.5$'
level: undergraduate
detail: |-
  For data $x_1, \ldots, x_n$, the estimate is the average of normal densities with standard deviation $0.5$, one centered at each data point:

  $$\hat{f}(x) = \frac{1}{0.5 \, n} \sum_{i = 1}^{n} \frac{1}{\sqrt{2 \pi}} e^{-(x - x_i)^2 / (2 \cdot 0.5^2)}.$$
values:
  bandwidth_kernel: '$h = 0.5$'
why:
  bandwidth_kernel: >-
    The bandwidth of a kernel density estimate with a normal kernel and $h = 0.5$ is $h = 0.5$, the standard deviation of the normal bump centered at each data point.
---
