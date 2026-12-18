---
published: false
title: Homogeneous Polynomial
term: homogeneous polynomial
applies_to: polynomials in several variables
synonyms: [form, algebraic form]
levels:
  high-school:
    text: |-
      A _homogeneous polynomial_ is a [polynomial](/dictionary/definitions/polynomial) whose terms all have the same [degree](/dictionary/definitions/degree-of-polynomial).
      The degree of a term is the sum of the exponents of its [variables](/dictionary/definitions/variable).
      For example, every term of $x^2 + 3 x y - y^2$ has degree $2$, so $x^2 + 3 x y - y^2$ is homogeneous, but $x^2 + y$ is not.
  undergraduate:
    text: |-
      Consider a [polynomial](/dictionary/definitions/polynomial) $p$ in the [variables](/dictionary/definitions/variable) $x_1, \dots, x_n$ and a nonnegative [integer](/dictionary/definitions/integer) $d$.
      The polynomial $p$ is called _homogeneous_ of [degree](/dictionary/definitions/degree-of-polynomial) $d$ if each of its terms $c \, x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}$ with $c \neq 0$ has the total degree

      $$k_1 + k_2 + \dots + k_n = d.$$
properties:
  - |-
    A [polynomial](/dictionary/definitions/polynomial) $p$ in $n$ [variables](/dictionary/definitions/variable) is homogeneous of [degree](/dictionary/definitions/degree-of-polynomial) $d$ if and only if, for every number $t$ and every $\vect{x}$,

    $$p(t \vect{x}) = t^d p(\vect{x}).$$
  - |-
    Euler's theorem: if $p$ is homogeneous of [degree](/dictionary/definitions/degree-of-polynomial) $d$, then

    $$\sum_{i = 1}^{n} x_i \frac{\partial p}{\partial x_i} = d \, p.$$
  - |-
    The product of homogeneous polynomials of [degrees](/dictionary/definitions/degree-of-polynomial) $d$ and $e$ is homogeneous of degree $d + e$.
  - |-
    Every [polynomial](/dictionary/definitions/polynomial) is, in exactly one way, a sum of homogeneous polynomials of different [degrees](/dictionary/definitions/degree-of-polynomial).
---
### Forms

A homogeneous polynomial is also called a _form_ or an [_algebraic form_](/dictionary/definitions/algebraic-form).
Forms of [degree](/dictionary/definitions/degree-of-polynomial) $1$, $2$, and $3$ are called _linear forms_, _quadratic forms_, and _cubic forms_.
Every quadratic form in $\vect{x} = (x_1, \dots, x_n)$ can be written as $\vect{x}\trans A \vect{x}$ for a [symmetric matrix](/dictionary/definitions/symmetric-matrix) $A$.

### Other meanings of "homogeneous"

A function $f$, not necessarily a [polynomial](/dictionary/definitions/polynomial), is called _homogeneous of degree_ $d$ if $f(t \vect{x}) = t^d f(\vect{x})$ for every $t > 0$.
A _homogeneous linear equation_, such as $A \vect{x} = \vect{0}$ or $y^{\prime\prime} + y = 0$, is one whose right-hand side is $0$, which is a different use of the word.
