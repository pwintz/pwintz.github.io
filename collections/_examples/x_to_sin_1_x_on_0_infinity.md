---
title: '$x \mapsto \sin(1/x)$ on $(0, \infty)$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-0.2, 3]
    y: [-1.4, 1.4]
    curves:
      - {"f": "sin(1/x)", "samples": 8000, "from": 0}
  caption: |-
    The graph of $x \mapsto \sin(1/x)$ on $(0, \infty)$.
  alt: "The graph of y = sin(1/x) for x greater than 0, which oscillates faster and faster toward x = 0 and approaches 0 as x increases."
is: [continuous]
is_not: [uniformly_continuous]
why:
  continuous: >-
    The function $x \mapsto \sin(1/x)$ is continuous on $(0, \infty)$, because $x \mapsto \sin(1/x)$ is a composition of the continuous functions $x \mapsto 1/x$ (on $(0, \infty)$) and $\sin$.
  uniformly_continuous: >-
    $x \mapsto \sin(1/x)$ is not uniformly continuous, because it oscillates between $-1$ and $1$ faster and faster as $x \to 0$.
---
