---
published: false
title: Supporting Hyperplane
term: supporting hyperplane
applies_to: sets in vector spaces
levels:
  high-school:
    text: |-
      Consider a shape in the plane and a point $p$ on its [boundary](/dictionary/definitions/boundary).
      A _supporting line_ of the shape at $p$ is a [line](/dictionary/definitions/line) through $p$ such that the whole shape is on one side of the line, possibly touching it.
      In space, a _supporting plane_ is defined the same way.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2, 3]
        y: [-1.5, 2.5]
        grid: false
        shapes:
          - { polygon: [[-1.5, -1], [1, -1], [1.5, 0.5], [-0.5, 1.2]] }
          - { line: [[1.5, 0.5], [-1.5, 2.2]], color: 1, label: 'supporting line', words: true, label_at: [0.45, 2.04], label_side: "e" }
          - { point: [1.5, 0.5], label: 'p', label_side: "ne" }
      alt: "A four-sided shape and a supporting line of the shape at its corner p: the line passes through p, and the whole shape is on one side of the line."
  undergraduate:
    text: |-
      Consider a set $C \subseteq \reals^n$ and a point $\vect{x}_0$ in the [boundary](/dictionary/definitions/boundary) of $C$.
      A [hyperplane](/dictionary/definitions/hyperplane) $H = \setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = \ip{\vect{a}}{\vect{x}_0}}$, where $\vect{a} \neq \vect{0}$, is called a _supporting hyperplane_ of $C$ at $\vect{x}_0$ if

      $$\ip{\vect{a}}{\vect{x}} \leq \ip{\vect{a}}{\vect{x}_0} \quad \text{for every } \vect{x} \in C.$$

      In words, $H$ passes through $\vect{x}_0$, and $C$ lies in one of the two closed half-spaces [bounded](/dictionary/definitions/bounded) by $H$.
properties:
  - |-
    The supporting hyperplane theorem: if $C$ is [convex](/dictionary/definitions/convex-set), then $C$ has at least one supporting hyperplane at each point of its boundary.
  - |-
    A nonzero vector $\vect{a}$ gives a supporting hyperplane of a [convex set](/dictionary/definitions/convex-set) $C$ at $\vect{x}_0$ if and only if $\vect{a}$ is in the [normal cone](/dictionary/definitions/normal-cone) of $C$ at $\vect{x}_0$.
  - |-
    A vector $\vect{g}$ is a [subgradient](/dictionary/definitions/subgradient) of a [convex function](/dictionary/definitions/convex-function) $f$ at $\vect{x}_0$ if and only if the [graph](/dictionary/definitions/graph-of-function) of $\vect{x} \mapsto f(\vect{x}_0) + \ip{\vect{g}}{\vect{x} - \vect{x}_0}$ is a supporting hyperplane of the epigraph of $f$ at $(\vect{x}_0, f(\vect{x}_0))$.
  - |-
    If the boundary of a [convex set](/dictionary/definitions/convex-set) is [smooth](/dictionary/definitions/smooth) at $\vect{x}_0$, then the set has exactly one supporting hyperplane at $\vect{x}_0$, which is the tangent [hyperplane](/dictionary/definitions/hyperplane).
---
At a corner of a [convex set](/dictionary/definitions/convex-set), such as a vertex of a square, there are many supporting hyperplanes.
A [closed set](/dictionary/definitions/closed-set) with a nonempty [interior](/dictionary/definitions/interior) that has a supporting hyperplane at every boundary point is convex.

The inequality can point either way: some authors allow $\ip{\vect{a}}{\vect{x}} \geq \ip{\vect{a}}{\vect{x}_0}$ for every $\vect{x} \in C$, which is the same condition with $\vect{a}$ replaced by $-\vect{a}$.
