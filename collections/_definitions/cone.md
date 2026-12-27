---
title: Cone (Set Closed under Scaling)
term: cone
applies_to: subsets of vector spaces
levels:
  high-school:
    text: |-
      A _cone_ in the plane is a set $C$ of points such that, for every point $\vect{x}$ in $C$, the whole [ray](/dictionary/definitions/ray) that starts at the origin and passes through $\vect{x}$ is in $C$.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-0.8, 3]
        y: [-0.8, 3]
        grid: false
        shapes:
          - { polygon: [[0, 0], [8, 2.912], [8, 8], [2.912, 8]], name: C, label: 'C', label_at: [1.6, 2.3], label_side: "center" }
          - { ray: [o, x], color: 1 }
          - { point: [0, 0], name: o, label: 'origin', words: true, label_side: "sw" }
          - { point: [1.5, 1], name: x, drag: true, within: C, away_from: o, color: 1, label: '\vect{x}', label_side: "se" }
      alt: "A cone C in the plane: the region between two rays from the origin. For a point x of C, the whole ray from the origin through x lies in C. The reader can drag x within C, and the ray follows it."
  undergraduate:
    text: |-
      Consider a real [vector space](/dictionary/definitions/vector-space) $V$.
      A [subset](/dictionary/definitions/subset) $C$ of $V$ is called a _cone_ if, for every $\vect{x} \in C$ and every [real number](/dictionary/definitions/real-number) $\theta \geq 0$,

      $$\theta \vect{x} \in C.$$
properties:
  - |-
    Every nonempty cone contains $\vect{0}$.
  - |-
    A cone $C$ is [convex](/dictionary/definitions/convex-set) if and only if $\vect{x} + \vect{y} \in C$ for all $\vect{x}$ and $\vect{y}$ in $C$.
  - |-
    The [intersection](/dictionary/definitions/set-intersection) of cones is a cone.
  - |-
    Every [linear subspace](/dictionary/definitions/linear-subspace) is a convex cone.
---
### Convex cones

A cone need not be [convex](/dictionary/definitions/convex-set): the [union](/dictionary/definitions/set-union) of two [lines](/dictionary/definitions/line) through the origin is a cone.
A _convex cone_ contains every sum $\theta_1 \vect{x}_1 + \theta_2 \vect{x}_2$ such that $\vect{x}_1$ and $\vect{x}_2$ are in the cone and $\theta_1, \theta_2 \geq 0$.
The smallest convex cone that contains a set $S$ is the [conical hull](/dictionary/definitions/conical-hull) of $S$.
Examples of convex cones are the nonnegative orthant $\setdef{\vect{x} \in \reals^n \suchthat x_i \geq 0 \text{ for every } i}$, the set of [positive semidefinite matrices](/dictionary/definitions/positive-semidefinite-matrix), and the ice-cream cone $\setdef{(\vect{x}, t) \suchthat \norm{\vect{x}} \leq t}$.

### Cones in complex vector spaces

The definition also applies to a complex vector space, where $\theta$ is still a nonnegative real number, because every complex vector space is also a real vector space.

### Cones attached to a set at a point

Many sets built from a set $S$ and a point $\vect{x}$ are cones, such as the [contingent cone](/dictionary/definitions/contingent-cone), the [normal cone](/dictionary/definitions/normal-cone), and the [Dubovitskii–Milyutin cone](/dictionary/definitions/dubovitskii-milyutin-cone).
The [dual cone](/dictionary/definitions/dual-cone) and the [polar](/dictionary/definitions/polar-set) of a cone are cones too.
See [Polar Set vs. Dual Cone vs. Normal Cone vs. Tangent Cone](/dictionary/distinctions/polar-set-vs-dual-cone-vs-normal-cone-vs-tangent-cone).

### Other meanings of "cone"

In geometry, a _cone_ is the solid with a circular base and an apex, like an ice-cream cone.
Its surface, extended without bound from the apex, is a cone in the sense of this page only when the apex is at the origin.
Some authors require $\theta > 0$ instead of $\theta \geq 0$, so that a cone need not contain $\vect{0}$.
