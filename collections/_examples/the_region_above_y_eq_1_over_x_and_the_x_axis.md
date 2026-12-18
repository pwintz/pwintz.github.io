---
published: false
title: 'The region $\setdef{(x, y) \suchthat x > 0 \text{ and } y \geq 1/x}$ and the $x$-axis, as subsets of $\reals^2$'
level: undergraduate
description: >-
  The sets $A = \setdef{(x, y) \suchthat x > 0 \text{ and } y \geq 1/x}$, the region on and above the right branch of the hyperbola $y = 1/x$, and $B = \setdef{(x, 0) \suchthat x \in \reals}$, the $x$-axis.
figure:
  widget: plane
  aspect: 4 / 3
  params:
    x: [-1, 5]
    y: [-1, 3.5]
    shapes:
      - { polygon: [[0.08, 12.5], [0.088, 11.364], [0.097, 10.331], [0.106, 9.391], [0.117, 8.538], [0.129, 7.762], [0.142, 7.056], [0.156, 6.414], [0.171, 5.831], [0.189, 5.301], [0.207, 4.819], [0.228, 4.381], [0.251, 3.983], [0.276, 3.621], [0.304, 3.292], [0.334, 2.992], [0.368, 2.72], [0.404, 2.473], [0.445, 2.248], [0.489, 2.044], [0.538, 1.858], [0.592, 1.689], [0.651, 1.536], [0.716, 1.396], [0.788, 1.269], [0.867, 1.154], [0.953, 1.049], [1.049, 0.953], [1.154, 0.867], [1.269, 0.788], [1.396, 0.716], [1.536, 0.651], [1.689, 0.592], [1.858, 0.538], [2.044, 0.489], [2.248, 0.445], [2.473, 0.404], [2.72, 0.368], [2.992, 0.334], [3.292, 0.304], [3.621, 0.276], [3.983, 0.251], [4.381, 0.228], [4.819, 0.208], [5.301, 0.189], [5.831, 0.171], [6.414, 0.156], [7.056, 0.142], [7.761, 0.129], [8.538, 0.117], [9.391, 0.106], [10.33, 0.097], [11.363, 0.088], [12.5, 0.08], [13.75, 0.073], [13.75, 12.5]], label: 'A', label_at: [2, 2], label_side: "center" }
      - { line: [[0, 0], [1, 0]], color: 1, label: 'B', label_at: [-0.5, 0], label_side: "n" }
  alt: "The region A on and above the right branch of the hyperbola y = 1/x, and the x-axis B. The region comes closer and closer to the x-axis without touching it, so the only line that separates them is the x-axis itself."
values:
  separating_hyperplane: 'Only the line $y = 0$'
is: [separating_hyperplane]
why:
  separating_hyperplane: >-
    The region on and above $y = 1/x$ for $x > 0$ and the $x$-axis have exactly one separating line, the $x$-axis $y = 0$ itself.
    A line that is not horizontal crosses the $x$-axis, so it has points of the $x$-axis strictly on both sides.
    A horizontal line $y = c$ separates the two sets only if $c \geq 0$, so that the $x$-axis is below it, and $c \leq 0$, so that the region is above it, because the region contains points with $y = 1/x$ arbitrarily close to $0$.
    The line $y = 0$ touches the $x$-axis, so no line strictly separates these two disjoint, closed, convex sets.
---
