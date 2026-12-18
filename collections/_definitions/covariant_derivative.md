---
published: false
title: Covariant Derivative
term: covariant derivative
applies_to: vector fields on manifolds
synonyms: [affine connection, connection, '$\nabla_X Y$']
levels:
  graduate:
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$ and the smooth [vector fields](/dictionary/definitions/vector-field) on $M$.
      A _covariant derivative_ on $M$ is a rule $\nabla$ that assigns to each pair of vector fields $X$ and $Y$ a vector field $\nabla_X Y$, the derivative of $Y$ in the direction of $X$, such that, for all vector fields $X$, $Y$, $Z$, all smooth functions $f$, and all [real numbers](/dictionary/definitions/real-number) $a$ and $b$,

      1. $\nabla_{f X + Z} Y = f \nabla_X Y + \nabla_Z Y$,
      2. $\nabla_X (a Y + b Z) = a \nabla_X Y + b \nabla_X Z$, and
      3. $\nabla_X (f Y) = (X f) Y + f \nabla_X Y$,

      where $X f$ is the derivative of $f$ in the direction of $X$.
properties:
  - |-
    In coordinates, a covariant derivative is determined by its Christoffel symbols $\Gamma_{i j}^{k}$, with

    $$\nabla_X Y = \sum_{k} \left( X(Y^k) + \sum_{i, j} \Gamma_{i j}^{k} X^i Y^j \right) \frac{\partial}{\partial x_k}.$$
  - |-
    Every [Riemannian metric](/dictionary/definitions/riemannian-metric) has exactly one covariant derivative, the _Levi-Civita connection_, that is torsion-free, $\nabla_X Y - \nabla_Y X = [X, Y]$, and preserves the metric.
  - |-
    The value of $\nabla_X Y$ at a point $\vect{x}$ depends only on $X(\vect{x})$ and on the values of $Y$ along a curve through $\vect{x}$ with [velocity](/dictionary/definitions/velocity) $X(\vect{x})$.
---
### Why a covariant derivative is needed

On $\reals^n$, the derivative of a [vector field](/dictionary/definitions/vector-field) $Y$ in the direction $\vect{v}$ is the [directional derivative](/dictionary/definitions/directional-derivative) of its components.
On a curved [manifold](/dictionary/definitions/manifold), vectors at different points lie in different [tangent spaces](/dictionary/definitions/tangent-space), so they cannot be subtracted, and the components depend on the coordinates.
A covariant derivative supplies a way to compare nearby tangent vectors, so that the result is a vector field, which does not depend on the coordinates.
On $\reals^n$ with the Euclidean metric, the Christoffel symbols are $0$, and the covariant derivative is the directional derivative of the components.

### Covariant derivative and Lie derivative

The [Lie derivative](/dictionary/definitions/lie-derivative) $L_X Y = [X, Y]$ also [differentiates](/dictionary/definitions/differentiate) $Y$ along $X$, but it depends on $X$ near the point, not only at the point, and it needs no extra structure on $M$.
The covariant derivative depends only on $X$ at the point, but it requires the choice of a connection, such as the one given by a [Riemannian metric](/dictionary/definitions/riemannian-metric).

### Geodesics

A curve $\gamma$ whose [velocity](/dictionary/definitions/velocity) does not change along itself, $\nabla_{\gamma^{\prime}} \gamma^{\prime} = 0$, is a _geodesic_, the generalization of a [straight line](/dictionary/definitions/line), and locally the shortest path between its points for the Levi-Civita connection.
