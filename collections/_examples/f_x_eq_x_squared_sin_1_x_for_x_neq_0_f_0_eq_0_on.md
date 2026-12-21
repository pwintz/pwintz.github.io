---
title: '$f(x) = x^2 \sin(1/x)$ for $x \neq 0$, $f(0) = 0$, on $[-1, 1]$'
level: undergraduate
description: |-
  The function $f$ on $[-1, 1]$ is

  $$f(x) = \begin{cases} x^2 \sin(1/x) & \text{if } x \neq 0, \\ 0 & \text{if } x = 0. \end{cases}$$
figure:
  widget: function-plot
  params:
    x: [-1.2, 1.2]
    y: [-0.5, 0.9]
    curves:
      - {"f": "x^2 sin(1/x)", "label": "f", "samples": 8000, "from": -1, "to": 1, "ends": "[]"}
    points:
      - {"at": [0, 0]}
  caption: |-
    The graph of $f(x) = x^2 \sin(1/x)$ on $[-1, 1]$, with $f(0) = 0$ (dot).
  alt: "The graph of f on the interval from -1 to 1, which oscillates faster and faster toward x = 0 while its height shrinks to 0, and the point (0, 0)."
is: [
  odd_function,
  continuous,
  Lipschitz_continuous,
  uniformly_continuous,
  absolutely_continuous
]
is_not: [continuously_differentiable]
why:
  odd_function: >-
    The function $f(x) = x^2 \sin(1/x)$, with $f(0) = 0$, on $[-1, 1]$ is odd, because $[-1, 1]$ is symmetric about $0$, $(-x)^2 \sin(-1/x) = -x^2 \sin(1/x)$ for every $x \neq 0$, and $f(0) = 0$.
  continuously_differentiable: |-
    The function $f$ is not continuously differentiable, because its derivative is not continuous at $0$.
    At $0$, we have $f^{\prime}(0) = 0$ because 
    
    $$\lim_{h \to 0} \frac{f(h) - f(0)}{h} = \lim_{h \to 0}  h \sin(1/h) = 0.$$
    
    Away from $0$, the product and chain rules give

    $$f^{\prime}(x) = 2x \sin(1/x) - \cos(1/x),$$

    The points $x_n = 1 / (2 \pi n)$ tend to $0$, but $f^{\prime}(x_n) = 0 - \cos(2 \pi n) = -1$ for every $n$, so $f^{\prime}(x_n)$ does not tend to $f^{\prime}(0) = 0$. 
    That is, 

    $$f^{\prime}(0) \neq \lim_{x \to 0} f^{\prime}(x),$$
     
    because the limit does not exist.

    The discontinuity of $f^{\prime}$ at $0$ is not a jump discontinuity, at which the limits from the left and from the right exist but differ.
    Instead, $f^{\prime}$ oscillates: as $x \to 0$, the term $2x \sin(1/x)$ tends to $0$, but the term $-\cos(1/x)$ oscillates between $-1$ and $1$ faster and faster, so $f^{\prime}(x)$ has no limit from either side.
    This oscillation is the only way that a derivative can fail to be continuous, by Darboux's theorem: every derivative has the intermediate value property, so a derivative cannot have a jump discontinuity, such as the jump of a step function.
  Lipschitz_continuous: >-
    The function $f(x) = x^2 \sin(1/x)$ is Lipschitz continuous on $[-1, 1]$ because it is differentiable everywhere with $\abs{f^{\prime}(x)} \leq 3$.
---
