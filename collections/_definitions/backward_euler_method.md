---
title: Backward Euler Method
term: backward Euler method
applies_to: differential equations
synonyms: [implicit Euler method]
levels:
  high-school:
    text: |-
      Consider a quantity $x$ that changes with time $t$, whose rate of change is given by a formula $f(t, x)$, and whose value $x_0$ at the time $t_0$ is known.
      The _backward Euler method_ approximates the values of $x$ at the times $t_1 = t_0 + h$, $t_2 = t_0 + 2h$, and so on, for a small time step $h$.
      Each step moves along a straight line whose slope is the rate of change at the end of the step, so each new value $x_{k+1}$ is found by solving the equation

      $$x_{k+1} = x_k + h f(t_{k+1}, x_{k+1}).$$
    figure:
      widget: euler-method
      params:
        method: backward
        lambda: -2
        h: 0.25
      caption: |-
        The backward Euler method for $x^{\prime} = \lambda x$ with $x(0) = 1$.
  undergraduate:
    text: |-
      Consider the initial value problem

      $$\vect{x}^{\prime}(t) = f(t, \vect{x}(t)), \quad \vect{x}(t_0) = \vect{x}_0,$$

      where $\vect{x}(t) \in \reals^n$, and a step size $h > 0$ with the times $t_k = t_0 + k h$.
      The _backward Euler method_ approximates $\vect{x}(t_k)$ by the sequence $\vect{x}_0, \vect{x}_1, \vect{x}_2, \dots$ such that, for each $k$,

      $$\vect{x}_{k+1} = \vect{x}_k + h f(t_{k+1}, \vect{x}_{k+1}).$$
    figure:
      widget: euler-method
      params:
        method: backward
        system: rotation
        h: 0.25
      caption: |-
        The backward Euler method for $\vect{x}^{\prime} = A \vect{x}$ with $A = [0, -1; 1, 0]$ and $\vect{x}(0) = (1, 0)$, and the exact solution $\vect{x}(t) = (\cos t, \sin t)$.
properties:
  - |-
    The backward Euler method is _implicit_: the new value $\vect{x}_{k+1}$ appears on both sides of its equation, so each step solves an equation for $\vect{x}_{k+1}$, which is often done by Newton's method.
  - |-
    The backward Euler method is first-order accurate: if $f$ is smooth, then the error at a fixed time is at most a constant times $h$.
  - |-
    For the test equation $x^{\prime} = \lambda x$ with $\lambda < 0$, the backward Euler method gives $x_{k+1} = x_k / (1 - h \lambda)$, which decays to $0$ for every step size $h > 0$ (the method is _A-stable_).
    So the backward Euler method can take large steps for stiff equations, which have fast-decaying parts.
---
