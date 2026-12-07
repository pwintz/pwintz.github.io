---
published: false
title: Convex Function
term: convex function
applies_to: real-valued functions
levels:
  high-school:
    text: |-
      Consider a function $f$ from an interval to $\reals$.
      The function $f$ is _convex_ if the segment between every two points on its graph lies on or above the graph.
    figure:
      widget: function-plot
      params:
        x: [-2, 2]
        y: [-0.5, 3.5]
        curves:
          - { f: "x^2", label: f }
        segments:
          - { from: [-1.5, 2.25], to: [0.5, 0.25], color: 1 }
        points:
          - { at: [-1.5, 2.25], color: 1 }
          - { at: [0.5, 0.25], color: 1 }
      caption: |-
        The graph of $f(x) = x^2$ (blue) and the segment between two points on the graph (orange).
      alt: "An upward-opening parabola and a straight segment joining two of its points, lying above the parabola between them."
  undergraduate:
    text: |-
      Consider a function $f : C \to \reals$ on a [convex set](/dictionary/definitions/convex-set) $C$.
      The function $f$ is _convex_ if, for all $\vect{x}, \vect{y} \in C$ and every $\lambda \in [0, 1]$,

      $$f(\lambda \vect{x} + (1 - \lambda) \vect{y}) \leq \lambda f(\vect{x}) + (1 - \lambda) f(\vect{y}).$$
properties:
  - |-
    A twice-differentiable function of one variable is convex if and only if $f^{\prime\prime}(x) \geq 0$ for all $x$.
  - |-
    A twice-differentiable function $f$ on an open [convex set](/dictionary/definitions/convex-set) in $\reals^n$ is convex if and only if its Hessian matrix $\nabla^2 f(\vect{x})$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) at every $\vect{x}$.
  - |-
    A [differentiable](/dictionary/definitions/differentiable) function $f$ on an open [convex set](/dictionary/definitions/convex-set) $C$ in $\reals^n$ is convex if and only if the graph of $f$ lies on or above each of its tangent planes:

    $$f(\vect{y}) \geq f(\vect{x}) + \nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \quad \text{for all } \vect{x}, \vect{y} \in C.$$
  - |-
    A function $f : C \to \reals$ is convex if and only if the set of points on or above its graph, called the _epigraph_ of $f$, is a [convex set](/dictionary/definitions/convex-set):

    $$\operatorname{epi} f = \setdef{(\vect{x}, t) \in C \times \reals \suchthat t \geq f(\vect{x})}.$$
  - |-
    For a convex function, every local minimizer is a global [minimizer](/dictionary/definitions/minimizer).
  - |-
    Every [sublevel set](/dictionary/definitions/sublevel-set) of a convex function is a [convex set](/dictionary/definitions/convex-set), so every convex function is [quasiconvex](/dictionary/definitions/quasiconvex-function).
  - |-
    Every [differentiable](/dictionary/definitions/differentiable) convex function $f$ on an open [convex set](/dictionary/definitions/convex-set) is [pseudoconvex](/dictionary/definitions/pseudoconvex-function), because if $\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \geq 0$, then

    $$f(\vect{y}) \geq f(\vect{x}) + \nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \geq f(\vect{x}).$$
  - |-
    Every convex function on an open [convex set](/dictionary/definitions/convex-set) in $\reals^n$ is [locally Lipschitz continuous](/dictionary/definitions/locally-lipschitz-continuous), and so [continuous](/dictionary/definitions/continuous).
  - |-
    The sum of two convex functions is convex.
---
Older texts and some economics texts say "concave up" for convex.
