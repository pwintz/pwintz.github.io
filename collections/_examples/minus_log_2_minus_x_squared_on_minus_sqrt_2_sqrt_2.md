---
published: false
title: '$-\log(2 - x^2)$, on $(-\sqrt{2}, \sqrt{2})$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-1.5, 4]
    curves:
      - {"f": "-ln(2 - x^2)", "from": -1.41421356, "to": 1.41421356}
  caption: |-
    The graph of $-\log(2 - x^2)$ on $(-\sqrt{2}, \sqrt{2})$.
  alt: "The graph of the function, which has its minimum at x = 0 and increases to infinity toward minus and plus the square root of 2."
is: [
  even_function,
  barrier_function_optimization
]
is_not: [barrier_function]
why:
  even_function: >-
    The function $-\log(2 - x^2)$ on $(-\sqrt{2}, \sqrt{2})$ is even, because the interval $(-\sqrt{2}, \sqrt{2})$ is symmetric about $0$ and $(-x)^2 = x^2$.
  barrier_function_optimization: >-
    $-\log(2 - x^2)$ is a barrier function in optimization, because it tends to infinity at the boundary of the feasible set $\setdef{x \suchthat x^2 - 2 < 0}$.
  barrier_function: >-
    $-\log(2 - x^2)$ is not a barrier function in control theory, because it involves no system, and it is not zero on the boundary.
---
