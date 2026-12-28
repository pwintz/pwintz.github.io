---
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
      widget: relative-interior
      aspect: 2 / 1
      params:
        grid: false
        segment: [[-1.2, -0.6], [1.2, 0.6]]
        point: [0.4, 0.2]
      alt: "A segment C in the plane, the line through it, which is its affine hull, and a point x of C that the reader can drag, with an open ball around it. Between the ends of C, the part of the line in the ball lies in C, so x is in the relative interior of C. At an end of C, every ball around x contains points of the line that are not in C, so x is not in the relative interior of C."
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

Notably, the relative interior of a [singleton set](/dictionary/definitions/singleton) $\setdef{\vect{x}}$ is $\setdef{\vect{x}}$, because the [affine hull](/dictionary/definitions/affine-hull) of $\setdef{\vect{x}}$ is $\setdef{\vect{x}}$.
Thus, every [open ball](/dictionary/definitions/open-ball) $B(\vect{x}, r)$ around $\vect{x}$ satisfies

$$B(\vect{x}, r) \cap \operatorname{aff} \setdef{\vect{x}} = \setdef{\vect{x}}.$$

In [convex optimization](/dictionary/definitions/convex-optimization-problem), Slater's condition asks for a point in the relative interior of the domain of the problem at which the inequality constraints hold strictly.
