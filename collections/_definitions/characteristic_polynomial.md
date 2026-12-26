---
published: false
title: Characteristic Polynomial
term: characteristic polynomial
applies_to: square matrices
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ matrix $A$.
      The _characteristic polynomial_ of $A$ is the [polynomial](/dictionary/definitions/polynomial)

      $$p(\lambda) = \det(\lambda I - A),$$

      where $I$ is the $n \times n$ identity matrix.
properties:
  - |-
    The [roots](/dictionary/definitions/root-of-polynomial) of the characteristic polynomial of $A$ are the [eigenvalues](/dictionary/definitions/eigenvalue) of $A$.
  - |-
    The multiplicity of an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ as a root of the characteristic polynomial is called the _algebraic multiplicity_ of $\lambda$.
  - |-
    The characteristic polynomial of an $n \times n$ matrix $A$ has [degree](/dictionary/definitions/degree-of-polynomial) $n$ and leading coefficient $1$:

    $$p(\lambda) = \lambda^n - \traceOf{A} \lambda^{n - 1} + \cdots + (-1)^n \det(A).$$
  - |-
    [Similar matrices](/dictionary/definitions/similar-matrices) have the same characteristic polynomial.
  - |-
    _Cayley–Hamilton theorem:_ If $p$ is the characteristic polynomial of a square matrix $A$, then

    $$p(A) = 0.$$
---
Some books define the characteristic polynomial as $\det(A - \lambda I)$, which is equal to $(-1)^n \det(\lambda I - A)$.
Both [polynomials](/dictionary/definitions/polynomial) have the same roots, but only $\det(\lambda I - A)$ has leading coefficient $1$.

In control, the [variable](/dictionary/definitions/variable) is usually $s$, as in $\det(s I - A)$, because its roots are compared with the [poles](/dictionary/definitions/pole) of a [transfer function](/dictionary/definitions/transfer-function), which is a function of the [Laplace transform](/dictionary/definitions/laplace-transform) variable $s$.

### Characteristic Equation of a Linear System

For a linear system $\dot{\vect{x}} = A \vect{x}$, the equation

$$\det(s I - A) = 0$$

is called the _characteristic equation_ of the system.
The [equilibrium](/dictionary/definitions/equilibrium) at $\vect{0}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if every root of the characteristic equation has negative real part, which is to say that $A$ is a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix).

### State Feedback

With [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \vect{x}$ for $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, the [closed-loop](/dictionary/definitions/closed-loop) characteristic equation is

$$\det\bigl(s I - (A - B K)\bigr) = 0.$$

### Linear Differential Equations

The [linear differential equation](/dictionary/definitions/linear-ordinary-differential-equation) $y^{(n)} + a_1 y^{(n - 1)} + \cdots + a_{n - 1} y^{\prime} + a_n y = 0$ has the characteristic polynomial

$$s^n + a_1 s^{n - 1} + \cdots + a_{n - 1} s + a_n,$$

which is the characteristic polynomial of the matrix $A$ of the [controllable canonical form](/dictionary/definitions/controllable-canonical-form).
