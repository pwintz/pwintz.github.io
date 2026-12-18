---
published: false
title: '$\dot{x} = d$, $y = x$ (an integrator)'
level: graduate
is_not: [
  input_to_state_stable,
  bibo_stable,
  finite_l2_gain,
  internally_stable
]
why:
  input_to_state_stable: >-
    The integrator $\dot{x} = d$, $y = x$ is not input-to-state stable, because the bounded constant input $d = 1$ produces the unbounded state $x(t) = x(0) + t$.
  bibo_stable: >-
    The integrator $\dot{x} = d$, $y = x$ is not BIBO stable, because the bounded constant input $d = 1$ produces the unbounded output $y(t) = t$ from $x(0) = 0$.
  finite_l2_gain: >-
    The integrator $\dot{x} = d$, $y = x$ does not have finite $L^2$ gain, because the input $d = 1$ on $[0, 1]$ and $d = 0$ afterward has finite energy, but the output $y(t) = 1$ for $t \geq 1$ has infinite energy.
  internally_stable: >-
    The integrator $\dot{x} = d$, $y = x$ is not internally stable, because the eigenvalue $0$ of its $1 \times 1$ matrix $A = [0]$ does not have a negative real part.
---
