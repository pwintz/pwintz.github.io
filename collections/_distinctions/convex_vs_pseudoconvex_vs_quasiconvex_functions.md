---
published: false
title: Convex vs. Pseudoconvex vs. Quasiconvex Functions
kind: hierarchy
areas: [analysis]
summary: >
  In optimization, [convex functions](/dictionary/definitions/convex-function) are easy to minimize, because every local [minimizer](/dictionary/definitions/minimizer) of a convex function is a global minimizer.
  Quasiconvexity and pseudoconvexity are weaker conditions that keep part of this guarantee.
  The graph of a convex function lies on or below the segment between every two points on the graph.
  Between every two points on the graph of a [quasiconvex function](/dictionary/definitions/quasiconvex-function), the graph lies on or below the horizontal line through the higher of the two points, so the [sublevel sets](/dictionary/definitions/sublevel-set) of a quasiconvex function are convex.
  A [pseudoconvex function](/dictionary/definitions/pseudoconvex-function) $f$ is [differentiable](/dictionary/definitions/differentiable), and $f(y) \geq f(x)$ whenever the [directional derivative](/dictionary/definitions/directional-derivative) of $f$ at $x$ toward $y$ is nonnegative, so every point where the [gradient](/dictionary/definitions/gradient) of $f$ is zero is a global minimizer.
relation:
  - context: 'For functions that may not be differentiable:'
    relation: 'convex ⊂ quasiconvex'
  - context: 'For differentiable functions:'
    relation: 'convex ⊂ pseudoconvex ⊂ quasiconvex'
terms:
  - convex_function
  - pseudoconvex_function
  - quasiconvex_function
examples:
  - example: x_sq_on_reals
  - example: abs_x
    why: >-
      The function $f(x) = \abs{x}$ is convex, and so quasiconvex, but the definition of a pseudoconvex function applies only to differentiable functions, and $f$ has no derivative at $0$.
      So a convex function is pseudoconvex only if it is also differentiable.
  - example: f_x_eq_minus_e_minus_x_squared
    why: >-
      The function $f(x) = -e^{-x^2}$ is pseudoconvex but not convex.
      The graph of $f$ bends downward for $\abs{x} > 1/\sqrt{2}$, but the only point where $f^{\prime}(x) = 0$, which is $x = 0$, is the global minimizer of $f$.
  - example: f_x_eq_ln_x_on_0_infinity
    why: >-
      The function $\ln x$ on $(0, \infty)$ shows that a pseudoconvex function can even be concave.
      Every differentiable function on an open interval whose derivative is positive at every point, such as $\ln x$, is pseudoconvex.
  - example: x_to_x_cubed
    why: >-
      The function $x \mapsto x^3$ is quasiconvex but not pseudoconvex.
      The tangent line to the graph of $x^3$ at $0$ is flat, but $0$ is not a minimizer of $x^3$.
      For a pseudoconvex function, each point where the tangent line to the graph is flat is a global minimizer.
  - example: step_function
    why: >-
      The step function, $0$ for $x < 0$ and $1$ for $x \geq 0$, is quasiconvex but not continuous, while every convex function on an open interval is continuous and every pseudoconvex function is differentiable.
      Each $x > 0$ is a local minimizer of the step function but not a global minimizer, which is impossible for a convex or pseudoconvex function.
  - example: x_to_sin_x
see_also:
  - convex_set_vs_convex_function
---
## Notes

### Optimality conditions

Consider the problem

$$\text{minimize } f(\vect{x}) \text{ subject to } g_i(\vect{x}) \leq 0 \text{ for } i = 1, \dots, m,$$

where $f$ and $g_1, \dots, g_m$ are [differentiable](/dictionary/definitions/differentiable) functions on $\reals^n$.
If a point $\bar{\vect{x}}$ satisfies the Karush–Kuhn–Tucker conditions, $f$ is pseudoconvex, and each $g_i$ is quasiconvex, then $\bar{\vect{x}}$ is a global [minimizer](/dictionary/definitions/minimizer) of the problem.
The version of this theorem with convex $f$ and convex $g_i$ is a special case.

### Quasiconvex optimization

If $f$ is quasiconvex, then the set of points $\vect{x}$ such that $f(\vect{x}) \leq c$ is convex for each number $c$.
So minimizing a [quasiconvex function](/dictionary/definitions/quasiconvex-function) over a [convex set](/dictionary/definitions/convex-set) can be done by bisection on $c$: for each $c$, deciding whether $f(\vect{x}) \leq c$ for some $\vect{x}$ in the set is a convex feasibility problem.
Local methods, such as gradient descent, can stall on a quasiconvex function, because a point where the [gradient](/dictionary/definitions/gradient) is zero, or a local minimizer, need not be a global minimizer.
