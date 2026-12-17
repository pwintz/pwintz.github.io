---
published: false
title: Vector Bundle
term: vector bundle
applies_to: manifolds and topological spaces
synonyms: []
levels:
  graduate:
    context: differential geometry
    text: |-
      Consider a [manifold](/dictionary/definitions/manifold) $M$ and a natural number $r$.
      A _vector bundle_ of rank $r$ over $M$ is a manifold $E$ with a [smooth](/dictionary/definitions/smooth) map $\pi : E \to M$ such that

      1. for each point $p$ of $M$, the _fiber_ $E_p = \pi\invs(p)$ is a [vector space](/dictionary/definitions/vector-space) of dimension $r$, and
      2. each point of $M$ has an open set $U$ around it such that $\pi\invs(U)$ is identified with $U \times \reals^r$ by a smooth map with a smooth inverse that maps each fiber $E_p$ linearly onto $\setdef{p} \times \reals^r$.
properties:
  - |-
    The [tangent spaces](/dictionary/definitions/tangent-space) $T_p M$ of a manifold form a vector bundle, the _tangent bundle_ $T M$.
  - |-
    The cotangent spaces $T_p^{\ast} M$ form the _cotangent bundle_ $T^{\ast} M$, and the spaces of [alternating](/dictionary/definitions/alternating-map) $k$-tensors on the tangent spaces form the bundle $\Lambda^k T^{\ast} M$.
---
