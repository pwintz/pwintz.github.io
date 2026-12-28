---
title: 'The relation $\subsetneq$ on the subsets of a nonempty set $X$'
level: undergraduate
description: >-
  Consider the subsets of a nonempty set $X$ with the relation "$A \subsetneq B$."
  That is, $A$ is related to $B$ if $A$ is a proper subset of $B$: $A \subseteq B$ and $A \neq B$.
is: [
  irreflexive_relation,
  antisymmetric_relation,
  transitive_relation,
  strict_order
]
is_not: [
  reflexive_relation,
  symmetric_relation,
  ordered_set
]
why:
  irreflexive_relation: >-
    The relation $\subsetneq$ is irreflexive, because no set is a proper subset of itself.
  antisymmetric_relation: >-
    The relation $\subsetneq$ is antisymmetric, because $A \subsetneq B$ and $B \subsetneq A$ cannot both be true, so no pair breaks the condition.
  transitive_relation: >-
    The relation $\subsetneq$ is transitive.
    Suppose that $A \subsetneq B$ and $B \subsetneq C$.
    Every element of $A$ is in $B$, and every element of $B$ is in $C$, so $A \subseteq C$.
    Some element of $C$ is not in $B$, so that element is not in $A$ either.
    Therefore, $A \subsetneq C$.
  strict_order: >-
    The relation $\subsetneq$ is a strict order, because it is irreflexive and transitive.
  reflexive_relation: >-
    The relation $\subsetneq$ is not reflexive, because $X \subsetneq X$ is false.
  symmetric_relation: >-
    The relation $\subsetneq$ is not symmetric, because $\emptyset \subsetneq X$ is true, but $X \subsetneq \emptyset$ is false.
  ordered_set: >-
    The subsets of $X$ with $\subsetneq$ are not a partially ordered set, because $\subsetneq$ is not reflexive.
---
