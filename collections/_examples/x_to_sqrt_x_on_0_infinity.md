---
title: '$x \mapsto \sqrt{x}$ on $[0, \infty)$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-1, 6]
    y: [-0.5, 2.8]
    curves:
      - {"f": "sqrt(x)", "from": 0, "ends": "[ "}
  caption: |-
    The graph of $x \mapsto \sqrt{x}$ on $[0, \infty)$.
  alt: "The graph of y = the square root of x, which starts at the origin, increases steeply, and then increases more and more slowly."
is: [
  continuous,
  uniformly_continuous
]
values:
  domain: '$[0, \infty)$'
why:
  uniformly_continuous: >-
    $x \mapsto \sqrt{x}$ is uniformly continuous, and so continuous, because $\abs{\sqrt{x} - \sqrt{y}} \leq \sqrt{\abs{x - y}}$, so the choice $\delta = \varepsilon^2$ works everywhere.
---
