---
title: '$0$'
level: elementary
is: [
  natural_numbers_from_zero,
  whole_numbers,
  zero_number
]
is_not: [
  natural_numbers_from_one,
  empty_set,
  zero_vector
]
values:
  factorial: '$0! = 1$'
  gamma_function: 'Undefined'
why:
  zero_vector: >-
    The number $0$ is not a zero vector, because $0$ is a number, not a vector.
  natural_numbers_from_one: >-
    The number $0$ is not a natural number when the natural numbers start at $1$, because the natural numbers are then the counting numbers $1, 2, 3, \dots$.
    The number $0$ is the only number on which the two conventions disagree.
  natural_numbers_from_zero: >-
    The number $0$ is a natural number when the natural numbers start at $0$, because the natural numbers are then $0, 1, 2, \dots$.
  whole_numbers: >-
    The number $0$ is a whole number, because the whole numbers are $0, 1, 2, \dots$.
  empty_set: >-
    The number $0$ is not the empty set, because $0$ is a number, but the empty set is a set; the empty set has $0$ elements.
  factorial: >-
    The factorial of $0$ is $0! = 1$, the base case of the recursive definition $n! = n \cdot (n - 1)!$, which agrees with the convention that a product with no factors is $1$.
  gamma_function: |-
    The gamma function is undefined at $0$, because the integral $\int_0^{\infty} t^{-1} e^{-t} \dt$ diverges near $t = 0$.
    The gamma function has a pole at $0$: $\Gamma(x) = \Gamma(x + 1)/x$ grows without bound as $x \to 0$.
---
