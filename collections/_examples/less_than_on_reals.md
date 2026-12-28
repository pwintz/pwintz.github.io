---
title: 'The relation $<$ on $\reals$'
level: undergraduate
is: [
  relation,
  antisymmetric_relation,
  transitive_relation,
  strict_order,
  irreflexive_relation
]
is_not: [
  reflexive_relation,
  ordered_set,
  function,
  operator,
  binary_operation
]
values:
  relation: '$\setdef{(x, y) \in \reals \times \reals \suchthat x \text{ is less than } y}$'
why:
  relation: >-
    The relation $<$ on $\reals$ is the set of pairs $(x, y)$ such that $x$ is less than $y$, so $2 < 3$ is true because $(2, 3)$ is in the set, and $3 < 2$ is false because $(3, 2)$ is not in the set.
  antisymmetric_relation: >-
    The relation $<$ on $\reals$ is antisymmetric, because $x < y$ and $y < x$ cannot both be true, so no pair breaks the condition.
  transitive_relation: >-
    The relation $<$ on $\reals$ is transitive, because if $x < y$ and $y < z$, then $x < z$.
  strict_order: >-
    The relation $<$ on $\reals$ is a strict order, because it is transitive and no number is less than itself.
  reflexive_relation: >-
    The relation $<$ on $\reals$ is not reflexive, because no number is less than itself.
  ordered_set: >-
    $\reals$ with $<$ is not a partially ordered set, because $<$ is not reflexive.
  function: >-
    The relation $<$ on $\reals$ is not a function, because it relates $0$ to every positive number, not to exactly one number.
  operator: >-
    The relation $<$ on $\reals$ is not an operator, because the relation $<$ is not a function.
  binary_operation: >-
    The relation $<$ on $\reals$ is not a binary operation, because $<$ assigns no output number to a pair $(x, y)$: $x < y$ is a statement that is true or false.
  irreflexive_relation: >-
    The relation $<$ on $\reals$ is irreflexive, because no number is less than itself.
---
