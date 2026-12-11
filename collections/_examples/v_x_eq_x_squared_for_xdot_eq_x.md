---
published: false
title: '$V(x) = x^2$, for $\dot{x} = x$'
level: high-school
is_not: [
  lyapunov_function,
  control_lyapunov_function,
  iss_lyapunov_function
]
why:
  lyapunov_function: >-
    The function $V(x) = x^2$ is not a Lyapunov function for $\dot{x} = x$, because $\dot{V} = 2 x^2 > 0$ for every $x \neq 0$.
  control_lyapunov_function: >-
    The function $V(x) = x^2$ is not a control Lyapunov function for $\dot{x} = x$, because $\dot{x} = x$ has no input that could make $\dot{V}$ negative.
  iss_lyapunov_function: >-
    The function $V(x) = x^2$ is not an ISS Lyapunov function for $\dot{x} = x$, because $\dot{V} = 2 x^2 > 0$ for every $x \neq 0$ even with no input.
---
