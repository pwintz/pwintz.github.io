---
title: 'The relation $=$ on a nonempty set $X$'
level: undergraduate
description: >-
  Consider a nonempty set $X$, such as $\reals$, with the relation "$x = y$."
  Each element of $X$ is related to itself and to no other element, so, as a set of pairs, the relation is $\setdef{(x, x) \suchthat x \in X}$.
is: [
  reflexive_relation,
  symmetric_relation,
  antisymmetric_relation,
  transitive_relation,
  equivalence_relation,
  ordered_set
]
is_not: [
  strict_order,
  irreflexive_relation
]
why:
  reflexive_relation: >-
    Equality is reflexive, because $x = x$ for every $x$ in $X$.
  symmetric_relation: >-
    Equality is symmetric, because if $x = y$, then $y = x$.
  antisymmetric_relation: >-
    Equality is antisymmetric, because if $x = y$ and $y = x$, then $x = y$.
  transitive_relation: >-
    Equality is transitive, because if $x = y$ and $y = z$, then $x$, $y$, and $z$ are the same element, so $x = z$.
  equivalence_relation: >-
    Equality is an equivalence relation, because it is reflexive, symmetric, and transitive.
    The equivalence class of each element $x$ is $\setdef{x}$.
  ordered_set: >-
    $X$ with the relation $=$ is a partially ordered set, because equality is reflexive, antisymmetric, and transitive.
    No two different elements are comparable.
  strict_order: >-
    Equality is not a strict order on $X$, because $x = x$ is true for every $x$ in $X$.
  irreflexive_relation: >-
    Equality is not irreflexive on $X$, because $x = x$ is true for every $x$ in $X$.
---
