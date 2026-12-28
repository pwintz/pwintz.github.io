---
published: false
title: Chain (Order Theory)
term: chain (order theory)
applies_to: subsets of partially ordered sets
levels:
  undergraduate:
    text: |-
      Consider a [partially ordered set](/dictionary/definitions/ordered-set) $X$.
      A _chain_ in $X$ is a [subset](/dictionary/definitions/subset) $C$ of $X$ in which every two elements are comparable.
      That is, for all $x, y \in C$,

      $$x \leq y \quad \text{or} \quad y \leq x.$$
properties:
  - |-
    A [subset](/dictionary/definitions/subset) $C$ of $X$ is a chain if and only if $C$ is [totally ordered](/dictionary/definitions/totally-ordered-set) by the relation $\leq$ of $X$.
  - |-
    Every [subset](/dictionary/definitions/subset) of a chain is a chain.
  - |-
    The [empty set](/dictionary/definitions/empty-set) is a chain.
  - |-
    Every nonempty finite chain has a [minimum](/dictionary/definitions/minimum) and a [maximum](/dictionary/definitions/maximum).
---
Some authors use "chain" for every [totally ordered set](/dictionary/definitions/totally-ordered-set), not only for a [subset](/dictionary/definitions/subset) of a [partially ordered set](/dictionary/definitions/ordered-set).

A chain can be infinite, and some chains, such as $\reals$, have elements that cannot be listed as a sequence $x_1 \leq x_2 \leq x_3 \leq \cdots$.

### Zorn's Lemma

Chains appear in _Zorn's lemma_: if every chain in a partially ordered set $X$ has an upper bound in $X$, then $X$ has a maximal element.
Zorn's lemma is equivalent to the axiom of choice.
