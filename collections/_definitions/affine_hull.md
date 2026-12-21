---
published: false
title: Affine Hull
term: affine hull
applies_to: subsets of vector spaces
synonyms: [affine span, '$\operatorname{aff} S$']
levels:
  high-school:
    text: |-
      Consider a set $S$ of points in space.
      The _affine hull_ of $S$ is the smallest point, [line](/dictionary/definitions/line), plane, or whole space that contains $S$.
      For example, the affine hull of two different points is the line through them.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2, 2]
        y: [-1.6, 2]
        grid: false
        # The points stay below the key.
        drag_within: [[-1.9, -1.55], [1.9, -1.55], [1.9, 1.5], [0.6, 1.5], [0.6, 1.95], [-1.9, 1.95]]
        shapes:
          - { hull: [a, b], kind: affine, color: 2, key: '\text{affine hull of } S', key_order: 1 }
          - { point: [-0.8, -0.4], name: a, drag: true, away_from: b, key: 'S' }
          - { point: [0.8, 0.8], name: b, drag: true, away_from: a }
      alt: "A set S of two different points in the plane and its affine hull, the whole line through the two points. The reader can drag the points, and the line follows them."
  undergraduate:
    text: |-
      Consider a [subset](/dictionary/definitions/subset) $S$ of a real [vector space](/dictionary/definitions/vector-space).
      The _affine hull_ of $S$ is the set of all _affine combinations_ of points of $S$:

      $$\operatorname{aff} S = \setdef{\theta_1 \vect{x}_1 + \dots + \theta_k \vect{x}_k \suchthat k \geq 1, \ \vect{x}_i \in S, \ \theta_1 + \dots + \theta_k = 1}.$$
properties:
  - |-
    The affine hull of $S$ is the smallest [affine set](/dictionary/definitions/affine-set) that contains $S$.
  - |-
    For every $\vect{x}_0 \in S$, the affine hull of $S$ is $\vect{x}_0 + \Span{S - \vect{x}_0}$.
  - |-
    The [convex hull](/dictionary/definitions/convex-hull) of $S$ is a [subset](/dictionary/definitions/subset) of the affine hull of $S$.
  - |-
    The affine hull of $S$ is a [subset](/dictionary/definitions/subset) of the [span](/dictionary/definitions/span) of $S$, and the two are equal if and only if the affine hull contains $\vect{0}$.
---
The _dimension_ of a [convex set](/dictionary/definitions/convex-set) is defined as the dimension of its affine hull.
The [relative interior](/dictionary/definitions/relative-interior) of a set is its interior relative to its affine hull.
