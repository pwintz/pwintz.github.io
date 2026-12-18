---
published: false
title: '$\dot x_1 = u$, $\dot x_2 = x_1^2$, $y = x_1$'
level: graduate
is: [input_output_linearizable]
is_not: [
  feedback_linearizable,
  dynamic_feedback_linearizable
]
why:
  input_output_linearizable: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$, $y = x_1$ is input–output linearizable, because $\dot{y} = u$ is already linear, with the relative degree $r = 1$ and $v = u$.
    The state $x_2$ is left out of this linear response: it is the state of the zero dynamics $\dot{x}_2 = 0$, which hold when $y = 0$.
  feedback_linearizable: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ is not feedback linearizable near the origin, because its linearization at the origin, $\dot x_1 = u$, $\dot x_2 = 0$, is not controllable.
  dynamic_feedback_linearizable: >-
    The system $\dot x_1 = u$, $\dot x_2 = x_1^2$ is not dynamic feedback linearizable near the origin, because it has one input, and a system with one input that is dynamic feedback linearizable is also feedback linearizable by static feedback.
---
