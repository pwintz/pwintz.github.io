---
title: Complex Number
term: complex number
applies_to: numbers
synonyms: ['$a + b i$', '$\complexes$']
levels:
  high-school:
    text: |-
      A _complex number_ is a number of the form

      $$z = a + b i,$$

      where $a$ and $b$ are [real numbers](/dictionary/definitions/real-number) and $i$ is the [imaginary unit](/dictionary/definitions/imaginary-unit), which satisfies $i^2 = -1$.

      The number $a$ is the _real part_ of $z$, and the number $b$ is the _imaginary part_ of $z$.
    figure:
      widget: complex-point
      params:
        z: [3, 2]
        polar: false
        arrows: true
      caption: |-
        A complex number $z = a + b i$ as a point of the complex plane, with its real part $a$ and imaginary part $b$. Drag $z$.
  undergraduate:
    text: |-
      A _complex number_ is an ordered pair $(a, b)$ of [real numbers](/dictionary/definitions/real-number).
      The set $\complexes$ of complex numbers has the addition $(a, b) + (c, d) = (a + c, b + d)$ and the multiplication

      $$(a, b)(c, d) = (ac - bd, \; ad + bc).$$

      Writing $i = (0, 1)$ and identifying each real number $a$ with $(a, 0)$, each complex number $(a, b)$ is equal to $a + b i$.
    figure:
      widget: complex-point
      params:
        z: [3, 2]
        polar: false
        arrows: true
      caption: |-
        A complex number $z = a + b i$ as a point of the complex plane, with its real part $a$ and imaginary part $b$. Drag $z$.
properties:
  - |-
    The complex numbers form a field: multiplication is [commutative](/dictionary/definitions/commutative), and every nonzero complex number has a multiplicative inverse.
  - |-
    Every nonconstant [polynomial](/dictionary/definitions/polynomial) with complex coefficients has a complex root (the fundamental theorem of algebra).
  - |-
    In the complex plane, multiplying by a complex number $z$ with $\abs{z} = 1$ rotates the plane about $0$ by the angle of $z$.
---
