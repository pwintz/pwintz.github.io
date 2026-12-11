---
published: false
title: 'Model reference adaptive control of $\dot{x} = a x + b u$ with unknown $a$ and $b > 0$'
level: graduate
description: >-
  A first-order plant with unknown parameters $a$ and $b$, of which only the sign of $b$ is known, made to follow the reference model $\dot{x}_m = -a_m x_m + b_m r$ with $a_m > 0$, by the controller and adaptation law below, with the error $e = x - x_m$ and an adaptation gain $\gamma > 0$.
detail: |-
  $$u = k_x x + k_r r, \qquad \dot{k}_x = -\gamma e x, \qquad \dot{k}_r = -\gamma e r.$$
is: [
  model_reference_adaptive_control,
  adaptive_control
]
why:
  model_reference_adaptive_control: |-
    The controller for $\dot{x} = a x + b u$ is model reference adaptive control, because it adjusts the gains $k_x$ and $k_r$ to drive the error $e = x - x_m$ to $0$.
    The gains $k_x^{\ast} = -(a + a_m)/b$ and $k_r^{\ast} = b_m/b$ would match the reference model exactly, and with the gain errors $\tilde{k}_x = k_x - k_x^{\ast}$ and $\tilde{k}_r = k_r - k_r^{\ast}$, the error satisfies

    $$\dot{e} = -a_m e + b (\tilde{k}_x x + \tilde{k}_r r).$$

    The Lyapunov function $V = \tfrac{1}{2} e^2 + \tfrac{b}{2 \gamma} (\tilde{k}_x^2 + \tilde{k}_r^2)$ then satisfies $\dot{V} = -a_m e^2 \leq 0$, so the signals stay bounded, and [Barbalat's lemma](/dictionary/definitions/barbalats-lemma) gives $e(t) \to 0$ for bounded references.
  adaptive_control: >-
    The controller for $\dot{x} = a x + b u$ with unknown $a$ and $b$ is adaptive control, because its gains $k_x$ and $k_r$ change while the system runs, based on the measured error.
---
