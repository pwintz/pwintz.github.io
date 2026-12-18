---
published: false
title: '$-1/2$'
level: undergraduate
values:
  factorial: 'Undefined'
  gamma_function: '$\Gamma(-1/2) = -2 \sqrt{\pi} \approx -3.545$'
why:
  factorial: >-
    The factorial $(-1/2)!$ is undefined, because the factorial is defined only for nonnegative integers.
  gamma_function: |-
    The gamma function at $-1/2$ is $\Gamma(-1/2) = -2 \sqrt{\pi}$.
    The integral $\int_0^{\infty} t^{-3/2} e^{-t} \dt$ diverges, so the value comes from extending $\Gamma$ to negative numbers by $\Gamma(x) = \Gamma(x + 1)/x$:

    $$\Gamma\left( -\frac{1}{2} \right) = \frac{\Gamma(1/2)}{-1/2} = -2 \sqrt{\pi}.$$
---
