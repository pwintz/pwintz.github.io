---
published: false
title: 'A random number $X$ uniform on $[-1, 1]$ and its square $Y = X^2$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 16 / 9
  params:
    x: [-1.3, 1.3]
    y: [-0.2, 1.2]
    equal: true
    curves:
      - { f: "x^2", from: -1, to: 1, ends: "[]", label: "y = x^2" }
  caption: |-
    The values of the pair $(X, Y)$, which lie on the parabola $y = x^2$ for $-1 \leq x \leq 1$.
  alt: "The parabola y = x squared for x from -1 to 1, which contains every value of the pair (X, X squared). The parabola is symmetric about the y-axis, so X and its square are uncorrelated, but Y is determined by X, so they are dependent."
values:
  correlation: 'Uncorrelated'
  statistical_independence: 'Dependent'
why:
  correlation: |-
    For $X$ uniform on $[-1, 1]$, the random variables $X$ and $Y = X^2$ are uncorrelated, because $\mathbb{E}[X] = 0$ and $\mathbb{E}[X^3] = 0$ by symmetry, so

    $$\operatorname{Cov}(X, X^2) = \mathbb{E}[X^3] - \mathbb{E}[X] \, \mathbb{E}[X^2] = 0.$$
  statistical_independence: >-
    For $X$ uniform on $[-1, 1]$, the random variables $X$ and $Y = X^2$ are dependent, because $Y$ is determined by $X$.
    For example, $P(X > 1/2 \text{ and } X^2 < 1/4) = 0$, but $P(X > 1/2) \, P(X^2 < 1/4) = (1/4)(1/2) = 1/8$.
---
