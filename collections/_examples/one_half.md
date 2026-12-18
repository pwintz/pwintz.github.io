---
title: '$1/2$'
level: high-school
is: [
  rational_number,
  algebraic_number,
  real_number,
  fraction
]
is_not: [
  integer,
  irrational_number,
  transcendental_number
]
values:
  factorial: 'Undefined'
  gamma_function: '$\Gamma(1/2) = \sqrt{\pi} \approx 1.772$'
why:
  # integer: >-
  #   $1/2$ is not an integer, and it is not irrational or transcendental.
  rational_number: >-
    $1/2$ is a rational number because it can be written as a ratio of $1$ and $2$.
  algebraic_number: >-
    $1/2$ is algebraic because it is a root of $2x - 1$.
  factorial: |-
    The factorial $(1/2)!$ is undefined, because the factorial is defined only for nonnegative integers.
    Books that write $(1/2)!$ mean $\Gamma(3/2) = \sqrt{\pi}/2$.
  gamma_function: |-
    The gamma function at $1/2$ is $\Gamma(1/2) = \sqrt{\pi}$, because the substitution $t = u^2$ turns its integral into the Gaussian integral:

    $$\Gamma\left( \frac{1}{2} \right) = \int_0^{\infty} t^{-1/2} e^{-t} \dt = 2 \int_0^{\infty} e^{-u^2} \diff{u} = \sqrt{\pi}.$$
---
