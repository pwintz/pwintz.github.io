---
published: false
title: '$\dot{x} = x$, $y = d$'
level: undergraduate
is: [
  bibo_stable,
  finite_l2_gain
]
is_not: [
  input_to_state_stable,
  internally_stable
]
why:
  bibo_stable: >-
    $\dot{x} = x$, $y = d$ is BIBO stable and has finite $L^2$ gain, because the output equals the input and ignores the state.
  input_to_state_stable: >-
    $\dot{x} = x$, $y = d$ is not input-to-state stable, because the state grows from every nonzero initial state.
  internally_stable: >-
    The system $\dot{x} = x$, $y = d$ is not internally stable, because its state grows as $x(t) = x(0) e^{t}$ from every nonzero initial state, even though the output ignores the state.
---
