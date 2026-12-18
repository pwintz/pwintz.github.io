---
published: false
title: Hausdorff Distance
term: Hausdorff distance
applies_to: pairs of subsets of a metric space
synonyms: [Hausdorff metric, Pompeiu–Hausdorff distance, '$d_H(A, B)$']
levels:
  high-school:
    text: |-
      Consider two shapes $A$ and $B$ in the plane.
      The _Hausdorff distance_ between $A$ and $B$ is the smallest number $r$ such that every point of $A$ is within distance $r$ of some point of $B$, and every point of $B$ is within distance $r$ of some point of $A$.
    figure:
      widget: plane
      aspect: 2 / 1
      params:
        x: [-2.6, 2.6]
        y: [-0.7, 1.6]
        shapes:
          - { segment: [[-2, 0], [2, 0]], label: 'A', label_at: [-1.5, 0], label_side: "n" }
          - { segment: [[-2, 1], [1, 1]], color: 1, label: 'B', label_at: [-1.5, 1], label_side: "n" }
          - { segment: [[2, 0], [1, 1]], color: 6, dash: true, label: 'r = \sqrt{2}', label_at: [1.5, 0.5], label_side: "ne" }
      alt: "Two segments in the plane, A from (−2, 0) to (2, 0) and B from (−2, 1) to (1, 1). Every point of B is within distance 1 of A, and every point of A is within distance √2 of B, with the end (2, 0) of A exactly √2 from the nearest point (1, 1) of B, so the Hausdorff distance between A and B is √2."
  undergraduate:
    context: metric spaces
    text: |-
      Consider a [metric space](/dictionary/definitions/metric-space) $(X, d)$ and two nonempty [subsets](/dictionary/definitions/subset) $A$ and $B$ of $X$.
      For a point $x$, write $d(x, B) = \inf_{b \in B} d(x, b)$ for the distance from $x$ to $B$.
      The _Hausdorff distance_ between $A$ and $B$ is

      $$d_H(A, B) = \max \left\{ \sup_{a \in A} d(a, B), \ \sup_{b \in B} d(b, A) \right\}.$$
properties:
  - |-
    In $\reals^n$, the Hausdorff distance between $A$ and $B$ is the smallest $r \geq 0$ such that $A \subseteq B + r \mathbb{B}$ and $B \subseteq A + r \mathbb{B}$, where $\mathbb{B}$ is the closed unit [ball](/dictionary/definitions/ball) and $+$ is the [Minkowski sum](/dictionary/definitions/minkowski-sum).
  - |-
    The Hausdorff distance is a [metric](/dictionary/definitions/metric) on the nonempty [compact](/dictionary/definitions/compact) [subsets](/dictionary/definitions/subset) of $X$.
  - |-
    The Hausdorff distance between two sets is $0$ if and only if their [closures](/dictionary/definitions/closure) are equal.
  - |-
    The Hausdorff distance between two unbounded sets can be infinite.
---
### Two one-sided distances

The number $\sup_{a \in A} d(a, B)$ is called the _excess_ of $A$ over $B$.
It is $0$ when $A$ is a [subset](/dictionary/definitions/subset) of the closure of $B$, even when $B$ is much larger than $A$, which is why the Hausdorff distance takes the larger of the two excesses.

### The distance between sets is a different quantity

The _distance between_ $A$ and $B$, $\inf_{a \in A, b \in B} d(a, b)$, measures how close the nearest points are, and it is $0$ whenever the sets overlap.
The Hausdorff distance measures how far the farthest point of either set is from the other set, and it is $0$ only when the sets have the same closure.

### Uses

The Hausdorff distance measures how well one set approximates another, for example in the [continuity of set-valued maps](/dictionary/definitions/continuous-setvalued-upper-lower), in the convergence of [reachable sets](/dictionary/definitions/reachable-set), and in comparing shapes in image processing.
