---
published: false
title: 'The value $4$ of $f(x, y) = x y$ at $(2, 2)$, for maximizing $f$ subject to $x + y = 4$'
level: undergraduate
is: [optimum]
is_not: [extremum]
why:
  optimum: >-
    The value $4$ of $f(x, y) = x y$ at $(2, 2)$ is the optimum of the problem of maximizing $f$ subject to $x + y = 4$, because on the line $x + y = 4$, $f(x, 4 - x) = 4 - (x - 2)^2 \leq 4$.
  extremum: >-
    The value $4$ of $f(x, y) = x y$ at $(2, 2)$ is not an extremum of $f$ on $\reals^2$, because near $(2, 2)$, $f$ takes larger values, such as $f(2 + \varepsilon, 2 + \varepsilon) > 4$, and smaller values, such as $f(2 + \varepsilon, 2 - \varepsilon) = 4 - \varepsilon^2$.
---
The value $4$ is an extremum of $f$ restricted to the line $x + y = 4$, but not of $f$ on its whole domain $\reals^2$.
