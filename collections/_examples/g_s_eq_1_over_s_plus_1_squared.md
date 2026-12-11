---
published: false
title: 'The transfer function $G(s) = 1/(s + 1)^2$'
level: undergraduate
is_not: [
  positive_real,
  strictly_positive_real
]
why:
  positive_real: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is not positive real, even though its poles have negative real parts, because $\operatorname{Re}\bigl(G(i \omega)\bigr) = (1 - \omega^2)/(1 + \omega^2)^2$ is negative for $\omega > 1$: its relative degree $2$ lets its phase pass $-90^{\circ}$.
  strictly_positive_real: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is not strictly positive real, because it is not even positive real: $\operatorname{Re}\bigl(G(i \omega)\bigr) < 0$ for $\omega > 1$.
---
