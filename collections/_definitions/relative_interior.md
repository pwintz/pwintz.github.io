---
published: false
title: Relative Interior
term: relative interior
applies_to: subsets of vector spaces
synonyms: ['$\operatorname{relint} C$', '$\operatorname{ri} C$']
levels:
  undergraduate:
    text: |-
      Consider a set $C \subseteq \reals^n$, and let $\operatorname{aff} C$ be the [affine hull](/dictionary/definitions/affine-hull) of $C$.
      The _relative interior_ of $C$ is the set of points $\vect{x} \in C$ such that some [open ball](/dictionary/definitions/open-ball) $B(\vect{x}, r)$ around $\vect{x}$ satisfies

      $$B(\vect{x}, r) \cap \operatorname{aff} C \subseteq C.$$

      In words, the relative interior of $C$ is the [interior](/dictionary/definitions/interior) of $C$ in the [subspace topology](/dictionary/definitions/subspace-topology) of $\operatorname{aff} C$.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2.5, 2.5]
        y: [-1.5, 1.5]
        grid: false
        shapes:
          - { disk: [0.4, 0.2, 0.5], color: 1, open: true, label: 'B(\vect{x}, r)', label_at: [0.4, 0.7], label_side: "n" }
          - { line: [[0, 0], [2, 1]], color: 6, dash: true, label: '\operatorname{aff} C', label_at: [-2, -1], label_side: "nw" }
          - { segment: [[-1.5, -0.75], [1.5, 0.75]], label: 'C', label_at: [-1, -0.5], label_side: "se" }
          - { point: [0.4, 0.2], label: '\vect{x}', label_side: "se" }
      alt: "A segment C in the plane, the line through it, which is its affine hull, a point x of C away from the ends of C, and an open disk around x whose part on the line lies in C. Every disk around x also contains points off the line, so x is in the relative interior of C but not in its interior."
properties:
  - |-
    The [interior](/dictionary/definitions/interior) of $C$ is a [subset](/dictionary/definitions/subset) of the relative interior of $C$.
  - |-
    If the [affine hull](/dictionary/definitions/affine-hull) of $C$ is all of $\reals^n$, then the relative interior of $C$ is the interior of $C$.
  - |-
    Every nonempty [convex set](/dictionary/definitions/convex-set) in $\reals^n$ has a nonempty relative interior.
  - |-
    The relative interior of a [convex set](/dictionary/definitions/convex-set) is convex.
---
The relative interior is used for [convex sets](/dictionary/definitions/convex-set) that are flat, such as a segment in the plane or a triangle in space, whose interiors are empty.
The _relative boundary_ of $C$ is the closure of $C$ minus its relative interior.

In [convex optimization](/dictionary/definitions/convex-optimization-problem), Slater's condition asks for a point in the relative interior of the domain of the problem at which the inequality constraints hold strictly.
