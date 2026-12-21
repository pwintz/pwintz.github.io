---
title: Convex Hull
term: convex hull
applies_to: subsets of vector spaces
synonyms: [convex envelope, '$\operatorname{conv} S$']
levels:
  high-school:
    text: |-
      Consider a set $S$ of points in the plane.
      The _convex hull_ of $S$ is the [smallest](/dictionary/definitions/smallest-set) [convex](/dictionary/definitions/convex-set) set that contains $S$.
      For finitely many points, the convex hull is the region enclosed by a rubber band stretched around the points.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2, 2]
        y: [-1.5, 2.1]
        grid: false
        # The points stay below the key.
        drag_within: [[-1.9, -1.45], [1.9, -1.45], [1.9, 1.55], [0.55, 1.55], [0.55, 2.05], [-1.9, 2.05]]
        shapes:
          - { hull: [a, b, c, d, e, f, g, h], color: 2, key: '\text{convex hull of } S', key_order: 1 }
          - { point: [-1.5, -0.5], name: a, drag: true, key: 'S' }
          - { point: [0, -1], name: b, drag: true }
          - { point: [1.5, 0], name: c, drag: true }
          - { point: [1, 1.2], name: d, drag: true }
          - { point: [-0.5, 1], name: e, drag: true }
          - { point: [0, 0.2], name: f, drag: true }
          - { point: [0.6, -0.3], name: g, drag: true }
          - { point: [-0.6, 0.1], name: h, drag: true }
      alt: "A set S of eight points in the plane and its convex hull. At first, the convex hull is the five-sided region whose corners are five of the points, with the other three points inside it. The reader can drag the points, and the convex hull changes with them."
  undergraduate:
    text: |-
      Consider a [subset](/dictionary/definitions/subset) $S$ of a real [vector space](/dictionary/definitions/vector-space).
      The _convex hull_ of $S$ is the set of all [convex combinations](/dictionary/definitions/convex-combination) of points of $S$:

      $$\operatorname{conv} S = \setdef{\theta_1 \vect{x}_1 + \dots + \theta_k \vect{x}_k \suchthat k \geq 1, \ \vect{x}_i \in S, \ \theta_i \geq 0, \ \theta_1 + \dots + \theta_k = 1}.$$
properties:
  - |-
    The convex hull of $S$ is the [smallest](/dictionary/definitions/smallest-set) [convex set](/dictionary/definitions/convex-set) that contains $S$, which is the [intersection](/dictionary/definitions/set-intersection) of all convex sets that contain $S$.
  - |-
    A set $S$ is convex if and only if $\operatorname{conv} S = S$.
  - |-
    Carathéodory's theorem: every point of the convex hull of a set $S \subseteq \reals^n$ is a [convex combination](/dictionary/definitions/convex-combination) of at most $n + 1$ points of $S$.
  - |-
    The convex hull of a [compact](/dictionary/definitions/compact) set in $\reals^n$ is compact.
  - |-
    The convex hull of a [finite set](/dictionary/definitions/finite-set) is a [convex polytope](/dictionary/definitions/convex-polytope).
---
The convex hull of a [closed set](/dictionary/definitions/closed-set) need not be closed.
See [this example](/dictionary/examples/the-x-axis-and-the-point-0-1), whose convex hull contains the points $(0, y)$ for $0 \leq y \leq 1$ but no other points of the [line](/dictionary/definitions/line) $y = 1$.
The smallest closed [convex set](/dictionary/definitions/convex-set) that contains $S$ is the _closed convex hull_ $\closureOf{\operatorname{conv} S}$.

The convex hull lies inside the [conical hull](/dictionary/definitions/conical-hull), which drops the condition that the coefficients add up to $1$, and inside the [affine hull](/dictionary/definitions/affine-hull), which allows coefficients $\theta_i$ of every sign.
Both lie inside the [span](/dictionary/definitions/span), which has neither condition.
See [Convex Hull vs. Conical Hull vs. Affine Hull vs. Span](/dictionary/distinctions/convex-hull-vs-conical-hull-vs-affine-hull-vs-span).
