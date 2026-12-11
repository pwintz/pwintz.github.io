---
published: false
title: '$u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ for $\ddot{y} = u + d$ such that $\abs{d(t)} \leq 1$'
level: undergraduate
description: >-
  A controller that brings the position $y$ of a mass to $0$ despite an unknown force $d(t)$ whose magnitude is at most $1$.
is: [sliding_mode_control]
is_not: [on_off_control, linear_controller]
why:
  on_off_control: >-
    $u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ is not on–off control, because its input takes a continuum of values, through the term $-\dot{y}$, and the switching depends on $\dot{y} + y$, which combines the position and the velocity, instead of on the sign of the error $-y$ alone.
  linear_controller: >-
    $u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ is not a linear controller, because the sign function is not linear: doubling $\dot{y} + y$ does not double $\operatorname{sgn}(\dot{y} + y)$.
  sliding_mode_control: |-
    $u = -\dot{y} - 2 \operatorname{sgn}(\dot{y} + y)$ is sliding mode control with the sliding variable $\sigma = \dot{y} + y$.
    Along solutions,

    $$\dot{\sigma} = \ddot{y} + \dot{y} = -2 \operatorname{sgn}(\sigma) + d,$$

    so $\sigma \dot{\sigma} \leq -\abs{\sigma}$ when $\sigma \neq 0$, because $\abs{d} \leq 1$, and $\sigma$ reaches $0$ by the time $\abs{\sigma(0)}$ and stays at $0$.
    In the sliding surface $\sigma = 0$, $\dot{y} = -y$, so $y(t)$ decays to $0$ like $e^{-t}$, whatever the disturbance $d$.
---
