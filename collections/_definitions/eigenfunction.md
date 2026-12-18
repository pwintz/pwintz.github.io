---
title: Eigenfunction
term: eigenfunction
applies_to: linear operators on spaces of functions
levels:
  undergraduate:
    text: |-
      Consider a [linear map](/dictionary/definitions/linear-map) $L$ that acts on functions, such as the [derivative](/dictionary/definitions/ordinary-derivative) $f \mapsto f^{\prime}$.
      An _eigenfunction_ of $L$ is a function $f$, other than the zero function, such that

      $$L f = \lambda f$$

      for some number $\lambda$, called the [eigenvalue](/dictionary/definitions/eigenvalue) of $f$.
    caveat: >-
      Whether a function is an eigenfunction of $L$ depends on the domain of $L$, including its boundary conditions.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-3, 3]
        y: [-0.5, 4.5]
        curves:
          - { f: "exp(x/2)", color: 0, key: 'f(x) = e^{x/2}' }
          - { f: "exp(x/2)/2", color: 1, key: 'f^{\prime}(x) = (1/2) e^{x/2} = (1/2) f(x)' }
      alt: "The function f(x) = e^(x/2) and its derivative f′(x) = (1/2) e^(x/2), which is half of f at every x: f is an eigenfunction of the derivative with the eigenvalue 1/2."
properties:
  - |-
    Every nonzero multiple of an eigenfunction is an eigenfunction with the same [eigenvalue](/dictionary/definitions/eigenvalue).
  - |-
    Eigenfunctions of a [self-adjoint](/dictionary/definitions/adjoint) [operator](/dictionary/definitions/operator) for different [eigenvalues](/dictionary/definitions/eigenvalue) are [orthogonal](/dictionary/definitions/orthogonal-vectors).
---
An eigenfunction is an [eigenvector](/dictionary/definitions/eigenvector) of a [linear map](/dictionary/definitions/linear-map) on a [vector space](/dictionary/definitions/vector-space) of functions.
The word "eigenfunction" is used when the vectors are functions, usually in [infinite-dimensional](/dictionary/definitions/dimension-vector-space) spaces, and the linear map is a [differential operator](/dictionary/definitions/operator) or an integral operator.

### Eigenfunction expansions

Separation of variables solves [linear partial differential equations](/dictionary/definitions/linear-pde), such as the heat equation, by writing the solution as a sum of eigenfunctions of the spatial part of the equation.
The [Fourier series](/dictionary/definitions/fourier-series) of a function on $[0, 2 \pi]$ is its expansion in the eigenfunctions $e^{i n x}$ of $f \mapsto f^{\prime\prime}$ with [periodic](/dictionary/definitions/periodic) boundary conditions.
