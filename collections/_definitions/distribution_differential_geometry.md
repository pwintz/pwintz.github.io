---
published: false
title: Distribution (Differential Geometry)
term: distribution
applies_to: smooth manifolds
synonyms: [tangent distribution, plane field]
levels:
  graduate:
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$, such as an open [subset](/dictionary/definitions/subset) of $\reals^n$.
      A _distribution_ $\Delta$ on $M$ assigns to each point $\vect{x} \in M$ a [linear subspace](/dictionary/definitions/linear-subspace) $\Delta(\vect{x})$ of the [tangent space](/dictionary/definitions/tangent-space) $T_{\vect{x}} M$, spanned by the values at $\vect{x}$ of some smooth [vector fields](/dictionary/definitions/vector-field):

      $$\Delta(\vect{x}) = \Span{g_1(\vect{x}), \dots, g_m(\vect{x})}.$$

      The distribution is called _regular_ (or _of constant rank_ $k$) if the [dimension](/dictionary/definitions/dimension-vector-space) of $\Delta(\vect{x})$ is the same number $k$ at every point.
properties:
  - |-
    A [vector field](/dictionary/definitions/vector-field) $X$ _belongs_ to $\Delta$, written $X \in \Delta$, if $X(\vect{x}) \in \Delta(\vect{x})$ at every point $\vect{x}$.
  - |-
    A distribution $\Delta$ is called _involutive_ if the [Lie bracket](/dictionary/definitions/lie-bracket) $[X, Y]$ belongs to $\Delta$ whenever $X$ and $Y$ do.
  - |-
    The Frobenius theorem: a regular distribution is [integrable](/dictionary/definitions/integrable-distribution) if and only if it is involutive.
---
### Distributions in control

For a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = g_1(\vect{x}) u_1 + \dots + g_m(\vect{x}) u_m$, the distribution $\Delta = \Span{g_1, \dots, g_m}$ contains the velocities that the inputs can produce at each state.
Brackets of the input fields enlarge it to the [filtration](/dictionary/definitions/filtration-of-a-distribution) $\Delta_1 \subseteq \Delta_2 \subseteq \cdots$, which describes the directions in which the system can move by switching between inputs.

### Other meanings of "distribution"

A distribution in this sense is unrelated to a [probability distribution](/dictionary/definitions/probability-distribution) and to a generalized function, such as the Dirac delta, which is also called a distribution.
In some texts, the subspaces $\Delta(\vect{x})$ are not required to come from smooth [vector fields](/dictionary/definitions/vector-field), and a distribution that is spanned by smooth vector fields is called a smooth distribution.
