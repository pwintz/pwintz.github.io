---
title: Degree of a Polynomial
term: degree (of a polynomial)
applies_to: polynomials
levels:
  high-school:
    text: |-
      Consider a [polynomial](/dictionary/definitions/polynomial) in $x$ that is not zero.
      The _degree_ of the polynomial is the largest power of $x$ that appears in the polynomial with a nonzero [coefficient](/dictionary/definitions/coefficient).
      For example, the degree of $3x^4 - x + 2$ is $4$.
  undergraduate:
    text: |-
      Consider a nonzero [polynomial](/dictionary/definitions/polynomial) $p(x) = a_0 + a_1 x + \dots + a_n x^n$.
      The _degree_ of $p$ is

      $$\deg(p) = \max \setdef{k \suchthat a_k \neq 0}.$$
properties:
  - |-
    For nonzero polynomials $p$ and $q$ with real coefficients,

    $$\deg(p q) = \deg(p) + \deg(q).$$
  - |-
    A nonzero polynomial with coefficients in a field has at most as many [roots](/dictionary/definitions/root-of-polynomial) as its degree.
---
The degree of the zero polynomial is left undefined by some authors and defined to be $-\infty$ by others, so that the equation $\deg(p q) = \deg(p) + \deg(q)$ holds for every pair of polynomials.

The word "degree" has other meanings, such as a unit of [angle](/dictionary/definitions/angle-geometric-figure) and the number of edges at a vertex of a graph.
