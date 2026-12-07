---
published: false
title: Pseudoconvex Function
term: pseudoconvex function
applies_to: differentiable real-valued functions
synonyms: [pseudo-convex function]
levels:
  high-school:
    text: |-
      Consider a [differentiable](/dictionary/definitions/differentiable) function $f$ on an open interval.
      The function $f$ is _pseudoconvex_ if, for all $x$ and $y$ in the interval such that the tangent line to the graph of $f$ at $x$ is flat or rises toward $y$, the value $f(y)$ is at least $f(x)$:

      $$f^{\prime}(x) (y - x) \geq 0 \implies f(y) \geq f(x).$$
  undergraduate:
    text: |-
      Consider a [differentiable](/dictionary/definitions/differentiable) function $f : C \to \reals$ on an open [convex set](/dictionary/definitions/convex-set) $C$ in $\reals^n$.
      The function $f$ is _pseudoconvex_ if, for all $\vect{x}, \vect{y} \in C$,

      $$\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) \geq 0 \implies f(\vect{y}) \geq f(\vect{x}).$$

      The number $\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x})$ is the [directional derivative](/dictionary/definitions/directional-derivative) of $f$ at $\vect{x}$ in the direction of $\vect{y} - \vect{x}$.
properties:
  - |-
    A [differentiable](/dictionary/definitions/differentiable) function $f : C \to \reals$ is pseudoconvex if and only if, for all $\vect{x}, \vect{y} \in C$,

    $$f(\vect{y}) < f(\vect{x}) \implies \nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) < 0.$$

    So, from each point $\vect{x}$, the function $f$ decreases at first along the segment toward each point where $f$ is smaller than $f(\vect{x})$.
  - |-
    If $f$ is pseudoconvex and $\nabla f(\vect{x}) = \vect{0}$, then $\vect{x}$ is a global [minimizer](/dictionary/definitions/minimizer) of $f$, because $\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x}) = 0$ for every $\vect{y} \in C$.
  - |-
    Every local [minimizer](/dictionary/definitions/minimizer) of a pseudoconvex function is a global minimizer, because the [gradient](/dictionary/definitions/gradient) of a [differentiable](/dictionary/definitions/differentiable) function is $\vect{0}$ at each local minimizer in an [open set](/dictionary/definitions/open-set).
  - |-
    Every [differentiable](/dictionary/definitions/differentiable) [convex function](/dictionary/definitions/convex-function) on an open [convex set](/dictionary/definitions/convex-set) is pseudoconvex.
  - |-
    Every pseudoconvex function is [quasiconvex](/dictionary/definitions/quasiconvex-function).
  - |-
    A [differentiable](/dictionary/definitions/differentiable) function $f$ on an open [convex set](/dictionary/definitions/convex-set) is pseudoconvex if and only if $f$ is quasiconvex and every point $\vect{x}$ such that $\nabla f(\vect{x}) = \vect{0}$ is a global [minimizer](/dictionary/definitions/minimizer) of $f$.
---
Mangasarian studied pseudoconvex functions in his 1965 paper "Pseudo-Convex Functions," where he used them to give conditions under which a point that satisfies the Karush–Kuhn–Tucker conditions of an optimization problem is a global [minimizer](/dictionary/definitions/minimizer).

A function $f$ is _pseudoconcave_ if $-f$ is pseudoconvex.

### Functions without derivatives

The definition above applies only to [differentiable](/dictionary/definitions/differentiable) functions.
Some authors extend it to other functions, such as [locally Lipschitz continuous](/dictionary/definitions/locally-lipschitz-continuous) functions, by replacing $\nabla f(\vect{x}) \cdot (\vect{y} - \vect{x})$ with a generalized directional derivative, such as a [Dini derivative](/dictionary/definitions/dini-derivative) or the [Clarke generalized directional derivative](/dictionary/definitions/clarke-generalized-directional-derivative).

### Pseudoconvex domains

In the theory of several complex variables, a _pseudoconvex_ domain is an [open set](/dictionary/definitions/open-set) in $\complexes^n$ with a property defined by plurisubharmonic functions.
That meaning is different from the pseudoconvex functions on this page.
