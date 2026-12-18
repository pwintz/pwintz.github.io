---
published: false
title: Riemannian Metric
term: Riemannian metric
applies_to: smooth manifolds
synonyms: [metric tensor]
levels:
  graduate:
    text: |-
      Consider a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$.
      A _Riemannian metric_ on $M$ is a choice of an [inner product](/dictionary/definitions/inner-product) $g_{\vect{x}}$ on the [tangent space](/dictionary/definitions/tangent-space) $T_{\vect{x}} M$ at each point $\vect{x}$ of $M$ such that $g_{\vect{x}}(X(\vect{x}), Y(\vect{x}))$ is a smooth function of $\vect{x}$ for all smooth [vector fields](/dictionary/definitions/vector-field) $X$ and $Y$.
      In coordinates on an [open set](/dictionary/definitions/open-set) of $\reals^n$, a Riemannian metric is a smooth function $\vect{x} \mapsto P(\vect{x})$ whose values are [symmetric](/dictionary/definitions/symmetric-matrix), [positive definite](/dictionary/definitions/positive-definite-matrix) $n \times n$ matrices, with

      $$g_{\vect{x}}(\vect{v}, \vect{w}) = \vect{v}\trans P(\vect{x}) \vect{w}.$$
properties:
  - |-
    A Riemannian metric is a smooth, symmetric, [positive definite](/dictionary/definitions/positive-definite-matrix) covariant $2$-[tensor](/dictionary/definitions/tensor) field.
  - |-
    Every smooth [manifold](/dictionary/definitions/manifold) has a Riemannian metric.
  - |-
    A Riemannian metric defines the length of a smooth curve $\gamma : [a, b] \to M$ as $\int_a^b \sqrt{g_{\gamma(t)}(\gamma^{\prime}(t), \gamma^{\prime}(t))} \dt$, and the distance between two points as the [infimum](/dictionary/definitions/infimum) of the lengths of the curves that join them.
  - |-
    A Riemannian metric determines a unique [covariant derivative](/dictionary/definitions/covariant-derivative) that is symmetric and preserves the metric, called the Levi-Civita connection.
---
### Metric and metric

A Riemannian metric is not a metric in the sense of a distance function, but it determines one, the [geodesic distance](/dictionary/definitions/geodesic-distance), through the lengths of curves.
The Riemannian metric measures lengths of and angles between tangent vectors at each point, and the distance comes from adding up those lengths along curves.

### Riemannian metrics in control

Riemannian metrics appear in control in [contraction](/dictionary/definitions/contraction-map) analysis, where a [contracting system](/dictionary/definitions/contracting-system) shrinks the distance between solutions measured by a Riemannian metric, and in observer design, where an observer converges if the measurements decrease a Riemannian distance between the estimate and the state.
