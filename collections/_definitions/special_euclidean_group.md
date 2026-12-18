---
published: false
title: Special Euclidean Group
term: special Euclidean group
applies_to: groups of rigid motions
synonyms: ['$SE(n)$', group of rigid motions]
levels:
  undergraduate:
    text: |-
      The _special Euclidean group_ $SE(n)$ is the [group](/dictionary/definitions/group), under [composition](/dictionary/definitions/function-composition), of the maps $\vect{x} \mapsto R \vect{x} + \vect{p}$ of $\reals^n$, where $R$ is in the [special orthogonal group](/dictionary/definitions/special-orthogonal-group) $SO(n)$ and $\vect{p} \in \reals^n$.
      Each element is often written as the $(n + 1) \times (n + 1)$ matrix

      $$g = \begin{bmatrix} R & \vect{p} \\ \vect{0}\trans & 1 \end{bmatrix},$$

      which acts on a point $\vect{x}$ through its _homogeneous coordinates_ $(\vect{x}, 1)$.
    figure:
      widget: plane
      aspect: 3 / 2
      params:
        x: [-0.6, 3.9]
        y: [-0.8, 2.2]
        shapes:
          - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], label: 'F' }
          - { vector: p, color: 6 }
          - { polygon: [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.1], [0.4, 1.1], [0.4, 1.5], [1.2, 1.5], [1.2, 1.8], [0, 1.8]], map: [[0, -1], [1, 0]], shift: p, color: 1, label: 'g(F)' }
          - { point: [3.4, 0.3], name: p, drag: true, within: [[1, -0.7], [3.8, -0.7], [3.8, 0.95], [1, 0.95]], color: 6, label: '\vect{p}' }
      alt: "A letter F and its image g(F) under the element g of SE(2) that turns the plane by a quarter turn counterclockwise about the origin and then translates it by p, which carries the corner of F at the origin to p. The reader can drag p, and g(F) moves with it."
properties:
  - |-
    Every element of $SE(n)$ preserves distances and orientation.
  - |-
    Composing $\vect{x} \mapsto R_1 \vect{x} + \vect{p}_1$ after $\vect{x} \mapsto R_2 \vect{x} + \vect{p}_2$ gives $\vect{x} \mapsto R_1 R_2 \vect{x} + (R_1 \vect{p}_2 + \vect{p}_1)$, which is the product of their matrices.
  - |-
    $SE(n)$ is a [Lie group](/dictionary/definitions/manifold) of dimension $n(n + 1)/2$, and $SE(3)$ has dimension $6$.
  - |-
    $SE(n)$ is not [commutative](/dictionary/definitions/commutative) for $n \geq 2$.
---
### Rigid motions and poses

An element of $SE(3)$ describes the _pose_ of a rigid body, its position $\vect{p}$ together with its orientation $R$, and also the motion that moves the body from one pose to another.
The special Euclidean group is the configuration space of a rigid body that can move and turn freely, such as a drone or a free-floating spacecraft.

### Euclidean and special Euclidean

The _Euclidean group_ $E(n)$ allows $R$ to be any [orthogonal matrix](/dictionary/definitions/orthogonal-matrix), including reflections.
"Special" restricts $R$ to $SO(n)$, so that orientation is preserved.

### Not a product of groups

As a set, $SE(n)$ is $SO(n) \times \reals^n$, but the group operation mixes the [rotation](/dictionary/definitions/rotation) into the translation, $R_1 \vect{p}_2 + \vect{p}_1$.
So $SE(n)$ is a semidirect product, not the direct product of $SO(n)$ and $\reals^n$.
