---
published: false
title: 'The synergistic pair $V_1(\theta) = 1 - \cos\theta$ and $V_2(\theta) = 1 - \cos\bigl(\theta + \tfrac{1}{2}(1 - \cos\theta)\bigr)$ for $\dot{\theta} = u$ on the circle'
level: graduate
description: >-
  Two functions on the circle, each with its minimum at the angle $\theta = 0$, used with the gradient feedbacks $u = -V_1^{\prime}(\theta)$ and $u = -V_2^{\prime}(\theta)$ to stabilize $\theta = 0$ for $\dot{\theta} = u$.
figure:
  widget: function-plot
  params:
    var: t
    var_tex: '\theta'
    y_var: V
    x: [0, 6.2832]
    y: [-0.2, 2.4]
    curves:
      - { f: "1 - cos(t)", key: 'V_1' }
      - { f: "1 - cos(t + 0.5 (1 - cos(t)))", key: 'V_2' }
    segments:
      - { from: [3.1416, 1.5403], to: [3.1416, 2], color: 0 }
      - { from: [2.3062, 1.6709], to: [2.3062, 2], color: 1 }
    points:
      - { at: [3.1416, 2], color: 0 }
      - { at: [2.3062, 2], color: 1 }
  caption: |-
    The functions $V_1$ and $V_2$ on one turn of the circle, the maximum point of each, and the gap down to the other function there.
  alt: "The graphs of V_1 and V_2 over one turn of the circle. Both are 0 at theta = 0 and reach their maximum 2 at different angles: V_1 at pi, and V_2 at about 2.31. At the maximum point of each function, the other function is lower, by about 0.46 at pi and by about 0.33 at 2.31."
is: [synergistic_lyapunov_functions]
why:
  synergistic_lyapunov_functions: |-
    The pair $V_1(\theta) = 1 - \cos\theta$ and $V_2(\theta) = 1 - \cos\bigl(\theta + \tfrac{1}{2}(1 - \cos\theta)\bigr)$ is synergistic with every gap $\delta < 0.329$.
    Under the feedback $u = -V_1^{\prime}(\theta) = -\sin\theta$, a solution can stay without decreasing $V_1$ only at the maximum point $\theta = \pi$, where

    $$V_1(\pi) - V_2(\pi) = 2 - (1 + \cos 1) \approx 0.460.$$

    The map $\theta \mapsto \theta + \tfrac{1}{2}(1 - \cos\theta)$ is increasing, so $V_2$ also has one minimum point, $\theta = 0$, and one maximum point, $\theta^{\ast} \approx 2.306$ (about $132^{\circ}$), where a solution under $u = -V_2^{\prime}(\theta)$ can stay, and

    $$V_2(\theta^{\ast}) - V_1(\theta^{\ast}) \approx 2 - 1.671 = 0.329.$$

    So at each point where one function gets stuck, the other is smaller by more than $\delta$, and the hybrid feedback that switches to the smaller function when the gap exceeds $\delta$ makes $\theta = 0$ globally asymptotically stable on the circle.
---
