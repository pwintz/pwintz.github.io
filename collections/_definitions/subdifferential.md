---
published: false
title: Subdifferential
term: subdifferential
applies_to: convex functions
synonyms: [set of subgradients]
levels:
  undergraduate:
    context: convex functions
    text: |-
      Consider a convex function $f : \reals^n \to \reals$ and a point $x$.
      The _subdifferential_ of $f$ at $x$ is the set of all [subgradients](/dictionary/definitions/subgradient) of $f$ at $x$:

      $$\partial f(x) = \setdef{g \in \reals^n \suchthat f(y) \geq f(x) + g \cdot (y - x) \text{ for all } y \in \reals^n}.$$
properties:
  - |-
    A point $x$ minimizes a [convex function](/dictionary/definitions/convex-function) $f$ if and only if $0 \in \partial f(x)$.
  - |-
    If a [convex function](/dictionary/definitions/convex-function) $f$ is [differentiable](/dictionary/definitions/differentiable) at $x$, then $\partial f(x) = \setdef{\nabla f(x)}$.
---
