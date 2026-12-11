---
published: false
title: 'The LQR state feedback $u = -(1 + \sqrt{2}) x$ for $\dot{x} = x + u$, minimizing $\int_0^\infty \bigl(x(t)^2 + u(t)^2\bigr) \dt$'
level: undergraduate
values:
  linear_quadratic_regulator: '$K = 1 + \sqrt{2} \approx 2.41$'
is: [
  linear_quadratic_regulator,
  state_feedback
]
is_not: [linear_quadratic_gaussian]
why:
  linear_quadratic_regulator: |-
    The LQR gain for $\dot{x} = x + u$ with the cost $\int_0^\infty (x^2 + u^2) \dt$ is $K = 1 + \sqrt{2}$.
    The algebraic Riccati equation with $A = 1$, $B = 1$, $Q = 1$, and $R = 1$ is

    $$2 P - P^2 + 1 = 0,$$

    whose positive solution is $P = 1 + \sqrt{2}$, so $K = R\invs B P = 1 + \sqrt{2}$, and the closed loop $\dot{x} = (1 - K) x = -\sqrt{2} x$ is stable.
  linear_quadratic_gaussian: >-
    The LQR state feedback $u = -(1 + \sqrt{2}) x$ for $\dot{x} = x + u$ is not LQG control, because it uses the state $x$ itself, which the LQR assumes is measured exactly, not an estimate of $x$ from noisy measurements.
  state_feedback: >-
    The LQR input $u = -(1 + \sqrt{2}) x$ for $\dot{x} = x + u$ is state feedback, because it is computed from the state $x$.
---
