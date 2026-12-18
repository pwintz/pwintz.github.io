---
published: false
title: Normal Cone
term: normal cone
applies_to: sets and points
synonyms: ['$N_C(x)$']
levels:
  undergraduate:
    context: convex sets
    text: |-
      Consider a [convex set](/dictionary/definitions/convex-set) $C \subseteq \reals^n$ and a point $\vect{x} \in C$.
      The _normal cone_ of $C$ at $\vect{x}$ is the set of vectors that make an angle of at least $90^{\circ}$ with every direction from $\vect{x}$ into $C$:

      $$N_C(\vect{x}) = \setdef{\vect{v} \in \reals^n \suchthat \ip{\vect{v}}{\vect{y} - \vect{x}} \leq 0 \text{ for every } \vect{y} \in C}.$$
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-3, 3]
        y: [-2.9, 3.1]
        grid: false
        shapes:
          - { polygon: [[-1.5, -1], [1, -1], [1.5, 0.5], [-0.5, 1.2]], name: C, label: 'C', label_at: [-0.2, 0], label_side: "center" }
          - { normal_cone: C, at: x, color: 1, label: '\vect{x} + N_C(\vect{x})' }
          - { point: [1.5, 0.5], name: x, drag: true, within: C, snap_to: C, label: '\vect{x}' }
      alt: "A four-sided convex set C, a point x of C that the reader can drag, and the normal cone of C at x moved to x. At a corner of C, the normal cone is the wedge between the outward normals of the two sides that meet there; on a side, it is the ray along the outward normal of that side; and inside C, it contains only the zero vector, so the moved cone is the point x itself."
properties:
  - |-
    The normal cone of a convex set at each of its points is a [closed](/dictionary/definitions/closed-set) [convex](/dictionary/definitions/convex-set) [cone](/dictionary/definitions/cone).
  - |-
    If $\vect{x}$ is in the [interior](/dictionary/definitions/interior) of $C$, then $N_C(\vect{x}) = \setdef{\vect{0}}$.
  - |-
    A nonzero vector $\vect{v}$ is in $N_C(\vect{x})$ if and only if the [hyperplane](/dictionary/definitions/hyperplane) through $\vect{x}$ with [normal vector](/dictionary/definitions/normal-vector) $\vect{v}$ is a [supporting hyperplane](/dictionary/definitions/supporting-hyperplane) of $C$ at $\vect{x}$.
  - |-
    For a closed [convex set](/dictionary/definitions/convex-set) $C$, the normal cone is the [polar](/dictionary/definitions/polar-set) of the [tangent cone](/dictionary/definitions/contingent-cone): $N_C(\vect{x}) = T_C(\vect{x})^{\circ}$.
  - |-
    The normal cone of $C$ at $\vect{x}$ is the [subdifferential](/dictionary/definitions/subdifferential) of the [indicator function](/dictionary/definitions/indicator-function-convex) of $C$ at $\vect{x}$.
  - |-
    If $f$ is convex and [differentiable](/dictionary/definitions/differentiable), then $\vect{x}$ minimizes $f$ over $C$ if and only if $-\nabla f(\vect{x}) \in N_C(\vect{x})$.
---
### Normal cones of sets that are not convex

For a set that is not convex, there are several normal cones, which agree for [convex sets](/dictionary/definitions/convex-set): the _proximal normal cone_, the _regular_ (or Fréchet) _normal cone_, the _limiting_ (or Mordukhovich) _normal cone_, and the _Clarke normal cone_, which is the polar of the [Clarke tangent cone](/dictionary/definitions/clarke-tangent-cone).
The regular normal cone of a [closed set](/dictionary/definitions/closed-set) $S$ at $\vect{x}$ is the polar of the [contingent cone](/dictionary/definitions/contingent-cone) $T_S(\vect{x})$.

### Smooth boundaries

If $C = \setdef{\vect{y} \suchthat g(\vect{y}) \leq 0}$ for a [convex](/dictionary/definitions/convex-function), [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $g$ such that $g(\vect{x}) = 0$ and $\nabla g(\vect{x}) \neq \vect{0}$, then the normal cone at $\vect{x}$ is the ray $\setdef{t \nabla g(\vect{x}) \suchthat t \geq 0}$ of outward [normal vectors](/dictionary/definitions/normal-vector).
