---
published: false
title: 'The functions $f(t) = 1$ and $g(t) = t$ on $[0, 1]$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-0.3, 1.3]
    y: [-0.3, 1.3]
    var: t
    curves:
      - {"f": "1", "label": "f", "from": 0, "to": 1, "ends": "[]"}
      - {"f": "t", "label": "g", "from": 0, "to": 1, "ends": "[]"}
  caption: |-
    The graphs of $f(t) = 1$ and $g(t) = t$ on $[0, 1]$.
  alt: "The graphs of the constant function 1 and of the function t on the interval from 0 to 1."
values:
  l2_inner_product: '$\ip{f}{g} = \int_0^1 1 \cdot t \dt = \frac{1}{2}$'
  dot_product: 'None'
why:
  dot_product: >-
    The functions $f(t) = 1$ and $g(t) = t$ have no dot product, because they are functions, not lists of numbers.
---
