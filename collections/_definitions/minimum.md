---
title: Minimum (of a Set)
term: minimum (of a set)
applies_to: ordered sets
synonyms: [$\min$]
levels:
  elementary:
    text: |-
      Think of a set of numbers, like the temperatures during a week.
      The _minimum_ of the set is the smallest number in it.
    figure:
      widget: mean-points
      params:
        stat: minimum
        data: [5, 8, 2, 6]
      alt: "The numbers 5, 8, 2, 6 as points at the heights of their values, with a line at their minimum, 2. The reader drags the points up and down, and the minimum changes with them."
  high-school:
    text: |-
      Consider a set of numbers $S$.
      The _minimum_ of $S$ is the smallest number in $S$.
    caveat: >-
      If $S$ is infinite, then $S$ might not have a smallest number.
      The set $(0, 1]$ has no smallest number: for every $x$ in $(0, 1]$, the number $x / 2$ is in $(0, 1]$ and is smaller than $x$.
  undergraduate:
      text: |-
        Consider a set $S \subset \reals$.
        The _minimum_ of $S$ is an element $x \in S$ such that $x$ is less than or equal to every element of $S$.
        That is, for all $y \in S$, 

        $$x \leq y$$
        
  graduate:
    text: |-
      Consider an [ordered set](/dictionary/definitions/ordered-set) $S$.
      The _minimum_ of $S$ is an element of $S$ that is less than or equal to every element of $S$.

properties:
  - |-
    A set has at most one minimum.
    If the minimum exists, then it equals the [infimum](/dictionary/definitions/infimum).
---
The minimum of a function is the minimum of its set of values; see [minimum (of a function)](/dictionary/definitions/minimum-of-function).
