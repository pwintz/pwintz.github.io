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
        chord: { at: [-1.5, 1] }
      caption: |-
        The graph of $f(x) = x^2$ (blue) and the segment between two points on the graph (orange).
        Drag the endpoints.
      alt: "The graph of a convex function and a line segment joining two points on it, which is above the graph between them."
  undergraduate:
    text: |-
      Consider a function $f : C \to \reals$ on a [convex set](/dictionary/definitions/convex-set) $C$.
      The function $f$ is _convex_ if, for all $\vect{x}, \vect{y} \in C$ and every $\lambda \in [0, 1]$,

      $$f(\lambda \vect{x} + (1 - \lambda) \vect{y}) \leq \lambda f(\vect{x}) + (1 - \lambda) f(\vect{y}).$$
    figure:
      widget: function-plot
      aspect: 1 / 1
      params:
        x: [-2, 2]
        y: [-0.5, 3.5]
        var: t
        y_var: "f(t)"
        curves:
          - { f: "t^2", label: f }
        chord: { at: [-1.5, 1], lambda: true }
      caption: |-
        The graph of $f(t) = t^2$ (blue), the segment between $(\vect{x}, f(\vect{x}))$ and $(\vect{y}, f(\vect{y}))$ (orange), and $\lambda \vect{x} + (1 - \lambda) \vect{y}$ (green) as $\lambda$ goes from $0$ to $1$ and back.
        Drag the endpoints.
      alt: "The graph of a convex function and a line segment joining two points on it; a point moves back and forth along the segment, and the segment stays on or above the graph."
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
    Every convex function on an open [convex set](/dictionary/definitions/convex-set) in $\reals^n$ is [locally Lipschitz continuous](/dictionary/definitions/locally-lipschitz-continuous), and so [continuous](/dictionary/definitions/continuous).
  - |-
    The sum of two convex functions is convex.
---
Older texts and some economics texts say "concave up" for convex.

### Quasiconvex and Pseudoconvex Functions

Every [sublevel set](/dictionary/definitions/sublevel-set) of a convex function is a [convex set](/dictionary/definitions/convex-set), so every convex function is [quasiconvex](/dictionary/definitions/quasiconvex-function).

Every [differentiable](/dictionary/definitions/differentiable) convex function $f$ on an open [convex set](/dictionary/definitions/convex-set) is [pseudoconvex](/dictionary/definitions/pseudoconvex-function), because if $\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \geq 0$, then

$$f(\vect{y}) \geq f(\vect{x}) + \nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \geq f(\vect{x}).$$
