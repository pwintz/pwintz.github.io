---
title: 'The average $a \ast b = \frac{a + b}{2}$ of two real numbers'
level: high-school
is: [commutative]
is_not: [associative]
why:
  commutative: >-
    The average of two numbers is commutative, because $(a + b)/2 = (b + a)/2$.
  associative: >-
    The average of two numbers is not associative, because $(0 \ast 0) \ast 4 = 0 \ast 4 = 2$, but $0 \ast (0 \ast 4) = 0 \ast 2 = 1$.
lean_file: Examples/AverageOfTwoNumbers
lean:
  example:
    - name: average
      text: |-
        `average a b` is the average $a \ast b = (a + b)/2$ of the real numbers $a$ and $b$.
  commutative:
    - name: average_is_commutative
      text: |-
        `IsCommutativeOperationOnReals` is the elementary definition in the [Lean formalization of commutative](/dictionary/definitions/commutative#lean).
        The theorem says that $a \ast b = b \ast a$ for all real numbers $a$ and $b$.
---
