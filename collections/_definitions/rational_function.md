---
published: false
title: Rational Function
term: rational function
applies_to: functions
levels:
  high-school:
    text: |-
      A _rational function_ is a function that is given by a fraction of two [polynomials](/dictionary/definitions/polynomial):

      $$f(x) = \frac{p(x)}{q(x)},$$

      where $q$ is not the zero polynomial.
      The function $f$ is defined at every $x$ such that $q(x) \neq 0$.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-4, 6]
        y: [-4, 8]
        curves:
          - { f: "(x + 1)/(x - 1)", to: 0.995, color: 0, key: 'f(x) = (x + 1)/(x - 1)' }
          - { f: "(x + 1)/(x - 1)", from: 1.005, same: true }
        segments:
          - { from: [1, -4], to: [1, 8], color: 6, dash: true, key: 'x = 1, \text{ where } q(x) = 0' }
      alt: "The graph of the rational function f(x) = (x + 1)/(x − 1), in two pieces on either side of the line x = 1, where the denominator is 0 and f is not defined."
  undergraduate:
    text: |-
      A _rational function_ is a function $f$ of a [real](/dictionary/definitions/real-number) or [complex](/dictionary/definitions/complex-number) [variable](/dictionary/definitions/variable) that can be written as

      $$f(x) = \frac{p(x)}{q(x)},$$

      where $p$ and $q$ are [polynomials](/dictionary/definitions/polynomial) and $q$ is not the zero polynomial.
properties:
  - |-
    Sums, products, and quotients of rational functions are rational functions.
  - |-
    Every rational function can be written in lowest terms, as $p / q$ such that $p$ and $q$ have no common [root](/dictionary/definitions/root-of-polynomial).
  - |-
    A rational function in lowest terms has a vertical asymptote, or a [pole](/dictionary/definitions/pole), at each root of its denominator.
  - |-
    Every rational function is a [polynomial](/dictionary/definitions/polynomial) plus a sum of partial fractions $c / (x - a)^k$.
---
### Removable points

The rule $p(x) / q(x)$ defines $f$ only where $q(x) \neq 0$, but a common factor of $p$ and $q$ can make a gap removable.
See [this example](/dictionary/examples/the-expression-x-squared-minus-1-over-x-minus-1), which equals $x + 1$ except at $x = 1$.
In algebra, rational functions are often treated as formal fractions, with $(x^2 - 1)/(x - 1)$ and $x + 1$ counted as the same rational function.

### Transfer functions

The [transfer function](/dictionary/definitions/transfer-function) of a [linear](/dictionary/definitions/linear-system), [time-invariant](/dictionary/definitions/time-invariant) system with finitely many states is a rational function of $s$.
A [time delay](/dictionary/definitions/time-delay-system) adds the factor $e^{-s T}$, which is not rational.

### Not "rational-valued"

A rational function need not take [rational](/dictionary/definitions/rational-number) values: $1/(x^2 + 1)$ at $x = \sqrt{2}$ is $1/3$, but at $x = \pi$ it is irrational.
The name comes from the fraction of [polynomials](/dictionary/definitions/polynomial), as a [rational number](/dictionary/definitions/rational-number) is a fraction of [integers](/dictionary/definitions/integer).
