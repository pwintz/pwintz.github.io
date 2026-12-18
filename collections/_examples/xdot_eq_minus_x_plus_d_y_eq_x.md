---
published: false
title: '$\dot{x} = -x + d$, $y = x$'
level: graduate
is: [
  input_to_state_stable,
  bibo_stable,
  finite_l2_gain,
  internally_stable
]
why:
  input_to_state_stable: >-
    $\dot{x} = -x + d$, $y = x$ is input-to-state stable, BIBO stable, and has finite $L^2$ gain, because it is a stable linear system.
  internally_stable: >-
    The system $\dot{x} = -x + d$, $y = x$ is internally stable, because the eigenvalue $-1$ of its $1 \times 1$ matrix $A = [-1]$ is negative.
---
