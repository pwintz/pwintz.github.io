---
title: 'The relation $\subseteq$ on the subsets of a nonempty set $X$'
level: undergraduate
description: >-
  Consider the subsets of a nonempty set $X$ with the relation "$A \subseteq B$."
  That is, $A$ is related to $B$ if every element of $A$ is an element of $B$.
is: [
  reflexive_relation,
  antisymmetric_relation,
  transitive_relation,
  ordered_set
]
is_not: [
  symmetric_relation,
  equivalence_relation,
  strict_order,
  irreflexive_relation
]
why:
  reflexive_relation: >-
    The relation $\subseteq$ is reflexive, because every element of $A$ is an element of $A$, so $A \subseteq A$.
  antisymmetric_relation: >-
    The relation $\subseteq$ is antisymmetric, because if $A \subseteq B$ and $B \subseteq A$, then $A$ and $B$ have the same elements, so $A = B$.
  transitive_relation: >-
    The relation $\subseteq$ is transitive.
    Suppose that $A \subseteq B$ and $B \subseteq C$.
    Every element of $A$ is in $B$, and every element of $B$ is in $C$, so every element of $A$ is in $C$.
    Therefore, $A \subseteq C$.
  symmetric_relation: >-
    The relation $\subseteq$ is not symmetric, because $\emptyset \subseteq X$ is true, but $X \subseteq \emptyset$ is false.
  equivalence_relation: >-
    The relation $\subseteq$ is not an equivalence relation, because it is not symmetric.
  strict_order: >-
    The relation $\subseteq$ is not a strict order, because $A \subseteq A$ is true for every subset $A$ of $X$.
  irreflexive_relation: >-
    The relation $\subseteq$ is not irreflexive, because $A \subseteq A$ is true for every subset $A$ of $X$.
  ordered_set: >-
    The subsets of $X$ with $\subseteq$ are a partially ordered set, because $\subseteq$ is reflexive, antisymmetric, and transitive.
---
