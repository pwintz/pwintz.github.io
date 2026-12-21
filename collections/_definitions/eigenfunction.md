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
        choice_label: '<i>f</i>(<i>x</i>) ='
        choices:
          - label: 'e<sup><i>x</i>/2</sup>'
            y: [-0.5, 4.5]
            curves:
              - { f: "exp(x/2)", color: 0, key: 'f(x) = e^{x/2}' }
              - { f: "exp(x/2)/2", color: 1, key: 'f^{\prime}(x) = \tfrac{1}{2} e^{x/2} = \tfrac{1}{2} f(x)' }
            probe:
              at: 1
              values:
                - { curve: 0, tex: 'f(x)' }
                - { curve: 1, tex: 'f^{\prime}(x)' }
                - { f: "1/2", tex: 'f^{\prime}(x)/f(x)', suffix: '= \lambda' }
          - label: 'e<sup>−<i>x</i></sup>'
            y: [-4.5, 4.5]
            curves:
              - { f: "exp(-x)", color: 0, key: 'f(x) = e^{-x}' }
              - { f: "-exp(-x)", color: 1, key: 'f^{\prime}(x) = -e^{-x} = -f(x)' }
            probe:
              at: 1
              values:
                - { curve: 0, tex: 'f(x)' }
                - { curve: 1, tex: 'f^{\prime}(x)' }
                - { f: "-1", tex: 'f^{\prime}(x)/f(x)', suffix: '= \lambda' }
          - label: 'sin <i>x</i>'
            y: [-1.6, 1.6]
            curves:
              - { f: "sin(x)", color: 0, key: 'f(x) = \sin x' }
              - { f: "cos(x)", color: 1, key: 'f^{\prime}(x) = \cos x' }
            probe:
              at: 1
              values:
                - { curve: 0, tex: 'f(x)' }
                - { curve: 1, tex: 'f^{\prime}(x)' }
                - { f: "cos(x)/sin(x)", tex: 'f^{\prime}(x)/f(x)' }
          - label: '<i>x</i>²'
            y: [-6.5, 9.5]
            curves:
              - { f: "x^2", color: 0, key: 'f(x) = x^2' }
              - { f: "2 x", color: 1, key: 'f^{\prime}(x) = 2x' }
            probe:
              at: 1
              values:
                - { curve: 0, tex: 'f(x)' }
                - { curve: 1, tex: 'f^{\prime}(x)' }
                - { f: "2/x", tex: 'f^{\prime}(x)/f(x)' }
      alt: "A function f, its derivative f′, and a number x that the reader drags along the horizontal axis, with f(x), f′(x), and their ratio worked out. The reader chooses f. For e^(x/2) and for e^(−x), the ratio f′(x)/f(x) is the same at every x, 1/2 and −1, so f′ = λf and f is an eigenfunction of the derivative with the eigenvalue λ. For sin x and for x², the ratio changes with x (and is undefined where f(x) = 0), so no number λ works, and f is not an eigenfunction."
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
