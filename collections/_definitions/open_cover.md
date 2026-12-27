---
# TODO (Claude): Create a figure that shows an open cover of a set. Allow for changing the cover by dragging. Show a conclusion box below the figure that determines whether the chosen collection is an open cover.
# - For the graduate version, allow selecting K = [0, 1), [0, 1], or [0, \infty), and generate a finite or infinite cover accordingly.
title: Open Cover
term: open cover
applies_to: subsets of a space
levels:
  undergraduate:
    context: subsets of $\reals^n$
    text: |-
      Consider a set $K \subseteq \reals^n$.
      An _open cover_ of $K$ is a collection $\mathcal{C}$ of [open sets](/dictionary/definitions/open-set) in $\reals^n$ such that every point of $K$ is in at least one of the sets in $\mathcal{C}$.
  graduate:
    context: topological spaces
    text: |-
      Consider a set $K$ in a [topological space](/dictionary/definitions/topological-space) $X$.
      An _open cover_ of $K$ is a collection $\mathcal{C}$ of [open sets](/dictionary/definitions/open-set) in $X$ such that

      $$K \subseteq \bigcup_{U \in \mathcal{C}} U.$$
properties:
  - |-
    A set $K$ is [compact](/dictionary/definitions/compact) if and only if every open cover of $K$ has a [finite](/dictionary/definitions/finite-set) [subcover](/dictionary/definitions/subcover).
  - |-
    An open cover of $K$ is also an open cover of every [subset](/dictionary/definitions/subset) of $K$.
---
The sets in an open cover can overlap, and they can contain points that are not in $K$.

A _cover_ of $K$ is a collection of sets whose [union](/dictionary/definitions/set-union) contains $K$, where the sets do not need to be open.
