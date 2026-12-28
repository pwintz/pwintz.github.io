---
title: Partially Ordered Set
term: partially ordered set
applies_to: sets
synonyms: [poset, ordered set]
levels:
  undergraduate:
    text: |-
      A _partially ordered set_ is a set $X$ with a [relation](/dictionary/definitions/relation) $\leq$ on $X$ such that, for all $x, y, z \in X$,

      1. $x \leq x$ ([reflexive](/dictionary/definitions/reflexive-relation)),
      2. $x \leq y$ and $y \leq x$ imply $x = y$ ([antisymmetric](/dictionary/definitions/antisymmetric-relation)), and
      3. $x \leq y$ and $y \leq z$ imply $x \leq z$ ([transitive](/dictionary/definitions/transitive-relation)).
properties:
  - |-
    In a partially ordered set, two elements need not be comparable: there may be elements $x$ and $y$ such that neither $x \leq y$ nor $y \leq x$.
    See [this example](/dictionary/examples/power-set-collection).
  - |-
    A partially ordered set in which every two elements are comparable ($x \leq y$ or $y \leq x$) is called [_totally ordered_](/dictionary/definitions/totally-ordered-set).
    See [this example](/dictionary/examples/leq-on-reals).
---
"Ordered set" usually means a partially ordered set, but some authors use it for a totally ordered set.

If $x \leq y$ and $x \neq y$, then we write $x < y$.
The relation $<$ is called a [_strict order_](/dictionary/definitions/strict-order).
