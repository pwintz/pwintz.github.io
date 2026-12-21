---
published: false
title: Dual Cone
term: dual cone
applies_to: subsets of inner product spaces
synonyms: ['$K^{\ast}$']
levels:
  undergraduate:
    text: |-
      Consider a set $K \subseteq \reals^n$, usually a [cone](/dictionary/definitions/cone).
      The _dual cone_ of $K$ is the set

      $$K^{\ast} = \setdef{\vect{y} \in \reals^n \suchthat \ip{\vect{x}}{\vect{y}} \geq 0 \text{ for every } \vect{x} \in K}.$$

      That is, the dual cone is the set of vectors that make an angle of at most $90^{\circ}$ with every vector of $K$.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2.5, 2.5]
        y: [-2.5, 2.5]
        # The points stay below the key.
        drag_within: [[-2.4, -2.4], [2.4, -2.4], [2.4, 1.7], [1.65, 1.7], [1.65, 2.4], [-2.4, 2.4]]
        shapes:
          - { hull: [a, b], kind: dual, color: 1, key: 'K^{\ast}', key_order: 1 }
          - { hull: [a, b], kind: conic, color: 0, key: 'K' }
          - { point: [2, 1], name: a, drag: true, away_from: o }
          - { point: [1, 2], name: b, drag: true, away_from: o }
          - { point: [0, 0], name: o, color: 6 }
      alt: "A cone K in the plane, the region between the rays from the origin through two points, and its dual cone K*, the region between the rays from the origin perpendicular to the sides of K, on the side of K. At first, K is the region between the rays through (2, 1) and (1, 2), and K* is the wider region between the rays through (2, −1) and (−1, 2), which contains K. The reader can drag the two points, and K and K* change with them."
properties:
  - |-
    The dual cone of every set is a [closed](/dictionary/definitions/closed-set) [convex](/dictionary/definitions/convex-set) [cone](/dictionary/definitions/cone).
  - |-
    If $K_1 \subseteq K_2$, then $K_2^{\ast} \subseteq K_1^{\ast}$.
  - |-
    The dual cone of $K$ is the dual cone of the [conical hull](/dictionary/definitions/conical-hull) of $K$.
  - |-
    If $K$ is a closed convex [cone](/dictionary/definitions/cone), then $K^{\ast \ast} = K$.
  - |-
    The dual cone of $K$ is the negative of the [polar](/dictionary/definitions/polar-set) of $K$: $K^{\ast} = -K^{\circ}$.
  - |-
    The dual cone of a [linear subspace](/dictionary/definitions/linear-subspace) is its orthogonal complement.
---
### Self-dual cones

A [cone](/dictionary/definitions/cone) $K$ such that $K^{\ast} = K$ is called _self-dual_.
The nonnegative orthant $\setdef{\vect{x} \in \reals^n \suchthat x_i \geq 0 \text{ for every } i}$ is self-dual, and so is the cone of [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) $n \times n$ matrices with the [inner product](/dictionary/definitions/inner-product) $\ip{X}{Y} = \traceOf{X Y}$.

### Duality in optimization

Dual cones appear in the dual problems of conic [optimization problems](/dictionary/definitions/optimization-problem).
If a problem constrains $\vect{x}$ to lie in a cone $K$, then the [Lagrange multipliers](/dictionary/definitions/lagrangian-dual-problem) of that constraint lie in $K^{\ast}$.

### Sign conventions

Some authors call the set $\setdef{\vect{y} \suchthat \ip{\vect{x}}{\vect{y}} \leq 0 \text{ for every } \vect{x} \in K}$ the dual cone, which is the polar cone on this page.
The two sets are negatives of each other.
