---
published: false
title: Linear Ordinary Differential Equation
term: linear ordinary differential equation
applies_to: differential equations
synonyms: [linear ODE, linear differential equation]
levels:
  high-school:
    text: |-
      Consider a [differential equation](/dictionary/definitions/differential-equation) for an unknown function $y(t)$.
      The equation is _linear_ if $y$ and its derivatives appear in the equation only multiplied by known functions of $t$ and added together, as in

      $$y^{\prime \prime}(t) + 3 y^{\prime}(t) + 2 y(t) = \cos(t).$$

      In a linear differential equation, $y$ and its derivatives are not squared, multiplied by one another, or put inside other functions, as in $\sin(y(t))$.
  undergraduate:
    text: |-
      Let $n$ be a positive [integer](/dictionary/definitions/integer).
      A _linear ordinary differential equation_ of order $n$ for an unknown function $y$ of one variable $t$ is an equation of the form

      $$a_n(t) y^{(n)}(t) + \cdots + a_1(t) y^{\prime}(t) + a_0(t) y(t) = g(t),$$

      where the coefficients $a_0, \dots, a_n$ and the right-hand side $g$ are given functions, and $a_n$ is not the zero function.
properties:
  - |-
    The equation is _homogeneous_ if $g$ is the zero function.
  - |-
    (Superposition.)
    If $y_1$ and $y_2$ are solutions of a homogeneous linear equation, then $c_1 y_1 + c_2 y_2$ is a solution for all numbers $c_1$ and $c_2$.
  - |-
    Every solution of a linear equation is the sum of one fixed solution and a solution of the homogeneous equation with the same coefficients.
  - |-
    If the coefficients are [constant](/dictionary/definitions/constant-function), then $e^{r t}$ is a solution of the homogeneous equation exactly when $r$ is a root of the [characteristic equation](/dictionary/definitions/characteristic-equation) $a_n r^n + \cdots + a_1 r + a_0 = 0$.
  - |-
    If the coefficients are [constant](/dictionary/definitions/constant-function), then the [transfer function](/dictionary/definitions/transfer-function) from $g$ to $y$ is $1/(a_n s^n + \cdots + a_1 s + a_0)$.
---
### Linear in the Unknown Function

The coefficients $a_k(t)$ and the right-hand side $g(t)$ may be nonlinear functions of $t$, such as $t^2$ or $\sin(t)$.
"Linear" refers only to how the unknown function $y$ and its derivatives appear.
For example, $t^2 y^{\prime}(t) + \sin(t) y(t) = e^t$ is linear, but $y^{\prime}(t) + y(t)^2 = 0$ is not.

### Systems of Linear Equations

A system of linear ordinary differential equations in the unknown functions $x_1, \dots, x_n$ can be written as $\vect{x}^{\prime}(t) = A(t) \vect{x}(t) + \vect{g}(t)$ with a matrix $A(t)$.
Every linear equation of order $n$ can be written as such a system with $x_1 = y$, $x_2 = y^{\prime}$, …, $x_n = y^{(n - 1)}$.
