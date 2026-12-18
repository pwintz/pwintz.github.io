---
published: false
title: Separating Hyperplane
term: separating hyperplane
applies_to: pairs of sets in vector spaces
levels:
  high-school:
    text: |-
      Consider two shapes in the plane.
      A _separating line_ of the shapes is a [line](/dictionary/definitions/line) such that one shape is on one side of the line and the other shape is on the other side, where each shape may touch the line.
      In space, a _separating plane_ is defined the same way.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2.2, 2.6]
        y: [-1.6, 2.2]
        grid: false
        shapes:
          - { disk: [-1.2, 0, 0.8] }
          - { polygon: [[0.8, -0.3], [2.3, 0.2], [1.9, 1.6], [0.9, 1.3]] }
          - { line: [[0.05, 0], [0.3, 1]], color: 1, label: 'separating line', words: true, label_at: [0.5, 1.5], label_side: "w" }
      alt: "Two shapes, a disk and a four-sided shape, and a separating line between them, with the disk on one side of the line and the four-sided shape on the other."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$ in $\reals^n$.
      A [hyperplane](/dictionary/definitions/hyperplane) $H = \setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$, where $\vect{a} \neq \vect{0}$, is called a _separating hyperplane_ of $A$ and $B$ if

      1. $\ip{\vect{a}}{\vect{x}} \leq b$ for every $\vect{x} \in A$, and
      2. $\ip{\vect{a}}{\vect{x}} \geq b$ for every $\vect{x} \in B$.
properties:
  - |-
    The separating hyperplane theorem: if $A$ and $B$ are nonempty, [convex](/dictionary/definitions/convex-set), and disjoint, then $A$ and $B$ have a separating hyperplane.
  - |-
    If $A$ and $B$ are nonempty, convex, [closed](/dictionary/definitions/closed-set), and disjoint, and $A$ is [compact](/dictionary/definitions/compact), then $A$ and $B$ have a strictly separating hyperplane, with $\ip{\vect{a}}{\vect{x}} < b$ on $A$ and $\ip{\vect{a}}{\vect{x}} > b$ on $B$.
  - |-
    A [supporting hyperplane](/dictionary/definitions/supporting-hyperplane) of a [convex set](/dictionary/definitions/convex-set) $C$ at a point $\vect{x}_0$ is a separating hyperplane of $C$ and $\setdef{\vect{x}_0}$.
---
### Separating is weaker than strictly separating

A separating hyperplane may touch both sets.
Two disjoint closed [convex sets](/dictionary/definitions/convex-set) need not have a strictly separating hyperplane when neither set is [bounded](/dictionary/definitions/bounded).
See [this example](/dictionary/examples/the-region-above-y-eq-1-over-x-and-the-x-axis).

### Applications

Separating hyperplanes prove duality theorems in [optimization](/dictionary/definitions/optimization-problem), such as Farkas' lemma and strong duality for convex problems.
In [machine learning](/dictionary/definitions/machine-learning), a linear classifier, such as a support vector machine, separates two classes of data points by a [hyperplane](/dictionary/definitions/hyperplane).
