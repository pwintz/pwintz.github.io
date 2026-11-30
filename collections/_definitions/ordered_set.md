---
published: false
title: Partially Ordered Set
term: partially ordered set
applies_to: sets
synonyms: [poset, ordered set]
levels:
  undergraduate:
    text: |-
      A _partially ordered set_ is a set $X$ with a [relation](/dictionary/definitions/relation) $\leq$ on $X$ such that, for all $x, y, z \in X$,

      1. $x \leq x$ ([reflexive](/dictionary/definitions/reflexive-relation)),
      2. $x \leq y$ and $y \leq x$ imply $x = y$ (antisymmetric), and
      3. $x \leq y$ and $y \leq z$ imply $x \leq z$ ([transitive](/dictionary/definitions/transitive-relation)).
properties:
  - |-
    In a partially ordered set, two elements need not be comparable: the subsets of a set, ordered by "is a subset of," include pairs such as $\setdef{1}$ and $\setdef{2}$, neither of which contains the other.
  - |-
    A partially ordered set in which every two elements are comparable ($x \leq y$ or $y \leq x$) is called _totally ordered_, such as the real numbers with their usual order.
---
"Ordered set" usually means a partially ordered set, but some authors use it for a totally ordered set.
