---
published: false
title: 'The unity-feedback loop with $L(s) = 4/\bigl(s (s + 2)\bigr)$, whose closed-loop transfer function is $T(s) = 4/(s^2 + 2 s + 4)$'
level: undergraduate
description: >-
  A feedback loop whose closed loop is the second-order system with the damping ratio $\zeta = 0.5$ and the natural frequency $\omega_n = 2$, with a unit step in the set point $r$.
figure:
  widget: function-plot
  params:
    var: t
    x: [0, 8]
    y: [-0.1, 1.3]
    curves:
      - { f: "1 - exp(-t) (cos(sqrt(3) t) + sin(sqrt(3) t) / sqrt(3))", from: 0, label: 'y' }
    segments:
      - { from: [0, 1], to: [8, 1], color: 6, dash: true }
  caption: |-
    The step response $y(t)$ of $T(s) = 4/(s^2 + 2 s + 4)$, and its final value $1$ (dashed).
  alt: "The step response of the closed loop, which rises from 0, passes its final value 1, peaks at about 1.16 near t = 1.8, and oscillates with shrinking size about 1."
values:
  step_response: '$y(t) = 1 - e^{-t} \bigl(\cos(\sqrt{3} t) + \sin(\sqrt{3} t)/\sqrt{3}\bigr)$'
  overshoot: '$M_p = e^{-\pi/\sqrt{3}} \approx 16.3\%$'
  rise_time: '$t_r \approx 0.82$ s'
  settling_time: '$t_s \approx 4.39$ s'
  steady_state_error: '$e_{ss} = 0$'
why:
  step_response: >-
    The step response of the loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ is $y(t) = 1 - e^{-t} \bigl(\cos(\sqrt{3} t) + \sin(\sqrt{3} t)/\sqrt{3}\bigr)$, because the closed-loop poles, the roots of $s^2 + 2 s + 4$, are $-1 \pm i \sqrt{3}$, and $y(0) = 0$ and $\dot{y}(0) = 0$.
  overshoot: >-
    The overshoot of the loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ is $e^{-\pi/\sqrt{3}} \approx 16.3\%$, from the formula $M_p = \exp\bigl(-\pi \zeta/\sqrt{1 - \zeta^2}\bigr)$ with the damping ratio $\zeta = 0.5$; the peak is reached at $t_p = \pi/\sqrt{3} \approx 1.81$ s.
  rise_time: >-
    The rise time of the loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ is about $0.82$ s, because the step response reaches $0.1$ at $t_{10} \approx 0.24$ s and $0.9$ at $t_{90} \approx 1.06$ s.
  settling_time: >-
    The settling time of the loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ is about $4.39$ s, the last time that the decaying oscillation of the step response is $0.01$ away from the final value $1$.
  steady_state_error: >-
    The steady-state error of the loop $L(s) = 4/\bigl(s (s + 2)\bigr)$ for a unit step is $0$, because $L(s)$ has a pole at $s = 0$, so $T(0) = 1$.
---
