---
published: false
title: Dubovitskii–Milyutin Cone
term: Dubovitskii–Milyutin cone
applies_to: sets and points
synonyms: [Dubovitsky–Milyutin cone, cone of interior directions, '$D_K(x)$']
levels:
  graduate:
    context: set-valued analysis
    text: |-
      Consider a set $K \subseteq \reals^n$ and a point $\vect{x} \in \closure{K}$, and let $\mathbb{B}$ be the open unit [ball](/dictionary/definitions/ball).
      The _Dubovitskii–Milyutin cone_ of $K$ at $\vect{x}$ is the set of vectors $\vect{v}$ for which there exist $\varepsilon > 0$ and $\alpha > 0$ such that

      $$\vect{x} + t (\vect{v} + \varepsilon \mathbb{B}) \subseteq K \quad \text{for every } t \in (0, \alpha].$$

      In words, $\vect{v}$ is in the [cone](/dictionary/definitions/cone) if, for small enough times, moving from $\vect{x}$ in $\vect{v}$ or in every nearby direction stays inside $K$.
properties:
  - |-
    The Dubovitskii–Milyutin cone is an [open](/dictionary/definitions/open-set) [cone](/dictionary/definitions/cone).
  - |-
    The Dubovitskii–Milyutin cone of $K$ at $\vect{x}$ is the [complement](/dictionary/definitions/complement-of-set) of the [contingent cone](/dictionary/definitions/contingent-cone) of the complement of $K$ at $\vect{x}$.
  - |-
    The Dubovitskii–Milyutin cone of $K$ at $\vect{x}$ is a [subset](/dictionary/definitions/subset) of the [contingent cone](/dictionary/definitions/contingent-cone) of $K$ at $\vect{x}$.
  - |-
    If $K$ is [convex](/dictionary/definitions/convex-set) and has a nonempty [interior](/dictionary/definitions/interior), then the Dubovitskii–Milyutin cone of $K$ at $\vect{x}$ is the interior of the [contingent cone](/dictionary/definitions/contingent-cone) of $K$ at $\vect{x}$.
  - |-
    If $\vect{x}$ is in the [interior](/dictionary/definitions/interior) of $K$, then the Dubovitskii–Milyutin cone of $K$ at $\vect{x}$ is $\reals^n$.
---
### Use in optimization

The Dubovitskii–Milyutin cone describes directions that are feasible with room to spare.
Dubovitskii and Milyutin derived necessary conditions for optimality, including a version of the [Pontryagin maximum principle](/dictionary/definitions/pontryagin-maximum-principle), from a single principle: at a [minimizer](/dictionary/definitions/minimizer), the open cone of directions that decrease the cost and the [cones](/dictionary/definitions/cone) of directions that keep each constraint have no common point.
A separation argument then turns the empty [intersection](/dictionary/definitions/set-intersection) into Lagrange multipliers.

### Spelling

The name is transliterated from Russian in several ways, including Dubovitskii, Dubovitsky, and Dubovitskiĭ, and Milyutin or Miliutin.
