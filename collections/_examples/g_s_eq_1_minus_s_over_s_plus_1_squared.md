---
published: false
title: 'The transfer function $G(s) = (1 - s)/(s + 1)^2$'
level: undergraduate
figure:
  widget: function-plot
  params:
    var: t
    x: [0, 10]
    y: [-0.4, 1.2]
    curves:
      - { f: "1 - (1 + 2 t) exp(-t)", from: 0, label: 'y' }
    segments:
      - { from: [0, 1], to: [10, 1], color: 6, dash: true }
    points:
      - { at: [0.5, -0.213], label: '(0.5, -0.21)', label_side: s }
  caption: |-
    The step response $y(t)$ of $G(s) = (1 - s)/(s + 1)^2$, its lowest point, and its final value $1$ (dashed).
  alt: "The step response of (1 − s)/(s + 1) squared, which first dips below 0 to about −0.21 at t = 0.5, then rises to its final value 1 without passing it."
values:
  step_response: '$y(t) = 1 - (1 + 2 t) e^{-t}$'
  overshoot: '$M_p = 0$'
  rise_time: '$t_r \approx 3.15$ s'
  settling_time: '$t_s \approx 7.36$ s'
is: [non_minimum_phase]
is_not: [minimum_phase]
why:
  step_response: >-
    The step response of $G(s) = (1 - s)/(s + 1)^2$ is $y(t) = 1 - (1 + 2 t) e^{-t}$, the inverse Laplace transform of $G(s)/s = 1/s - (s + 3)/(s + 1)^2$.
    Its derivative $\dot{y}(t) = (2 t - 1) e^{-t}$ is negative until $t = 0.5$, so the output first moves away from its final value $1$, down to $y(0.5) = 1 - 2 e^{-1/2} \approx -0.21$.
  overshoot: >-
    The step response of $G(s) = (1 - s)/(s + 1)^2$ has no overshoot, because $y(t) = 1 - (1 + 2 t) e^{-t}$ is less than its final value $1$ for every $t$, even though it first dips below $0$.
  rise_time: >-
    The rise time of $G(s) = (1 - s)/(s + 1)^2$ is about $3.15$ s, because its step response reaches $0.1$ only at $t_{10} \approx 1.48$ s, after the dip, and $0.9$ at $t_{90} \approx 4.63$ s.
  settling_time: >-
    The settling time of $G(s) = (1 - s)/(s + 1)^2$ is about $7.36$ s, when $(1 + 2 t) e^{-t}$ falls to $0.01$.
  non_minimum_phase: >-
    The transfer function $G(s) = (1 - s)/(s + 1)^2$ is non-minimum phase, because its zero $s = 1$ has positive real part.
  minimum_phase: >-
    The transfer function $G(s) = (1 - s)/(s + 1)^2$ is not minimum phase, even though its poles have negative real parts, because its zero $s = 1$ has positive real part.
---
