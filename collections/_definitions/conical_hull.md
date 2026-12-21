---
published: false
title: Conical Hull
term: conical hull
applies_to: subsets of vector spaces
synonyms: [conic hull, positive hull, '$\operatorname{cone} S$']
levels:
  high-school:
    text: |-
      Consider a set $S$ of points in the plane.
      The _conical hull_ of $S$ is the smallest [convex](/dictionary/definitions/convex-set) [cone](/dictionary/definitions/cone) that contains $S$.
      For two points that are not on one [line](/dictionary/definitions/line) through the origin, the conical hull is the region between the two [rays](/dictionary/definitions/ray) from the origin through the points.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2, 2]
        y: [-2, 2]
        grid: false
        # The points stay below the key.
        drag_within: [[-1.9, -1.9], [1.9, -1.9], [1.9, 1.35], [0.55, 1.35], [0.55, 1.9], [-1.9, 1.9]]
        shapes:
          - { hull: [a, b], kind: conic, color: 2, key: '\text{conical hull of } S', key_order: 1 }
          - { point: [0, 0], name: o, color: 6, label: 'origin', words: true, label_side: "sw" }
          - { point: [1.5, 0.4], name: a, drag: true, away_from: o, key: 'S' }
          - { point: [0.4, 1.1], name: b, drag: true, away_from: o }
      alt: "A set S of two points in the plane and its conical hull. When the two points are not on one line through the origin, the conical hull is the region between the two rays from the origin through the points. When the points are on one ray from the origin, the conical hull is that ray, and when they are on opposite sides of the origin on one line, it is the whole line. The reader can drag the points."
  undergraduate:
    text: |-
      Consider a [subset](/dictionary/definitions/subset) $S$ of a real [vector space](/dictionary/definitions/vector-space).
      The _conical hull_ of $S$ is the set of all _conic combinations_ of points of $S$, which are the combinations with nonnegative coefficients:

      $$\operatorname{cone} S = \setdef{\theta_1 \vect{x}_1 + \dots + \theta_k \vect{x}_k \suchthat k \geq 1, \ \vect{x}_i \in S, \ \theta_i \geq 0}.$$
properties:
  - |-
    The conical hull of $S$ is the smallest convex [cone](/dictionary/definitions/cone) that contains $S$.
  - |-
    The conical hull of a nonempty set contains $\vect{0}$.
  - |-
    A set $S$ is a convex [cone](/dictionary/definitions/cone) if and only if $\operatorname{cone} S = S$.
  - |-
    The [convex hull](/dictionary/definitions/convex-hull) of $S$ is a [subset](/dictionary/definitions/subset) of the conical hull of $S$, and the conical hull of $S$ is a subset of the [span](/dictionary/definitions/span) of $S$.
  - |-
    The conical hull of $S$ is the set of the multiples $t \vect{x}$ such that $t \geq 0$ and $\vect{x}$ is in the [convex hull](/dictionary/definitions/convex-hull) of $S$.
---
### Closed and not closed conical hulls

The conical hull of a [finite set](/dictionary/definitions/finite-set) is [closed](/dictionary/definitions/closed-set), but the conical hull of a closed set need not be closed.
See [this example](/dictionary/examples/the-closed-disk-of-radius-1-around-1-0), whose conical hull contains the points $(x, y)$ such that $x > 0$, but no point of the $y$-axis other than the origin.

### Carathéodory's theorem for cones

Every point of the conical hull of a set $S \subseteq \reals^n$ is a conic combination of at most $n$ [linearly independent](/dictionary/definitions/linearly-independent) points of $S$.

### Comparing the hulls

The conical hull lies between the [convex hull](/dictionary/definitions/convex-hull), which also requires the coefficients to add up to $1$, and the [span](/dictionary/definitions/span), which allows coefficients of every sign.
The conical hull of a set need not contain its [affine hull](/dictionary/definitions/affine-hull), and the affine hull need not contain the conical hull.
See [this example](/dictionary/examples/the-points-1-0-and-0-1-in-reals-2), whose conical hull is the quadrant of the points $(x, y)$ such that $x \geq 0$ and $y \geq 0$, and whose affine hull is the [line](/dictionary/definitions/line) $x + y = 1$.
See [Convex Hull vs. Conical Hull vs. Affine Hull vs. Span](/dictionary/distinctions/convex-hull-vs-conical-hull-vs-affine-hull-vs-span).
