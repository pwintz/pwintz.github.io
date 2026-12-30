---
published: false
title: Sum of Squares (Polynomials)
term: sum of squares (polynomials)
applies_to: polynomials
synonyms: [SOS, sum-of-squares polynomial, SOS polynomial]
levels:
  high-school:
    context: polynomials in one variable
    text: |-
      Consider a [polynomial](/dictionary/definitions/polynomial) $p$ in $x$ with [real](/dictionary/definitions/real-number) [coefficients](/dictionary/definitions/coefficient).
      The polynomial $p$ is called a _sum of squares_ if there are polynomials $q_1, \dots, q_m$ in $x$ with real coefficients such that

      $$p(x) = q_1(x)^2 + q_2(x)^2 + \dots + q_m(x)^2.$$

      For example, the polynomial [$x^2 + 2x + 2$](/dictionary/examples/x-squared-plus-2x-plus-2) is a sum of squares, because $x^2 + 2x + 2 = (x + 1)^2 + 1^2$.
  undergraduate:
    context: polynomials in several variables
    text: |-
      Consider a [polynomial](/dictionary/definitions/polynomial) $p$ in the [variables](/dictionary/definitions/variable) $x_1, \dots, x_n$ with [real](/dictionary/definitions/real-number) [coefficients](/dictionary/definitions/coefficient).
      The polynomial $p$ is called a _sum of squares_ if there are polynomials $q_1, \dots, q_m$ in $x_1, \dots, x_n$ with real coefficients such that, for every $\vect{x} \in \reals^n$,

      $$p(\vect{x}) = q_1(\vect{x})^2 + q_2(\vect{x})^2 + \dots + q_m(\vect{x})^2.$$
properties:
  - |-
    If $p$ is a sum of squares, then $p(\vect{x}) \geq 0$ for every $\vect{x} \in \reals^n$.
  - |-
    A [polynomial](/dictionary/definitions/polynomial) $p$ in one [variable](/dictionary/definitions/variable) is a sum of squares if and only if $p(x) \geq 0$ for every $x \in \reals$.
  - |-
    A [polynomial](/dictionary/definitions/polynomial) in two or more [variables](/dictionary/definitions/variable) can be nonnegative at every point without being a sum of squares.
  - |-
    A [polynomial](/dictionary/definitions/polynomial) $p$ of [degree](/dictionary/definitions/degree-of-polynomial) $2d$ is a sum of squares if and only if there is a [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) matrix $Q$ such that

    $$p(\vect{x}) = \vect{z}(\vect{x})\trans Q \, \vect{z}(\vect{x}),$$

    where $\vect{z}(\vect{x})$ is the vector of all products of powers of $x_1, \dots, x_n$ of degree at most $d$.
  - |-
    The [degree](/dictionary/definitions/degree-of-polynomial) of every nonzero sum of squares is even.
  - |-
    If $p$ and $q$ are sums of squares, then $p + q$ and $p q$ are sums of squares.
---
### Nonnegative polynomials that are not sums of squares

Being a sum of squares is a stronger condition than being nonnegative at every point.
As explained in [Parrilo's thesis (2004)](https://doi.org/10.7907/2K6Y-CH43), the two conditions are equivalent for [polynomials](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) $2d$ in $n$ [variables](/dictionary/definitions/variable) in exactly three cases:

- one variable ($n = 1$),
- degree two ($2d = 2$), and
- degree four in two variables ($2d = 4$ and $n = 2$).

<!-- TODO: Add a verified reference: Hilbert, "Ueber die Darstellung definiter Formen als Summe von Formenquadraten" (1888), https://doi.org/10.1007/BF01443605.
Hilbert proved in 1888 that these are the only cases. -->

See [this example](/dictionary/examples/the-motzkin-polynomial), a polynomial of degree six in two variables that is nonnegative but is not a sum of squares.

Every polynomial that is nonnegative at every point is a sum of squares of [rational functions](/dictionary/definitions/rational-function), which answers _Hilbert's 17th problem_.

### Computing a sum of squares

The equation $p(\vect{x}) = \vect{z}(\vect{x})\trans Q \, \vect{z}(\vect{x})$ is a set of linear equations in the entries of $Q$, one for each coefficient of $p$, so finding a [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) matrix $Q$ that satisfies the equation is a [semidefinite program](/dictionary/definitions/linear-matrix-inequality#semidefinite-programs).
If $Q$ is found, then a factorization $Q = B\trans B$ gives the squares, because $p(\vect{x}) = \norm{B \vect{z}(\vect{x})}^2$.
See [this example](/dictionary/examples/x-4-minus-x-2-y-2-plus-y-4).

In contrast, deciding whether a polynomial is nonnegative at every point is NP-hard, even for polynomials of degree four, so the condition "$p$ is nonnegative" is often replaced with the stronger condition "$p$ is a sum of squares."
An [optimization problem](/dictionary/definitions/optimization-problem) whose constraints require polynomials to be sums of squares is called a _sum-of-squares program_.
See [Sums-of-Squares Programming: Introduction](/research/intro-to-SOS/).

### Uses in control theory

If a system $\dot{\vect{x}} = f(\vect{x})$ has a polynomial $f$, then a polynomial [Lyapunov function](/dictionary/definitions/lyapunov-function) $V$ can be found by requiring, for example, that $V(\vect{x}) - \varepsilon \norm{\vect{x}}^2$ and $-\nabla V(\vect{x}) \cdot f(\vect{x})$ are sums of squares, where $\varepsilon > 0$.
[Barrier certificates](/dictionary/definitions/barrier-certificate) are found in the same way.
For conditions that must hold only on a set, such as $p(\vect{x}) \geq 0$ for every $\vect{x}$ in the unit [ball](/dictionary/definitions/ball), the sums of squares are combined as in the [Positivstellensatz](/dictionary/definitions/positivstellensatz).

### Sums of squares in statistics

In statistics, a _sum of squares_ is a sum of squared numbers, not a kind of polynomial.
For example, [linear regression](/dictionary/definitions/linear-regression) minimizes the sum of the squared [errors](/dictionary/definitions/error).
