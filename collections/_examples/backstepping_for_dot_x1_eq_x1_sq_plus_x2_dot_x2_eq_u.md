---
published: false
title: 'Backstepping for $\dot{x}_1 = x_1^2 + x_2$, $\dot{x}_2 = u$'
level: graduate
values:
  backstepping: '$u = -(2 x_1 + 1)(x_1^2 + x_2) - x_1 - k (x_2 + x_1^2 + x_1)$'
is: [backstepping]
why:
  backstepping: |-
    Backstepping for $\dot{x}_1 = x_1^2 + x_2$, $\dot{x}_2 = u$ gives the feedback $u = -(2 x_1 + 1)(x_1^2 + x_2) - x_1 - k (x_2 + x_1^2 + x_1)$, for every gain $k > 0$.
    First, $x_2$ is treated as a virtual control: $x_2 = \varphi(x_1) = -x_1^2 - x_1$ would give $\dot{x}_1 = -x_1$, with the Lyapunov function $V(x_1) = x_1^2/2$ and $\dot{V} = -x_1^2$.
    Then the error $z = x_2 - \varphi(x_1) = x_2 + x_1^2 + x_1$ is driven to $0$, using the Lyapunov function

    $$V_a(x_1, z) = \tfrac{1}{2} x_1^2 + \tfrac{1}{2} z^2.$$

    Along the solutions, $\dot{x}_1 = z - x_1$ and $\dot{z} = u + (2 x_1 + 1)(x_1^2 + x_2)$, so the feedback above gives $\dot{z} = -x_1 - k z$ and

    $$\dot{V}_a = x_1 (z - x_1) + z (-x_1 - k z) = -x_1^2 - k z^2.$$

    So the origin is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable), since $V_a$ is radially unbounded in $(x_1, z)$, and $(x_1, x_2) \mapsto (x_1, z)$ is invertible.
---
