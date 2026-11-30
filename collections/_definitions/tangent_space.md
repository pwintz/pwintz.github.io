---
title: Tangent Space
term: tangent space
applies_to: smooth manifolds
levels:
  high-school:
    text: |-
      Consider a curve or a surface, and a point on it.
      The _tangent space_ of the curve or surface at that point is the set of directions you can move along it at that point: the directions along the tangent line of a curve, or the tangent plane of a surface.
  undergraduate:
    context: smooth surfaces in $\reals^n$
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) surface $M$ in $\reals^n$, a point $x$ of $M$, and the smooth curves $\gamma$ in $M$ such that $\gamma(0) = x$.
      The _tangent space_ $T_x M$ is the set of velocities $\gamma^{\prime}(0)$ of those curves.
  graduate:
    context: smooth manifolds
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$ and a point $p$ of $M$.
      The _tangent space_ $T_p M$ is the [vector space](/dictionary/definitions/vector-space) of [derivations](/dictionary/definitions/derivation) at $p$: the linear maps $v$ from the smooth functions $M \to \reals$ to $\reals$ such that, for all smooth functions $f$ and $g$,

      $$v(f g) = f(p) \, v(g) + g(p) \, v(f).$$
    caveat: >-
      For a surface in $\reals^n$, the velocity $\gamma^{\prime}(0)$ of a curve through $p$ corresponds to the derivation that takes the derivative of each function along the curve, $f \mapsto (f \circ \gamma)^{\prime}(0)$.
      Defining tangent vectors as derivations does not need the manifold to sit inside some $\reals^n$.
properties:
  - |-
    The tangent space is a [vector space](/dictionary/definitions/vector-space) whose dimension equals the dimension of $M$.
---
