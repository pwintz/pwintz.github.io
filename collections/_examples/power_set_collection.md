---
title: 'All subsets of a set $X$ (its power set)'
level: undergraduate
is: [
  ordered_set,
  lattice_order_theory,
  topology,
  sigma_algebra
]
why:
  ordered_set: >-
    The power set of $X$ is partially ordered by $\subseteq$, because $A \subseteq A$; if $A \subseteq B$ and $B \subseteq A$, then $A = B$; and if $A \subseteq B$ and $B \subseteq C$, then $A \subseteq C$.
    If $X$ has at least two elements, then some subsets are not comparable: for $X = \setdef{1, 2}$, neither of $\setdef{1}$ and $\setdef{2}$ is a subset of the other.
  lattice_order_theory: >-
    The power set of $X$, ordered by $\subseteq$, is a lattice, because every two subsets $A$ and $B$ of $X$ have the supremum $A \cup B$ and the infimum $A \cap B$.
  topology: >-
    The power set of $X$ is a topology on $X$: the discrete topology, in which every set is open.
  sigma_algebra: >-
    The power set of $X$ is a σ-algebra on $X$, because it contains every subset of $X$, so it is closed under every set operation.
---
