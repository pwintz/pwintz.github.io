---
published: false
title: Vector Bundle
term: vector bundle
applies_to: manifolds
synonyms: []
levels:
  undergraduate:
    context: smooth curves in $\reals^n$
    text: |-
      Consider a curve $C$ in $\reals^n$ and natural numbers $m$ and $d$.
      Consider continuous functions

      $$\vect{v}_1, \vect{v}_2, \dots, \vect{v}_d : C \to \reals^m$$

      such that the vectors $\vect{v}_1(p), \vect{v}_2(p), \dots, \vect{v}_d(p)$ are linearly independent for each $p \in C$.
      For each $p \in C$, let $V_p \subset \reals^m$ be the vector space spanned by $\vect{v}_1(p), \vect{v}_2(p), \dots, \vect{v}_d(p)$.
      Then, the set

      $$\setdef{(p, \vect{v}) \suchthat p \in C,~\vect{v} \in V_p}$$

      is called a _vector bundle_ over $C$.
      
    caveat: >-
      In general, a vector bundle attaches a vector space of the same dimension to each point of a space, and the attached spaces need not be tangent spaces.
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
    The [cotangent spaces](/dictionary/definitions/cotangent-space) $T_p^{\ast} M$ form the _cotangent bundle_ $T^{\ast} M$, and the spaces of [alternating](/dictionary/definitions/alternating-map) $k$-tensors on the tangent spaces form the bundle $\Lambda^k T^{\ast} M$.
---
