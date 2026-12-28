---
title: Cotangent Space
term: cotangent space
applies_to: smooth manifolds
synonyms: ['$T_x^{\ast} M$']
levels:
  undergraduate:
    context: smooth surfaces in $\reals^n$
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) surface $M$ in $\reals^n$ and a point $x$ of $M$, with its [tangent space](/dictionary/definitions/tangent-space) $T_x M$.
      The _cotangent space_ of $M$ at $x$ is the set of [linear maps](/dictionary/definitions/linear-map) from $T_x M$ to $\reals$:

      $$T_x^{\ast} M = \setdef{\alpha : T_x M \to \reals \suchthat \alpha \text{ is linear}}.$$
  graduate:
    context: smooth manifolds
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$ and a point $x$ of $M$, with its [tangent space](/dictionary/definitions/tangent-space) $T_x M$.
      The _cotangent space_ of $M$ at $x$ is the [dual space](/dictionary/definitions/dual-space) of $T_x M$:

      $$T_x^{\ast} M = (T_x M)^{\ast}.$$

      That is, $T_x^{\ast} M$ is the [vector space](/dictionary/definitions/vector-space) of [linear maps](/dictionary/definitions/linear-map) from $T_x M$ to $\reals$.
properties:
  - |-
    Each element of the cotangent space $T_x^{\ast} M$ is a [covector](/dictionary/definitions/covector) on the [tangent space](/dictionary/definitions/tangent-space) $T_x M$.
  - |-
    The cotangent space $T_x^{\ast} M$ is a [vector space](/dictionary/definitions/vector-space) with the same dimension as $M$.
  - |-
    For every smooth function $f : M \to \reals$, the [differential](/dictionary/definitions/differential) $\diff{f}_x$ is an element of $T_x^{\ast} M$.
---
### Bases of the Cotangent Space

Consider coordinates $x_1, \dots, x_n$ on a [manifold](/dictionary/definitions/manifold) $M$ near a point $x$.
The [differentials](/dictionary/definitions/differential) of the coordinates at $x$, written $\dx_1, \dots, \dx_n$, are a [basis](/dictionary/definitions/vector-basis) of $T_x^{\ast} M$, so each [covector](/dictionary/definitions/covector) $\alpha$ in $T_x^{\ast} M$ is written

$$\alpha = a_1 \dx_1 + \dots + a_n \dx_n$$

for exactly one list of numbers $a_1, \dots, a_n$.

### Cotangent Spaces at Different Points

Each point of $M$ has its own cotangent space.
The cotangent spaces at all of the points of $M$ form a [vector bundle](/dictionary/definitions/vector-bundle), the _cotangent bundle_ $T^{\ast} M$.
A [one-form](/dictionary/definitions/one-form) on $M$ chooses one element of $T_x^{\ast} M$ for each point $x$ of $M$, such that the choice depends smoothly on $x$.
