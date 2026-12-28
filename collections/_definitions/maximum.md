---
title: Maximum
term: maximum
applies_to: ordered sets and functions
synonyms: [greatest element, largest element, $\max$]
levels:
  elementary:
    text: |-
      Think of a set of numbers, like the scores on a test.
      The _maximum_ of the set is the largest number in it.
    figure:
      widget: mean-points
      params:
        stat: maximum
        data: [4, 9, 2, 6]
      alt: "The numbers 4, 9, 2, 6 as points at the heights of their values, with a line at their maximum, 9. The reader drags the points up and down, and the maximum changes with them."
  high-school:
    text: |-
      Consider a set of numbers $S$.
      The _maximum_ of $S$ is the largest number in $S$.
    caveat: >-
      If $S$ is infinite, then $S$ might not have a largest number.
      The set $[0, 1)$ has no largest number: for every $x$ in $[0, 1)$, the number $(x + 1) / 2$ is in $[0, 1)$ and is larger than $x$.
  undergraduate:
    text: |-
      Consider a set $S \subset \reals$.
      The _maximum_ of $S$ is an element $x \in S$ such that $x$ is greater than or equal to every element of $S$.
      That is, for all $y \in S$,

      $$x \geq y.$$
  graduate:
    text: |-
      Consider an [ordered set](/dictionary/definitions/ordered-set) $S$.
      The _maximum_ of $S$ is an element of $S$ that is greater than or equal to every element of $S$.
properties:
  - |-
    A set has at most one maximum.
    If the maximum exists, then it equals the [supremum](/dictionary/definitions/supremum).
---
The maximum of a function is the maximum of its set of values, if that maximum exists.

A maximum is different from a _maximal element_.
See [Maximum vs. Maximal Element](/dictionary/distinctions/maximum-vs-maximal-element).
