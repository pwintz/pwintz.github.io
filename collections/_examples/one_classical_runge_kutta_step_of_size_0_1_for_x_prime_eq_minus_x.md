---
published: false
title: 'One classical Runge–Kutta step for $x^{\prime} = -x$'
level: undergraduate
description: >-
  The step has size $h = 0.1$ and starts from $x(0) = 1$.
  The exact solution is $x(t) = e^{-t}$, so $x(0.1) = e^{-0.1} \approx 0.904837418$.
values:
  runge_kutta_method: '$x_1 = 0.9048375$'
why:
  runge_kutta_method: |-
    One classical Runge–Kutta step of size $0.1$ for $x^{\prime} = -x$ from $x_0 = 1$ computes four slopes:

    $$\begin{aligned}
    k_1 &= -x_0 = -1, \\
    k_2 &= -\big(x_0 + 0.05 k_1\big) = -0.95, \\
    k_3 &= -\big(x_0 + 0.05 k_2\big) = -0.9525, \\
    k_4 &= -\big(x_0 + 0.1 k_3\big) = -0.90475.
    \end{aligned}$$

    The step moves along their weighted average:

    $$x_1 = 1 + \frac{0.1}{6} \big({-1} + 2(-0.95) + 2(-0.9525) + (-0.90475)\big) = 0.9048375.$$

    This differs from the exact value $e^{-0.1} \approx 0.904837418$ by less than $10^{-7}$.
    The value $x_1$ is the Taylor polynomial $1 + z + z^2/2 + z^3/6 + z^4/24$ of $e^{z}$ at $z = -0.1$, because the factor $R(z)$ of the classical method for $x^{\prime} = \lambda x$ is that polynomial with $z = h \lambda$.
---
