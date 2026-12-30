---
published: false
title: Forward Euler Method vs. Backward Euler Method
kind: siblings
areas: [differential-equations, computing]
summary: >
  The [forward Euler method](/dictionary/definitions/forward-euler-method) and the [backward Euler method](/dictionary/definitions/backward-euler-method) both approximate the solution of a [differential equation](/dictionary/definitions/differential-equation) $x^{\prime} = f(t, x)$ by taking steps of length $h$ along straight lines.
  The forward Euler method uses the slope at the start of each step, $x_{k+1} = x_k + h f(t_k, x_k)$, so each step is a direct calculation.
  The backward Euler method uses the slope at the end of each step, $x_{k+1} = x_k + h f(t_{k+1}, x_{k+1})$, so each step solves an equation.
  For a stable equilibrium, the backward Euler method approaches the equilibrium without crossing the equilibrium for every step size $h$, but the forward Euler method does so only if $h$ is small.
figure:
  widget: euler-method
  params:
    method: both
    lambda: -2
    h: 1.1
  caption: |-
    The forward and backward Euler methods for $x^{\prime} = \lambda x$ with $x(0) = 1$.
figures:
  slopes:
    widget: euler-method
    params:
      system: step
      lambda: -2
      h: 0.75
    caption: |-
      One forward Euler step and one backward Euler step for $x^{\prime} = -2 x$ from $x_0 = 1$, over the slope field.
  crossing:
    widget: euler-method
    params:
      method: both
      lambda: -2
      h: 0.75
    caption: |-
      The forward and backward Euler methods for $x^{\prime} = -2 x$ with $x(0) = 1$ and $h = 0.75$.
  cubic:
    widget: euler-method
    params:
      system: cubic
      method: both
      x0: 2
      h: 0.3
    caption: |-
      The forward and backward Euler methods for $x^{\prime} = -x^3$ with $x(0) = 2$.
  growing:
    widget: euler-method
    params:
      method: backward
      lambda: 2
      h: 1.25
    caption: |-
      The backward Euler method for $x^{\prime} = 2 x$ with $x(0) = 1$ and $h = 1.25$.
terms:
  - forward_euler_method
  - backward_euler_method
examples_note: >-
  Each cell is the approximation that the method in that column gives for the differential equation in that row.
examples:
  - example: one_euler_step_of_size_0_1_for_x_prime_eq_minus_x
  - example: one_euler_step_of_size_0_5_for_x_prime_eq_x
  - example: euler_steps_of_size_0_5_for_x_prime_eq_minus_10_x
    why: >-
      For $x^{\prime} = -10 x$ with $h = 0.5$, the forward Euler method multiplies by $-4$ at each step and blows up, while the backward Euler method multiplies by $1/6$ at each step and decays like the exact solution.
      This is why stiff equations are solved with implicit methods such as the backward Euler method.
---
## Notes

- "Euler's method" usually means the [forward Euler method](/dictionary/definitions/forward-euler-method).
- For $x^{\prime} = \lambda x$, the forward Euler method multiplies by $1 + h \lambda$ at each step, which is the start of the [Taylor series](/dictionary/definitions/taylor-series) of $e^{h \lambda}$, and the [backward Euler method](/dictionary/definitions/backward-euler-method) multiplies by $1 / (1 - h \lambda)$, which also agrees with $e^{h \lambda}$ to first order.
- Averaging the two slopes gives the trapezoidal rule, which is second-order accurate.

### Why the backward Euler method overshoots less

For $x^{\prime} = \lambda x$ with $\lambda < 0$, the exact solution multiplies by $e^{h \lambda}$ at each step, and for every step size $h > 0$,

$$1 + h \lambda < e^{h \lambda} < \frac{1}{1 - h \lambda}.$$

The forward Euler method uses the slope at the start of the step, where the solution is moving fastest, so the forward Euler method decays too fast.
If $h > 1 / \abs{\lambda}$, then the forward Euler factor $1 + h \lambda$ is negative and the approximation jumps across the equilibrium.
If $h > 2 / \abs{\lambda}$, then $\abs{1 + h \lambda} > 1$ and the approximation grows.
The backward Euler method uses the slope at the end of the step, where the solution is moving slowest, so the backward Euler method decays too slowly.
The backward Euler factor $1 / (1 - h \lambda)$ is between $0$ and $1$ for every $h > 0$, so the approximation approaches the equilibrium without crossing the equilibrium.
Each forward Euler step follows the slope field at the start of the step, and each backward Euler step follows the slope field at the end of the step.

{% include dictionary-figure.html name="slopes" %}

For $\lambda = -2$ and $h = 0.75$, the forward Euler factor is $-0.5$, so the forward Euler values cross the equilibrium at each step but still decay.
For $h = 1.1$, as in the figure at the top of this page, the forward Euler factor is $-1.2$, so the forward Euler values grow.

{% include dictionary-figure.html name="crossing" %}

The same holds for nonlinear equations.
Suppose that $f(0) = 0$ and $f$ is [strictly decreasing](/dictionary/definitions/strictly-decreasing-function), so each solution of $x^{\prime} = f(x)$ moves toward $0$.
If $x_k > 0$, then the backward Euler step solves

$$x_{k+1} - h f(x_{k+1}) = x_k.$$

The function $y \mapsto y - h f(y)$ is [strictly increasing](/dictionary/definitions/strictly-increasing-function) and is $0$ at $y = 0$, so $x_{k+1} > 0$.
Then $f(x_{k+1}) < 0$, so $x_{k+1} = x_k + h f(x_{k+1}) < x_k$.
Hence, the backward Euler values decrease toward $0$ without crossing $0$, for every $h > 0$.
The forward Euler values cross $0$ as soon as $h > x_k / \abs{f(x_k)}$.
For $x^{\prime} = -x^3$ with $x_0 = 2$ and $h = 0.3$, the first forward Euler value is $x_1 = 2 - 0.3(8) = -0.4$, which is on the other side of $0$.

{% include dictionary-figure.html name="cubic" %}

### Stable is not the same as accurate

The two methods err in opposite directions by about the same amount, $\pm \tfrac{h^2}{2} x^{\prime\prime}$ per step.
For $x^{\prime} = \lambda x$ with $\lambda > 0$ and $h > 2 / \lambda$, the backward Euler values decay even though the exact solution grows.
For $\lambda = 2$ and $h = 1.25$, the backward Euler factor is $1 / (1 - 2.5) = -2/3$, so the backward Euler values shrink toward $0$ while the exact solution $e^{2 t}$ grows.

{% include dictionary-figure.html name="growing" %}
