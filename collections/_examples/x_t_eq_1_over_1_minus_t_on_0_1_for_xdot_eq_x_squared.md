---
published: false
title: '$x(t) = 1/(1 - t)$ on $[0, 1)$, the solution of $\dot{x} = x^2$ from $x(0) = 1$'
level: undergraduate
description: |-
  The function $x(t) = 1/(1 - t)$ solves $\dot{x} = x^2$, because $\dot{x}(t) = 1/(1 - t)^2 = x(t)^2$, and $x(0) = 1$.
  Because $x(t) \to \infty$ as $t \to 1$, the solution is defined only for $t \in [0, 1)$.
figure:
  widget: function-plot
  params:
    var: t
    y_var: x
    x: [-0.3, 1.5]
    y: [-0.5, 8]
    curves:
      - { f: "1/(1 - t)", samples: 2000, from: 0, to: 1, ends: "[ ", label: "x(t)" }
  alt: "The solution x(t) = 1/(1 - t), which starts at 1 when t = 0 and grows without bound as t approaches 1."
is: [locally_absolutely_continuous]
is_not: [absolutely_continuous]
why:
  absolutely_continuous: |-
    The solution $x(t) = 1/(1 - t)$ on $[0, 1)$ is not absolutely continuous, because no $\delta > 0$ works for $\varepsilon = 1$.
    For every $\delta > 0$, choose $s \in [0, 1)$ such that $1 - s < \delta$.
    Every interval $(s, y)$ such that $s < y < 1$ has length less than $\delta$, but $x(y) - x(s) > 1$ when $y$ is close enough to $1$, because $x(y) \to \infty$ as $y \to 1$.
  locally_absolutely_continuous: >-
    The solution $x(t) = 1/(1 - t)$ on $[0, 1)$ is locally absolutely continuous, because each closed bounded interval $[a, b] \subset [0, 1)$ has $b < 1$, and on $[a, b]$ the derivative $1/(1 - t)^2$ is at most $1/(1 - b)^2$, so $x$ is Lipschitz continuous, and hence absolutely continuous, on $[a, b]$.
---
