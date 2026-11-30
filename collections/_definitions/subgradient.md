---
published: false
title: Subgradient
term: subgradient
applies_to: convex functions
levels:
  undergraduate:
    context: convex functions
    text: |-
      Consider a [convex function](/dictionary/definitions/convex-function) $f : \reals^n \to \reals$ and a point $x$.
      A [vector](/dictionary/definitions/vector) $g$ is a _subgradient_ of $f$ at $x$ if

      $$f(y) \geq f(x) + g \cdot (y - x) \quad \text{for all } y \in \reals^n.$$

      So the plane through $(x, f(x))$ with slope $g$ lies below the graph of $f$.
properties:
  - |-
    If $f$ is [differentiable](/dictionary/definitions/differentiable) at $x$, then the gradient $\nabla f(x)$ is the only subgradient of $f$ at $x$.
  - |-
    At a point where $f$ is not differentiable, such as a corner of its graph, $f$ can have many subgradients, and they form a closed [convex set](/dictionary/definitions/convex-set).
  - |-
    The set of all subgradients of $f$ at $x$ is the [subdifferential](/dictionary/definitions/subdifferential) $\partial f(x)$.
  - |-
    A point $x$ minimizes $f$ exactly when $0$ is a subgradient of $f$ at $x$.
---
