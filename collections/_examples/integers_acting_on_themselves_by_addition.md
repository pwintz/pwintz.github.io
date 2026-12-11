---
published: false
title: 'The integers acting on themselves by $n \cdot m = n + m$'
level: undergraduate
description: >-
  Each integer $n$ moves each integer $m$ by $n$ units along the number line.
is: [group_action]
is_not: [group]
why:
  group_action: |-
    The rule $n \cdot m = n + m$ is a group action of $\integers$ with addition on $\integers$, because $0 \cdot m = m$ and, by the associativity of addition,

    $$(k + n) \cdot m = k + (n + m) = k \cdot (n \cdot m).$$
  group: >-
    The rule $n \cdot m = n + m$ is not a group, because the rule is a function that combines an element of the group $\integers$ with an element of the set $\integers$ on which the group acts, not a set with an operation.
---
Every group $G$ acts on itself by its own operation, $g \cdot x = g \ast x$, which is called the _left regular action_ of $G$.
