---
published: false
title: '$V(x) = x^2$, for $\dot{x} = -x + x^2 d$'
level: graduate
is: [lyapunov_function]
is_not: [iss_lyapunov_function]
why:
  lyapunov_function: >-
    The function $V(x) = x^2$ is a Lyapunov function for $\dot{x} = -x + x^2 d$ with $d = 0$, because then $\dot{V} = -2 x^2 < 0$ for every $x \neq 0$.
  iss_lyapunov_function: >-
    The function $V(x) = x^2$ is not an ISS Lyapunov function for $\dot{x} = -x + x^2 d$, because the system is not ISS: the constant input $d = 1$ makes solutions that start above $1$ blow up.
---
