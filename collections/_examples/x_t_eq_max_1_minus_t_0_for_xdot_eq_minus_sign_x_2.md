---
published: false
title: '$x(t) = \max(1 - t, 0)$, for $\dot{x} = -\operatorname{sign}(x)$ with $\operatorname{sign}(0) = 1$'
level: graduate
figure:
  widget: function-plot
  params:
    var: t
    y_var: x
    x: [-0.5, 2.5]
    y: [-0.4, 1.4]
    curves:
      - { f: "(1 - t + abs(1 - t))/2", from: 0, ends: "[ ", label: "x(t)", label_at: 0.5 }
  caption: |-
    The solution $x(t) = \max(1 - t, 0)$, for $t \geq 0$.
  alt: "The solution x(t), which decreases linearly from 1 at t = 0 to 0 at t = 1 and then stays at 0, with a corner at t = 1."
is: [
  filippov_solution,
  krasovskii_solution,
  hermes_solution
]
is_not: [
  classical_solution,
  caratheodory_solution
]
why:
  hermes_solution: >-
    The function $x(t) = \max(1 - t, 0)$ is a Hermes solution of $\dot{x} = -\operatorname{sign}(x)$, because, for $t > 1$, the solution slides along $x = 0$, where $\dot{x} = 0$ is a limit of the velocities $-\operatorname{sign}(x)$ of small perturbations of the solution.
  classical_solution: >-
    The function $x(t) = \max(1 - t, 0)$ is not a classical solution of $\dot{x} = -\operatorname{sign}(x)$ with $\operatorname{sign}(0) = 1$, because $x$ is not differentiable at $t = 1$, and, for $t > 1$, $\dot{x} = 0 \neq -\operatorname{sign}(0) = -1$.
  filippov_solution: >-
    The function $x(t) = \max(1 - t, 0)$ is a Filippov solution of $\dot{x} = -\operatorname{sign}(x)$, because, for $t > 1$, the solution slides along $x = 0$, where the Filippov set $[-1, 1]$ contains $\dot{x} = 0$.
  krasovskii_solution: >-
    The function $x(t) = \max(1 - t, 0)$ is a Krasovskii solution of $\dot{x} = -\operatorname{sign}(x)$, because, for $t > 1$, the solution slides along $x = 0$, where the Krasovskii set $[-1, 1]$ contains $\dot{x} = 0$.
  caratheodory_solution: >-
    The function $x(t) = \max(1 - t, 0)$ is not a Carathéodory solution of $\dot{x} = -\operatorname{sign}(x)$ with $\operatorname{sign}(0) = 1$, because, for $t > 1$, $\dot{x} = 0 \neq -\operatorname{sign}(0) = -1$.
---
