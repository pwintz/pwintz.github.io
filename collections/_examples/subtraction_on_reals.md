---
title: 'Subtraction $a - b$ on $\reals$'
level: elementary
is_not: [
  associative,
  commutative
]
why:
  associative: >-
    Subtraction on $\reals$ is not associative, because $(5 - 3) - 1 = 1$, but $5 - (3 - 1) = 3$.
  commutative: >-
    Subtraction on $\reals$ is not commutative, because $5 - 3 = 2$, but $3 - 5 = -2$.
lean_file: Examples/SubtractionOnReals
lean:
  commutative:
    - name: subtraction_is_not_commutative
      text: |-
        Subtraction on $\reals$ is the function `fun a b : ℝ ↦ a - b`.
        The theorem says that subtraction is not commutative.
        Its proof uses the numbers in the verdict above: $5 - 3 = 2$, but $3 - 5 = -2$.
---
