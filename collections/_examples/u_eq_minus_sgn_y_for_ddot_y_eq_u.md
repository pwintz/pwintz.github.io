---
published: false
title: '$u = -\operatorname{sgn}(y)$ for the double integrator $\ddot{y} = u$'
level: undergraduate
description: >-
  A controller that tries to bring the position $y$ of a mass to $0$ by pushing on the mass with a force of $1$ toward $0$.
is: [on_off_control]
is_not: [sliding_mode_control]
why:
  on_off_control: >-
    $u = -\operatorname{sgn}(y)$ for $\ddot{y} = u$ is on–off control with the reference $r = 0$: the error is $e = -y$, and the input is $u = 1$ when $e > 0$ and $u = -1$ when $e < 0$.
  sliding_mode_control: |-
    $u = -\operatorname{sgn}(y)$ for $\ddot{y} = u$ is not sliding mode control, because the state does not slide along the switching surface $y = 0$ to the origin.
    The energy $\dot{y}^2/2 + \abs{y}$ is constant along solutions, because its derivative is

    $$\dot{y} \ddot{y} + \operatorname{sgn}(y) \dot{y} = 0,$$

    so every solution that does not start at the origin oscillates forever, crossing $y = 0$ with the same nonzero speed each time.
---
