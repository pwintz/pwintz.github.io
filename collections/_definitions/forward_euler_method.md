---
published: false
title: Forward Euler Method
term: forward Euler method
applies_to: differential equations
synonyms: [explicit Euler method, Euler's method]
levels:
  high-school:
    text: |-
      Consider a quantity $x$ that changes with time $t$, whose rate of change is given by a formula $f(t, x)$, and whose value $x_0$ at the time $t_0$ is known.
      The _forward Euler method_ approximates the values of $x$ at the times $t_1 = t_0 + h$, $t_2 = t_0 + 2h$, and so on, for a small time step $h$.
      Each step moves along a straight line whose slope is the rate of change at the start of the step:

      $$x_{k+1} = x_k + h f(t_k, x_k).$$
    figure:
      widget: euler-method
      params:
        method: forward
        lambda: -2
        h: 0.25
      caption: |-
        The forward Euler method for $x^{\prime} = \lambda x$ with $x(0) = 1$.
  undergraduate:
    text: |-
      Consider the initial value problem

      $$x^{\prime}(t) = f(t, x(t)), \quad x(t_0) = x_0,$$

      where $x(t) \in \reals^n$, and a step size $h > 0$ with the times $t_k = t_0 + k h$.
      The _forward Euler method_ approximates $x(t_k)$ by the sequence $x_0, x_1, x_2, \dots$ defined by

      $$x_{k+1} = x_k + h f(t_k, x_k).$$
    figure:
      widget: euler-method
      params:
        method: forward
        system: rotation
        h: 0.25
      caption: |-
        The forward Euler method for $x^{\prime} = A x$ with $A = [0, -1; 1, 0]$ and $x(0) = (1, 0)$, and the exact solution $x(t) = (\cos t, \sin t)$.
properties:
  - |-
    The forward Euler method is _explicit_: each new value $x_{k+1}$ is given by a formula in the known value $x_k$, with no equation to solve.
  - |-
    The forward Euler method is first-order accurate: if $f$ is smooth, then the error at a fixed time is at most a constant times $h$.
  - |-
    For the test equation $x^{\prime} = \lambda x$ with $\lambda < 0$, the forward Euler method gives $x_{k+1} = (1 + h \lambda) x_k$, which decays to $0$ only if $h < 2 / \abs{\lambda}$.
    So the forward Euler method needs very small steps for stiff equations, which have fast-decaying parts.
---
