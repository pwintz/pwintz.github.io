---
published: false
title: 'Addition modulo $5$ on $\setdef{0, 1, 2, 3, 4}$'
level: high-school
description: >-
  Addition modulo $5$ adds two numbers and keeps the remainder after dividing by $5$, so $3 + 4 = 7$ becomes $2$.
figure:
  widget: operation-table
  params:
    fixed: true
    n: 5
    op: add
    set: all
    checks: [closed, associative, commutative]
  caption: |-
    The table of addition modulo $5$.
is: [
  binary_operation,
  associative,
  commutative
]
why:
  binary_operation: >-
    Addition modulo $5$ is a binary operation on $\setdef{0, 1, 2, 3, 4}$, because every remainder after dividing by $5$ is one of $0$, $1$, $2$, $3$, and $4$.
  associative: >-
    Addition modulo $5$ is associative, because addition of integers is associative and taking remainders doesn't change that: for example, $(2 + 3) + 4 = 0 + 4 = 4$ and $2 + (3 + 4) = 2 + 2 = 4$ modulo $5$.
  commutative: >-
    Addition modulo $5$ is commutative, because $a + b = b + a$ for integers: for example, $3 + 4 = 4 + 3 = 2$ modulo $5$.
---
