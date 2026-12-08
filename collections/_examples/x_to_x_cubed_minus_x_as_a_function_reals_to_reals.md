---
published: false
title: '$x \mapsto x^3 - x$, as a function $\reals \to \reals$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-2, 2]
    curves:
      - { f: "x^3 - x" }
    points:
      - { at: [-1, 0], color: 1 }
      - { at: [0, 0], color: 1 }
      - { at: [1, 0], color: 1 }
  caption: |-
    The graph of $x \mapsto x^3 - x$, with the points at $x = -1$, $x = 0$, and $x = 1$ (dots).
  alt: "An S-shaped cubic curve that rises from the bottom left to the top right, with a hump between -1 and 0 and a dip between 0 and 1, and dots where it crosses the x-axis at -1, 0, and 1."
is: [surjective]
is_not: [
  injective,
  bijective
]
why:
  surjective: >-
    $x \mapsto x^3 - x$, as a function $\reals \to \reals$, is surjective, because it is continuous, and its values go to $-\infty$ as $x \to -\infty$ and to $\infty$ as $x \to \infty$, so every real number is an output.
  injective: >-
    $x \mapsto x^3 - x$ is not injective, because the three inputs $-1$, $0$, and $1$ all have the output $0$.
  bijective: >-
    $x \mapsto x^3 - x$ is not bijective, because it is not injective.
---
