---
title: 'One step of size $h = 0.1$ for $x^{\prime} = -x$, starting from $x(0) = 1$'
level: high-school
figure:
  widget: euler-method
  params:
    system: step
    lambda: -1
    h: 0.1
  caption: |-
    One step of size $h$ of the forward and backward Euler methods for $x^{\prime} = -x$ from $x_0 = 1$, over the slope field, with the solution $x(t) = e^{-t}$.
    Set $h$.
  alt: "The solution of x′ = −x from x(0) = 1 and one step of each Euler method: the forward step follows the slope at its start and lands below the solution, at 0.9 for h = 0.1, and the backward step follows the slope at its end and lands above it, at about 0.9091. The step size can be changed."
description: >-
  The exact solution is $x(t) = e^{-t}$, so $x(0.1) = e^{-0.1} \approx 0.9048$.
values:
  forward_euler_method: '$x_1 = 0.9$'
  backward_euler_method: '$x_1 = 1 / 1.1 \approx 0.9091$'
why:
  forward_euler_method: |-
    One forward Euler step of size $0.1$ for $x^{\prime} = -x$ from $x_0 = 1$ uses the slope $-x_0 = -1$ at the start of the step:

    $$x_1 = 1 + 0.1(-1) = 0.9.$$

    This is below the exact value $e^{-0.1} \approx 0.9048$, because the slope at the start is the steepest slope of the step.
  backward_euler_method: |-
    One backward Euler step of size $0.1$ for $x^{\prime} = -x$ from $x_0 = 1$ uses the slope $-x_1$ at the end of the step, so $x_1$ solves

    $$x_1 = 1 + 0.1(-x_1),$$

    which gives $x_1 = 1 / 1.1 \approx 0.9091$.
    This is above the exact value $e^{-0.1} \approx 0.9048$, because the slope at the end is the shallowest slope of the step.
---
