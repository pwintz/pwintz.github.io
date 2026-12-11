---
published: false
title: Shape Manifold
term: shape manifold
applies_to: configurations of points
synonyms: [shape space, Kendall shape space, '$\Sigma^k_m$']
levels:
  undergraduate:
    text: |-
      Consider figures in the plane made of $k \geq 3$ labeled points, such as triangles with labeled corners.
      Two such figures have the same _shape_ if one figure can be moved onto the other, each labeled point onto the point with the same label, by translating, rotating, and scaling it.
      The _shape manifold_ of such figures is the set of their shapes, with two shapes close when the figures are nearly the same up to translating, rotating, and scaling; near each shape, the shapes can be described by $2 k - 4$ real coordinates.
    figure:
      widget: plane
      aspect: 5 / 2
      params:
        x: [-0.6, 7.9]
        y: [-0.7, 2.2]
        grid: false
        shapes:
          - { polygon: [[0, 0], [2, 0], [0.5, 1.5]], color: 0, label: 'A', label_at: [0.85, 0.5] }
          - { polygon: [[3.3, 0.1], [4.529, 0.96], [2.962, 1.237]], color: 0, label: 'B', label_at: [3.6, 0.8] }
          - { polygon: [[5.2, 0], [7.4, 0], [7.2, 1.5]], color: 1, label: 'C', label_at: [6.6, 0.45] }
          - { point: [0, 0], label: '1' }
          - { point: [2, 0], label: '2' }
          - { point: [0.5, 1.5], label: '3' }
          - { point: [3.3, 0.1], label: '1' }
          - { point: [4.529, 0.96], label: '2' }
          - { point: [2.962, 1.237], label: '3' }
          - { point: [5.2, 0], color: 1, label: '1' }
          - { point: [7.4, 0], color: 1, label: '2' }
          - { point: [7.2, 1.5], color: 1, label: '3' }
      caption: |-
        Triangles $A$ and $B$ (blue), which have the same shape, and triangle $C$ (orange), which has a different shape.
      alt: "Three triangles with corners labeled 1, 2, and 3. Triangle B is triangle A translated, rotated by 35 degrees, and scaled by 0.75, so A and B have the same shape and are the same point of the shape manifold. Triangle C has a different shape."
  graduate:
    context: shape analysis
    text: |-
      Consider configurations $(x_1, \ldots, x_k)$ of $k \geq 3$ points in $\reals^m$, not all equal, and the group $G$ of the maps $x \mapsto \lambda R x + b$ of $\reals^m$ with $\lambda > 0$, $R$ a [rotation matrix](/dictionary/definitions/rotation-matrix) in $\operatorname{SO}(m)$, and $b \in \reals^m$, acting on each point of a configuration.
      The _shape manifold_ (or _shape space_) $\Sigma^k_m$ is the [quotient set](/dictionary/definitions/quotient-set) of the configurations by this [group action](/dictionary/definitions/group-action), with the quotient [topology](/dictionary/definitions/topology):

      $$\Sigma^k_m = \setdef{(x_1, \ldots, x_k) \in (\reals^m)^k \suchthat x_i \neq x_j \text{ for some } i, j} / G.$$
properties:
  - |-
    (Kendall.)
    The shape space $\Sigma^3_2$ of triangles in the plane is a [sphere](/dictionary/definitions/sphere).
    For details, see [the shape space of triangles in the plane](/dictionary/examples/the-shape-space-of-triangles-in-the-plane).
  - |-
    For figures in the plane, $\Sigma^k_2$ is the complex projective space $\mathbb{C}P^{k - 2}$, a [manifold](/dictionary/definitions/manifold) of real dimension $2 k - 4$.
  - |-
    For $m \geq 3$, the shape space $\Sigma^k_m$ is not a [manifold](/dictionary/definitions/manifold) at the shapes of configurations that lie on a [line](/dictionary/definitions/line), because [rotations](/dictionary/definitions/rotation) about that line leave those configurations unchanged.
  - |-
    Two figures with the same shape are [similar](/dictionary/definitions/similar-figures), but the converse fails: a figure and its mirror image are similar, but have different shapes when the [rotations](/dictionary/definitions/rotation) exclude reflections.
---
"Shape manifold" and "shape space" are also used for other spaces of shapes:

- In elastic shape analysis, the shapes of curves are the curves up to translation, [rotation](/dictionary/definitions/rotation), scaling, and reparametrization, which form an infinite-dimensional space.
- In geometric mechanics, the _shape space_ of a system with configuration [manifold](/dictionary/definitions/manifold) $Q$ and a symmetry group $G$ is the quotient $Q / G$, such as the space of the joint [angles](/dictionary/definitions/angle-geometric-figure) of a falling cat, without its position and [orientation](/dictionary/definitions/orientation-rigid-body).
