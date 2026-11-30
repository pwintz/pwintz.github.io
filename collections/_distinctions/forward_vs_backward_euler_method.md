---
published: false
title: Forward Euler Method vs. Backward Euler Method
kind: siblings
areas: [differential-equations, computing]
summary: >
  The [forward Euler method](/dictionary/definitions/forward-euler-method) and the [backward Euler method](/dictionary/definitions/backward-euler-method) both approximate the solution of a [differential equation](/dictionary/definitions/differential-equation) $x^{\prime} = f(t, x)$ by taking steps of length $h$ along straight lines.
  The forward Euler method uses the slope at the start of each step, $x_{k+1} = x_k + h f(t_k, x_k)$, so each step is a direct calculation.
  The backward Euler method uses the slope at the end of each step, $x_{k+1} = x_k + h f(t_{k+1}, x_{k+1})$, so each step solves an equation, but the method stays stable with large steps.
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
