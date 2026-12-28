---
title: Strict Order
term: strict order
applies_to: relations
synonyms: [strict partial order]
levels:
  undergraduate:
    text: |-
      A _strict order_ on a set $X$ is a [relation](/dictionary/definitions/relation) $<$ on $X$ such that, for all $x, y, z \in X$,

      1. $x < x$ is false ([irreflexive](/dictionary/definitions/irreflexive-relation)), and
      2. $x < y$ and $y < z$ imply $x < z$ ([transitive](/dictionary/definitions/transitive-relation)).
properties:
  - |-
    For all $x, y \in X$, at most one of $x < y$, $x = y$, and $y < x$ is true.
  - |-
    Every strict order is [antisymmetric](/dictionary/definitions/antisymmetric-relation).
  - |-
    If $\leq$ is a [partial order](/dictionary/definitions/ordered-set) on $X$, then the relation "$x \leq y$ and $x \neq y$" is a strict order on $X$.
  - |-
    If $<$ is a strict order on $X$, then the relation "$x < y$ or $x = y$" is a [partial order](/dictionary/definitions/ordered-set) on $X$.
---
Despite its name, a strict order on a nonempty set is not a [partial order](/dictionary/definitions/ordered-set), because a partial order is [reflexive](/dictionary/definitions/reflexive-relation) and a strict order is [irreflexive](/dictionary/definitions/irreflexive-relation).

Each partial order $\leq$ on $X$ corresponds to exactly one strict order $<$ on $X$, so a [partially ordered set](/dictionary/definitions/ordered-set) can be described by either one.

In a strict order, two different elements $x$ and $y$ need not be comparable: $x < y$ and $y < x$ can both be false.
If every two different elements are comparable, then $<$ is called a _strict total order_.
