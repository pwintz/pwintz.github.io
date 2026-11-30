---
published: false
title: Clarke Generalized Directional Derivative
term: Clarke generalized directional derivative
applies_to: locally Lipschitz functions
synonyms: [Clarke directional derivative, generalized directional derivative, '$f^{\circ}(x; v)$']
levels:
  graduate:
    context: nonsmooth analysis (Clarke)
    text: |-
      Consider a [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous) function $f : \reals^n \to \reals$, a point $x \in \reals^n$, and a direction $v \in \reals^n$.
      The _Clarke generalized directional derivative_ of $f$ at $x$ in the direction $v$ is

      $$f^{\circ}(x; v) = \limsup_{y \to x,\ t \downarrow 0} \frac{f(y + t v) - f(y)}{t}.$$

      Unlike the [directional derivative](/dictionary/definitions/directional-derivative), the base point $y$ of the difference quotient varies near $x$.
properties:
  - |-
    If $f$ has Lipschitz constant $L$ near $x$, then $f^{\circ}(x; v)$ is finite, and $\abs{f^{\circ}(x; v)} \leq L \norm{v}$.
  - |-
    The function $v \mapsto f^{\circ}(x; v)$ is positively homogeneous and subadditive, so it is a [convex function](/dictionary/definitions/convex-function).
  - |-
    The Clarke generalized directional derivative is the support function of the [Clarke generalized gradient](/dictionary/definitions/clarke-generalized-gradient):

    $$f^{\circ}(x; v) = \max_{\zeta \in \partial f(x)} \ip{\zeta}{v}.$$
  - |-
    The Clarke generalized directional derivative is at least the upper [Dini derivative](/dictionary/definitions/dini-derivative) in the direction $v$:

    $$f^{\circ}(x; v) \geq \limsup_{t \downarrow 0} \frac{f(x + t v) - f(x)}{t}.$$
  - |-
    If $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then $f^{\circ}(x; v) = \ip{\nabla f(x)}{v}$.
---
A function $f$ is called _Clarke regular_ at $x$ if, for every direction $v$, the [directional derivative](/dictionary/definitions/directional-derivative) of $f$ at $x$ in the direction $v$ exists and equals $f^{\circ}(x; v)$.
[Convex functions](/dictionary/definitions/convex-function) and [continuously differentiable](/dictionary/definitions/continuously-differentiable) functions are Clarke regular.

Clarke writes $f^{\circ}(x; v)$, and some authors write $f^{\circ}(x, v)$ or $\overline{D}_C f(x, v)$.
