---
title: '$\int_0^1 x \diff{g}(x)$, where $g$ is $0$ before $1/2$ and $1$ from $1/2$ on'
level: undergraduate
detail: |-
  The function $g : [0, 1] \to \reals$ is the step function that jumps from $0$ to $1$ at $x = 1/2$:

  $$g(x) = \begin{cases} 0 & \text{if } x < 1/2, \\ 1 & \text{if } x \geq 1/2. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-0.1, 1.15]
    y: [-0.15, 1.25]
    curves:
      - { f: "x", from: 0, to: 1, ends: "[]", key: 'x' }
      - { f: "0", from: 0, to: 0.5, ends: "[)", key: 'g(x)' }
      - { f: "1", same: true, from: 0.5, to: 1, ends: "[]" }
  alt: "The graphs of x and g(x) on the interval from 0 to 1. The function g is 0 for x less than 1/2 and jumps to 1 at x = 1/2, where the graph of x has the height 1/2."
values:
  riemann_stieltjes_integral: '$\int_0^1 x \diff{g}(x) = 1/2$'
  riemann_integral: 'None'
why:
  riemann_stieltjes_integral: >-
    Consider a partition $0 = x_0 < x_1 < \dots < x_n = 1$ and points $t_k \in [x_{k-1}, x_k]$.
    The change $g(x_k) - g(x_{k-1})$ is $1$ for the one subinterval such that $x_{k-1} < 1/2 \leq x_k$, and $0$ for every other subinterval.
    The sum $\sum_{k=1}^{n} t_k \bigl(g(x_k) - g(x_{k-1})\bigr)$ is therefore the point $t_k$ of that one subinterval, which approaches $1/2$ as the longest subinterval shrinks to $0$.
  riemann_integral: >-
    The integral of $x$ with respect to $g$ is not a Riemann integral, because its sums weight the values of $x$ by the changes in $g$ instead of the lengths of the subintervals.
    It also cannot be rewritten as the Riemann integral $\int_0^1 x g^{\prime}(x) \dx$, because $g$ has no derivative at $1/2$.
    Everywhere else, $g^{\prime}(x) = 0$, which misses the contribution of the jump.
---
