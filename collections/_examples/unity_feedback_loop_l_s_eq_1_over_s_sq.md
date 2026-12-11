---
published: false
title: 'The unity-feedback loop with $L(s) = 1/s^2$, whose closed-loop transfer function is $T(s) = 1/(s^2 + 1)$'
level: undergraduate
description: >-
  The double integrator $\ddot{y} = u$ under the feedback $u = e = r - y$, with a unit step in the set point $r$.
figure:
  widget: function-plot
  params:
    var: t
    x: [0, 15]
    y: [-0.3, 2.3]
    curves:
      - { f: "1 - cos(t)", from: 0, label: 'y' }
    segments:
      - { from: [0, 1], to: [15, 1], color: 6, dash: true }
  caption: |-
    The step response $y(t) = 1 - \cos t$ of $T(s) = 1/(s^2 + 1)$, and the set point $1$ (dashed).
  alt: "The step response 1 − cos t, which oscillates between 0 and 2 forever and has no final value."
values:
  step_response: '$y(t) = 1 - \cos t$'
  overshoot: 'Not defined'
  rise_time: 'Not defined'
  settling_time: 'Not defined'
  steady_state_error: '$\lim_{t \to \infty} e(t)$ does not exist'
why:
  step_response: >-
    The step response of the loop $L(s) = 1/s^2$ is $y(t) = 1 - \cos t$, because the closed loop is $\ddot{y} = 1 - y$ with $y(0) = 0$ and $\dot{y}(0) = 0$.
  overshoot: >-
    The overshoot of the loop $L(s) = 1/s^2$ is not defined, because the step response $1 - \cos t$ has no final value to measure the overshoot from, although it reaches twice the set point.
  rise_time: >-
    The rise time of the loop $L(s) = 1/s^2$ is not defined, because the step response $1 - \cos t$ has no final value.
  settling_time: >-
    The settling time of the loop $L(s) = 1/s^2$ is not defined, because the step response $1 - \cos t$ oscillates forever and never settles.
  steady_state_error: >-
    The loop $L(s) = 1/s^2$ has no steady-state error, because the error $e(t) = \cos t$ has no limit.
---
