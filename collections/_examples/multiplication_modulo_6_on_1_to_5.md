---
published: false
title: 'Multiplication modulo $6$ on $\setdef{1, 2, 3, 4, 5}$'
level: high-school
description: >-
  Multiplication modulo $6$ multiplies two numbers and keeps the remainder after dividing by $6$, so $2(5) = 10$ becomes $4$.
figure:
  widget: operation-table
  params:
    fixed: true
    n: 6
    op: multiply
    set: nonzero
    checks: [closed]
  caption: |-
    The table of multiplication modulo $6$.
is_not: [binary_operation]
why:
  binary_operation: >-
    Multiplication modulo $6$ is not a binary operation on $\setdef{1, 2, 3, 4, 5}$, because $2(3) = 6$ leaves the remainder $0$, which is not in the set.
---
