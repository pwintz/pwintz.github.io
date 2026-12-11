---
published: false
title: '$V(x) = x^2/2$, for $\dot{x} = u$, $y = x$'
level: graduate
is: [storage_function]
is_not: [iss_lyapunov_function]
why:
  storage_function: >-
    $V(x) = x^2/2$ is a storage function for $\dot{x} = u$, $y = x$, because $\dot{V} = x u = u y$.
  iss_lyapunov_function: >-
    The function $V(x) = x^2/2$ is not an ISS Lyapunov function for $\dot{x} = u$, because, with $u = 0$, $\dot{V} = 0$, which is larger than $-\alpha_3(\abs{x})$ for every class-$\mathcal{K}_\infty$ function $\alpha_3$ and every $x \neq 0$.
---
