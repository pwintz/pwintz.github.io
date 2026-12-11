---
published: false
title: 'LQG control of $\dot{x} = x + u + w$ with the measurement $y = x + v$'
level: graduate
description: >-
  An unstable system with process noise $w$ and measurement noise $v$, both white noise with intensity $1$, controlled to minimize the average of $x^2 + u^2$ over time, in expectation.
detail: |-
  $$\dot{\hat{x}} = \hat{x} + u + L (y - \hat{x}), \qquad u = -K \hat{x}.$$
values:
  linear_quadratic_gaussian: '$K = 1 + \sqrt{2}$ and $L = 1 + \sqrt{2}$'
is: [
  linear_quadratic_gaussian,
  dynamic_feedback
]
is_not: [linear_quadratic_regulator]
why:
  linear_quadratic_gaussian: |-
    LQG control of $\dot{x} = x + u + w$ with $y = x + v$ uses the LQR gain $K$ and the gain $L$ of a [Kalman filter](/dictionary/definitions/kalman-filter), each from its own Riccati equation:

    $$2 P - P^2 + 1 = 0, \qquad 2 \Sigma - \Sigma^2 + 1 = 0.$$

    The positive solutions are $P = \Sigma = 1 + \sqrt{2}$, so $K = P = 1 + \sqrt{2}$ and $L = \Sigma = 1 + \sqrt{2}$.
    By the [separation principle](/dictionary/definitions/separation-principle), the closed loop has the eigenvalues of $A - B K = -\sqrt{2}$ and of $A - L C = -\sqrt{2}$.
  linear_quadratic_regulator: >-
    LQG control of $\dot{x} = x + u + w$ with $y = x + v$ is not an LQR, because its input $u = -K \hat{x}$ uses the estimate $\hat{x}$, not the state $x$, which is not measured exactly.
    The gain $K = 1 + \sqrt{2}$ is the LQR gain for the cost $\int (x^2 + u^2) \dt$, but the guaranteed margins of the LQR do not carry over.
  dynamic_feedback: >-
    LQG control of $\dot{x} = x + u + w$ with $y = x + v$ is dynamic feedback, because the controller has its own state, the estimate $\hat{x}$.
---
