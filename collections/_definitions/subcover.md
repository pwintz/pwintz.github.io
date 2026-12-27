---
title: Subcover
term: subcover
applies_to: open covers
levels:
  undergraduate:
    context: subsets of $\reals^n$
    text: |-
      Consider a set $K \subseteq \reals^n$ and an [open cover](/dictionary/definitions/open-cover) $\mathcal{C}$ of $K$.
      A _subcover_ of $\mathcal{C}$ is a collection of some or all of the sets in $\mathcal{C}$ that is also an open cover of $K$.
  graduate:
    context: topological spaces
    text: |-
      Consider a set $K$ in a [topological space](/dictionary/definitions/topological-space) $X$ and an [open cover](/dictionary/definitions/open-cover) $\mathcal{C}$ of $K$.
      A _subcover_ of $\mathcal{C}$ is a [subset](/dictionary/definitions/subset) $\mathcal{C}^{\prime} \subseteq \mathcal{C}$ such that $\mathcal{C}^{\prime}$ is also an open cover of $K$:

      $$K \subseteq \bigcup_{U \in \mathcal{C}^{\prime}} U.$$
properties:
  - |-
    A set $K$ is [compact](/dictionary/definitions/compact) if and only if every [open cover](/dictionary/definitions/open-cover) of $K$ has a [finite](/dictionary/definitions/finite-set) subcover.
  - |-
    Every [open cover](/dictionary/definitions/open-cover) is a subcover of itself.
---
A subcover is _finite_ if it contains finitely many sets.
"Finite" describes the number of sets in the subcover, not the number of points in the sets.

A subcover is made by removing sets from the cover, without changing the sets that remain.
In contrast, a [refinement](/dictionary/definitions/refinement) of a cover can replace the sets with smaller sets.
