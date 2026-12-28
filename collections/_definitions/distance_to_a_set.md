---
published: false
title: Distance to a Set
term: distance to a set
applies_to: pairs of a point and a set
synonyms: [distance from a point to a set, point-to-set distance]
levels:
  high-school:
    text: |-
      Consider a point $P$ and a set $S$ of points in the plane.
      The _distance_ from $P$ to $S$ is the smallest of the [distances](/dictionary/definitions/distance) between $P$ and the points of $S$.
    caveat: |-
      Some sets have no point closest to $P$, such as a disk without its edge when $P$ is outside the disk.
      The undergraduate definition covers these sets.
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [metric space](/dictionary/definitions/metric-space) $X$ with [metric](/dictionary/definitions/metric) $d$, a point $x \in X$, and a nonempty [subset](/dictionary/definitions/subset) $S$ of $X$.
      The _distance_ from $x$ to $S$ is the [infimum](/dictionary/definitions/infimum) of the distances between $x$ and the points of $S$:

      $$d(x, S) = \inf_{s \in S} d(x, s).$$
properties:
  - |-
    The distance from $x$ to $S$ is $0$ if and only if $x$ is in the [closure](/dictionary/definitions/closure) of $S$.
  - |-
    If $S$ is a nonempty [closed](/dictionary/definitions/closed-set) [subset](/dictionary/definitions/subset) of $\reals^n$ with the [Euclidean distance](/dictionary/definitions/euclidean-distance), then there exists a point $s \in S$ such that $d(x, s) = d(x, S)$.
  - |-
    For all points $x$ and $y$ in $X$,

    $$\abs{d(x, S) - d(y, S)} \leq d(x, y).$$
---
Some authors define the distance from $x$ to the [empty set](/dictionary/definitions/empty-set) to be $\infty$.

The distance from a point to a set is different from the [Hausdorff distance](/dictionary/definitions/hausdorff-distance), which is a distance between two sets.
