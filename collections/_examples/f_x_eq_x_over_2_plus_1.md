---
published: false
title: '$f(x) = x/2 + 1$ on $\reals$'
level: high-school
figure:
  widget: function-plot
  aspect: 1 / 1
  params:
    x: [-0.5, 5.5]
    y: [-0.5, 5.5]
    equal: true
    curves:
      - { f: "x/2 + 1", color: 0, label: 'f(x) = x/2 + 1', label_at: 0.8 }
      - { f: "x", color: 6, dash: true, label: 'y = x', label_at: 4.8 }
    segments:
      - { from: [4.6, 0], to: [4.6, 3.3], color: 1, key: '\text{iterates } 4.6, \ f(4.6), \ f(f(4.6)), \dots' }
      - { from: [4.6, 3.3], to: [3.3, 3.3], color: 1 }
      - { from: [3.3, 3.3], to: [3.3, 2.65], color: 1 }
      - { from: [3.3, 2.65], to: [2.65, 2.65], color: 1 }
      - { from: [2.65, 2.65], to: [2.65, 2.325], color: 1 }
      - { from: [2.65, 2.325], to: [2.325, 2.325], color: 1 }
      - { from: [2.325, 2.325], to: [2.325, 2.1625], color: 1 }
      - { from: [2.325, 2.1625], to: [2.1625, 2.1625], color: 1 }
    points:
      - { at: [4.6, 0], color: 1 }
      - { at: [2, 2], label: '(2, 2)', label_side: "nw" }
  alt: "The graph of f(x) = x/2 + 1 and the line y = x, which cross at the fixed point (2, 2), and the iterates of f from 4.6, drawn as a staircase between the graph and the line that closes in on (2, 2), halving the distance to 2 at each step."
values:
  fixed_point: '$x = 2$'
is: [contraction_map]
why:
  fixed_point: >-
    The fixed point of $f(x) = x/2 + 1$ is $x = 2$, because $x = x/2 + 1$ has the only solution $x = 2$.
  contraction_map: |-
    The function $f(x) = x/2 + 1$ is a contraction with $L = 1/2$, because, for all $x$ and $y$,

    $$\abs{f(x) - f(y)} = \abs{\frac{x}{2} - \frac{y}{2}} = \frac{1}{2} \abs{x - y}.$$

    From every starting number, the iterates $x, f(x), f(f(x)), \dots$ approach the fixed point $2$, and each step halves the distance to $2$.
---
