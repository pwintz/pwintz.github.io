---
title: 'Steps of size $h = 0.5$ for $x^{\prime} = -10 x$, starting from $x(0) = 1$'
level: undergraduate
figure:
  widget: euler-method
  params:
    method: both
    lambda: -10
    h: 0.5
    t_max: 1.5
  caption: |-
    The solution $x(t) = e^{-10 t}$ of $x^{\prime} = -10 x$ with $x(0) = 1$, and the forward and backward Euler values with $h = 0.5$.
    Set $h$ and $\lambda$.
  alt: "The solution of x′ = −10x from x(0) = 1, which decays almost at once to 0, the forward Euler values with step size 0.5, which alternate in sign and grow, 1, −4, 16, −64, and the backward Euler values, which decay, 1, 1/6, 1/36, 1/216. The step size and λ can be changed."
description: >-
  The exact solution $x(t) = e^{-10 t}$ decays quickly to $0$, so this equation is stiff for the step size $h = 0.5$.
values:
  forward_euler_method: '$x_k = (-4)^k$'
  backward_euler_method: '$x_k = (1/6)^k$'
why:
  forward_euler_method: |-
    The forward Euler method with $h = 0.5$ for $x^{\prime} = -10 x$ gives

    $$x_{k+1} = x_k + 0.5(-10 x_k) = -4 x_k,$$

    so $x_k = (-4)^k$, which alternates in sign and grows without bound: $1, -4, 16, -64, \dots$.
    The forward Euler method is unstable here because $h = 0.5$ is larger than $2 / 10 = 0.2$.
  backward_euler_method: |-
    The backward Euler method with $h = 0.5$ for $x^{\prime} = -10 x$ gives $x_{k+1} = x_k + 0.5(-10 x_{k+1})$, so

    $$x_{k+1} = \frac{x_k}{6},$$

    and $x_k = (1/6)^k$, which decays to $0$ like the exact solution.
---
