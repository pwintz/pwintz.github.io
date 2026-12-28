---
title: Lattice (Order Theory)
term: lattice (order theory)
applies_to: partially ordered sets
levels:
  undergraduate:
    text: |-
      A _lattice_ is a [partially ordered set](/dictionary/definitions/ordered-set) $L$ such that every two elements $x, y \in L$ have a [supremum](/dictionary/definitions/supremum) and an [infimum](/dictionary/definitions/infimum) in $L$.

      The supremum of $x$ and $y$ is called the _join_ of $x$ and $y$, and the infimum is called the _meet_:

      $$x \vee y = \sup \setdef{x, y} \quad \text{and} \quad x \wedge y = \inf \setdef{x, y}.$$
properties:
  - |-
    Every nonempty finite [subset](/dictionary/definitions/subset) of a lattice has a [supremum](/dictionary/definitions/supremum) and an [infimum](/dictionary/definitions/infimum).
  - |-
    In a lattice, $x \leq y$ if and only if $x \vee y = y$, and if and only if $x \wedge y = x$.
  - |-
    Every [totally ordered set](/dictionary/definitions/totally-ordered-set) is a lattice, where $x \vee y$ is the larger of $x$ and $y$, and $x \wedge y$ is the smaller.
---
### Complete lattices

A lattice $L$ is called _complete_ if every subset of $L$, including infinite [subsets](/dictionary/definitions/subset) and the [empty set](/dictionary/definitions/empty-set), has a [supremum](/dictionary/definitions/supremum) and an [infimum](/dictionary/definitions/infimum) in $L$.
A complete lattice has a smallest element, $\inf L$, and a largest element, $\sup L$.

The [real numbers](/dictionary/definitions/real-number) are a lattice that is not complete, because $\reals$ has no supremum in $\reals$.
The "completeness of $\reals$" is a weaker condition: every _nonempty_ set of real numbers that is _[bounded](/dictionary/definitions/bounded) above_ has a supremum.
The extended real numbers $[-\infty, \infty]$ are a complete lattice.

### Other meanings of "lattice"

In geometry and number theory, a lattice is a regularly spaced grid of points, such as the points of $\reals^2$ with [integer](/dictionary/definitions/integer) coordinates.
