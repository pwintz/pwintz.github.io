---
title: Quasiconvex Function
term: quasiconvex function
applies_to: real-valued functions
synonyms: [quasi-convex function]
levels:
  high-school:
    text: |-
      Consider a function $f$ from an interval to $\reals$.
      The function $f$ is _quasiconvex_ if, for every two points on the graph of $f$, the part of the graph between the two points lies on or below the horizontal [line](/dictionary/definitions/line) through the higher of the two points.
    figure:
      widget: function-plot
      params:
        x: [-2, 4.5]
        y: [-0.5, 2.5]
        curves:
          - { f: "sqrt(abs(x))", label: f }
        segments:
          - { from: [-1, 1.7320508], to: [3, 1.7320508], color: 1, dash: true }
        points:
          - { at: [-1, 1], color: 1 }
          - { at: [3, 1.7320508], color: 1 }
      caption: |-
        The graph of $f(x) = \sqrt{\abs{x}}$ (blue), two points on the graph (dots), and the horizontal line through the higher of the two points (dashed).
      alt: "The graph of a quasiconvex function that is not convex, with a corner at its minimum at the origin, the points on it at x = -1 and x = 3, and the height of the higher point, which the graph stays below between them."
  # TODO: Add a figure to the undergraduate version.
  undergraduate:
    text: |-
      Consider a function $f : C \to \reals$ on a [convex set](/dictionary/definitions/convex-set) $C$.
      The function $f$ is _quasiconvex_ if, for every $c \in \reals$, the [sublevel set](/dictionary/definitions/sublevel-set)

      $$\setdef{\vect{x} \in C \suchthat f(\vect{x}) \leq c}$$

      is a convex set.
properties:
  - |-
    A function $f : C \to \reals$ is quasiconvex if and only if, for all $\vect{x}, \vect{y} \in C$ and every $\lambda \in [0, 1]$,

    $$f(\lambda \vect{x} + (1 - \lambda) \vect{y}) \leq \max\setdef{f(\vect{x}), f(\vect{y})}.$$
  - |-
    Every [convex function](/dictionary/definitions/convex-function) is quasiconvex, because every [sublevel set](/dictionary/definitions/sublevel-set) of a convex function is a [convex set](/dictionary/definitions/convex-set).
  - |-
    Every [pseudoconvex function](/dictionary/definitions/pseudoconvex-function) is quasiconvex.
  - |-
    A [continuous](/dictionary/definitions/continuous) function $f$ on an interval $I$ is quasiconvex if and only if at least one of the following holds:

    1. $f$ is nondecreasing,
    2. $f$ is nonincreasing, or
    3. there is a point $c \in I$ such that $f$ is nonincreasing on the part of $I$ to the left of $c$ and nondecreasing on the part of $I$ to the right of $c$.
  # TODO: I need to double check this. It looks like the condition for pseudoconvexity.
#   - |-
#     A [differentiable](/dictionary/definitions/differentiable) function $f$ on an open [convex set](/dictionary/definitions/convex-set) $C$ in $\reals^n$ is quasiconvex if and only if, for all $\vect{x}, \vect{y} \in C$,
# 
#     $$f(\vect{y}) \leq f(\vect{x}) \implies \nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \leq 0.$$
  - |-
    Every strict local minimizer of a quasiconvex function is the unique global [minimizer](/dictionary/definitions/minimizer) of the function.
  - |-
    The pointwise maximum of two quasiconvex functions $f$ and $g$ is quasiconvex, because each [sublevel set](/dictionary/definitions/sublevel-set) of $\vect{x} \mapsto \max\setdef{f(\vect{x}), g(\vect{x})}$ is the [intersection](/dictionary/definitions/set-intersection) of a sublevel set of $f$ and a sublevel set of $g$.
  - |-
    The sum of two quasiconvex functions need not be quasiconvex, unlike the sum of two [convex functions](/dictionary/definitions/convex-function).
---
A function $f$ is _quasiconcave_ if $-f$ is quasiconvex, and _quasilinear_ if $f$ is both quasiconvex and quasiconcave.

### Strictly quasiconvex functions

Authors disagree on what "strictly quasiconvex" means.
Both meanings ask for the strict inequality

$$f(\lambda \vect{x} + (1 - \lambda) \vect{y}) < \max\setdef{f(\vect{x}), f(\vect{y})} \quad \text{for every } \lambda \in (0, 1),$$

but for different pairs of points.
Many authors ask for the strict inequality for all $\vect{x} \neq \vect{y}$.
Others, such as Bazaraa, Sherali, and Shetty in _Nonlinear Programming_, ask for the strict inequality only for $\vect{x}$ and $\vect{y}$ such that $f(\vect{x}) \neq f(\vect{y})$, and call the stronger condition _strongly quasiconvex_.
The weaker condition is also called _semistrictly quasiconvex_.
