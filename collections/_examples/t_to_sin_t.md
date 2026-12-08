---
published: false
title: '$t \mapsto \sin t$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-7, 7]
    y: [-1.5, 1.5]
    var: t
    curves:
      - {"f": "sin t"}
  caption: |-
    The graph of $t \mapsto \sin t$.
  alt: "The graph of sin(t), which oscillates between -1 and 1 and passes through the origin."
is: [
  periodic,
  recurrent
]
why:
  recurrent: >-
    $\sin$ is periodic, with period $2 \pi$, and so it is recurrent.
---
