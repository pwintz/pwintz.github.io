---
published: false
title: Clarke Generalized Gradient
term: Clarke generalized gradient
applies_to: locally Lipschitz functions
synonyms: [Clarke subdifferential, generalized gradient, '$\partial f(x)$', '$\partial^{\circ} f(x)$', '$\partial_{\mathrm{C}} f(x)$']
levels:
  graduate:
    text: |-
      Consider a [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous) function $f : \reals^n \to \reals$, and let $\Omega$ be a set of [measure zero](/dictionary/definitions/measure-zero) that contains the points where $f$ is not [differentiable](/dictionary/definitions/differentiable).
      The _Clarke generalized gradient_ of $f$ at $x$ is

      $$\partial f(x) = \overline{\operatorname{co}} \setdef{\lim_{k \to \infty} \nabla f(x_k) \suchthat x_k \to x, x_k \notin \Omega}:$$

      the convex hull of all limits of [gradients](/dictionary/definitions/gradient) at nearby points.
properties:
  - |-
    If $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then $\partial f(x) = \setdef{\nabla f(x)}$.
    If $f$ is convex, then $\partial f(x)$ is the [subdifferential](/dictionary/definitions/subdifferential).
  - |-
    The Clarke generalized gradient is the set of vectors whose [inner product](/dictionary/definitions/inner-product) with every direction $v$ is at most the [Clarke generalized directional derivative](/dictionary/definitions/clarke-generalized-directional-derivative) $f^{\circ}(x; v)$:

    $$\partial f(x) = \setdef{\zeta \in \reals^n \suchthat \ip{\zeta}{v} \leq f^{\circ}(x; v) \text{ for every } v \in \reals^n}.$$
  - |-
    The [Clarke generalized directional derivative](/dictionary/definitions/clarke-generalized-directional-derivative) is recovered from the Clarke generalized gradient:

    $$f^{\circ}(x; v) = \max_{\zeta \in \partial f(x)} \ip{\zeta}{v}.$$
  - |-
    The set $\partial f(x)$ is nonempty, [convex](/dictionary/definitions/convex-set), and [compact](/dictionary/definitions/compact).
  - |-
    If $x$ is a local [minimizer](/dictionary/definitions/minimizer) of $f$, then $0 \in \partial f(x)$.
---
