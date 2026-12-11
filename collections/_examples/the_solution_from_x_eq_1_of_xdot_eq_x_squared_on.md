---
published: false
title: 'The solution from $x = 1$ of $\dot{x} = x^2$ on $C = \reals$'
level: graduate
figure:
  widget: function-plot
  params:
    var: t
    y_var: x
    x: [-2, 1.5]
    y: [-0.5, 8]
    curves:
      - { f: "1/(1 - t)", to: 0.999, label: "x(t) = 1/(1 - t)", label_at: -1.2 }
    points:
      - { at: [0, 1] }
  caption: |-
    The solution $x(t) = 1/(1 - t)$, with $x(0) = 1$ (dot).
  alt: "The solution starting from x = 1 at t = 0, which increases faster and faster and grows without bound as t approaches 1."
is: [maximal_solution]
is_not: [
  complete_solution,
  zeno_solution
]
why:
  maximal_solution: >-
    The solution from $x = 1$ is $x(t) = 1/(1 - t)$, which is maximal because it escapes to infinity at $t = 1$ and so cannot be extended.
  complete_solution: >-
    The solution from $x = 1$ is not complete, because it exists only for $t < 1$.
  zeno_solution: >-
    The solution from $x = 1$ of $\dot{x} = x^2$ is not Zeno, even though it stops at a finite time, because it has no jumps: it escapes to infinity at $t = 1$ by flowing, not by jumping infinitely many times.
---
