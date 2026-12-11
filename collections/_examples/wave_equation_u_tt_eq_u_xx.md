---
title: 'Wave equation $u_{tt} = u_{xx}$'
level: undergraduate
is: [hyperbolic_pde]
is_not: [
  elliptic_pde,
  parabolic_pde
]
why:
  hyperbolic_pde: >-
    The wave equation $u_{tt} = u_{xx}$ is hyperbolic, because $u_{tt} - u_{xx} = 0$ has $A = 1$, $B = 0$, and $C = -1$, so $B^2 - AC = 1 > 0$.
  elliptic_pde: >-
    The wave equation $u_{tt} = u_{xx}$ is not elliptic, because $B^2 - AC = 1$, but an elliptic equation has $B^2 - AC < 0$.
  parabolic_pde: >-
    The wave equation $u_{tt} = u_{xx}$ is not parabolic, because $B^2 - AC = 1$, but a parabolic equation has $B^2 - AC = 0$.
---
