---
published: false
title: '$x(t) = 0$, for $\dot{x} = f(x)$ with $f(x) = 1$ for $x \neq 0$ and $f(0) = 0$'
level: graduate
is: [
  classical_solution,
  caratheodory_solution,
  krasovskii_solution,
  hermes_solution
]
is_not: [filippov_solution]
why:
  caratheodory_solution: >-
    The function $x(t) = 0$ is a Carathéodory solution of $\dot{x} = f(x)$, with $f(x) = 1$ for $x \neq 0$ and $f(0) = 0$, because $x(t) = 0$ is a classical solution: $\dot{x}(t) = 0 = f(0)$ for every $t$.
  classical_solution: >-
    The function $x(t) = 0$ is a classical solution of $\dot{x} = f(x)$, with $f(x) = 1$ for $x \neq 0$ and $f(0) = 0$, because $\dot{x}(t) = 0 = f(0)$ for every $t$.
  filippov_solution: >-
    The function $x(t) = 0$ is not a Filippov solution of $\dot{x} = f(x)$, with $f(x) = 1$ for $x \neq 0$ and $f(0) = 0$, because the Filippov regularization ignores the value $f(0) = 0$ on the measure-zero set $\setdef{0}$, so $\dot{x}$ must equal $1$.
---
