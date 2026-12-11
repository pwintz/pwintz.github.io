---
published: false
title: 'The rule $n \cdot x = x + n^2$ for integers $n$ and real numbers $x$'
level: undergraduate
description: >-
  Each integer $n$ moves each real number $x$ by $n^2$ units along the number line.
is_not: [
  group_action,
  group
]
why:
  group_action: |-
    The rule $n \cdot x = x + n^2$ is not a group action of $\integers$ with addition on $\reals$.
    The identity condition holds, because $0 \cdot x = x + 0^2 = x$, but the second condition fails for $m = n = 1$ and $x = 0$:

    $$(1 + 1) \cdot 0 = 4, \quad \text{but} \quad 1 \cdot (1 \cdot 0) = 1 \cdot 1 = 2.$$
  group: >-
    The rule $n \cdot x = x + n^2$ is not a group, because the rule is a function that combines an integer with a real number, not a set with an operation.
---
