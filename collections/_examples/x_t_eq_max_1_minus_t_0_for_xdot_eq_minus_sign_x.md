---
published: false
title: '$x(t) = \max(1 - t, 0)$, for $\dot{x} = -\operatorname{sign}(x)$ with $\operatorname{sign}(0) = 0$'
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
  caratheodory_solution,
  filippov_solution,
  krasovskii_solution,
  hermes_solution
]
is_not: [classical_solution]
why:
  classical_solution: >-
    $x(t) = \max(1 - t, 0)$ is not a classical solution, because it is not differentiable at $t = 1$.
  caratheodory_solution: >-
    $x(t) = \max(1 - t, 0)$ is a Carathéodory solution because the equation holds for every $t \neq 1$, so it is also a Filippov, Krasovskii, and Hermes solution.
---
