---
title: 'One step of size $h = 0.5$ for $x^{\prime} = x$, starting from $x(0) = 1$'
level: high-school
figure:
  widget: euler-method
  params:
    method: both
    lambda: 1
    h: 0.5
    t_max: 0.5
  caption: |-
    The solution $x(t) = e^{t}$ of $x^{\prime} = x$ with $x(0) = 1$, and one step of size $h = 0.5$ of the forward and backward Euler methods.
    Set $h$ and $\lambda$.
  alt: "The solution of x′ = x from x(0) = 1, which reaches about 1.6487 at t = 0.5, and one step of each Euler method: the forward step lands below the solution, at 1.5, and the backward step lands above it, at 2. The step size and λ can be changed."
description: >-
  The exact solution is $x(t) = e^{t}$, so $x(0.5) = e^{0.5} \approx 1.6487$.
values:
  forward_euler_method: '$x_1 = 1.5$'
  backward_euler_method: '$x_1 = 2$'
why:
  forward_euler_method: |-
    One forward Euler step of size $0.5$ for $x^{\prime} = x$ from $x_0 = 1$ uses the slope $x_0 = 1$ at the start of the step:

    $$x_1 = 1 + 0.5(1) = 1.5.$$

    This is below the exact value $e^{0.5} \approx 1.6487$, because the solution grows faster as it goes.
  backward_euler_method: |-
    One backward Euler step of size $0.5$ for $x^{\prime} = x$ from $x_0 = 1$ uses the slope $x_1$ at the end of the step, so $x_1$ solves

    $$x_1 = 1 + 0.5 x_1,$$

    which gives $x_1 = 2$.
    This is above the exact value $e^{0.5} \approx 1.6487$.
---
