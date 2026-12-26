---
published: false
title: Characteristic Equation
term: characteristic equation
applies_to: square matrices, linear differential equations, and linear systems
levels:
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$.
      The _characteristic equation_ of $A$ is the equation

      $$\det(\lambda I - A) = 0,$$

      whose left-hand side is the [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) of $A$.
properties:
  - |-
    The solutions $\lambda$ of the characteristic equation of $A$ are the [eigenvalues](/dictionary/definitions/eigenvalue) of $A$.
  - |-
    The characteristic equation of an $n \times n$ matrix is a [polynomial equation](/dictionary/definitions/polynomial-equation) of [degree](/dictionary/definitions/degree-of-polynomial) $n$.
  - |-
    The [linear system](/dictionary/definitions/linear-system) $\dot{\vect{x}} = A \vect{x}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if and only if every solution of its characteristic equation has a negative real part.
---
### Linear differential equations

The _characteristic equation_ of the [linear differential equation](/dictionary/definitions/linear-ordinary-differential-equation)

$$a_n y^{(n)} + \dots + a_1 y^{\prime} + a_0 y = 0$$

with [constant](/dictionary/definitions/constant-function) coefficients is $a_n r^n + \dots + a_1 r + a_0 = 0$.
Substituting $y = e^{r t}$ into the differential equation gives $e^{r t}$ times the left-hand side of the characteristic equation, so $e^{r t}$ is a solution exactly when $r$ solves the characteristic equation.
Writing the differential equation as a first-order system $\dot{\vect{x}} = A \vect{x}$ in the companion form gives a matrix $A$ with the same characteristic equation, up to a factor $a_n$.

### Feedback loops

For a [closed loop](/dictionary/definitions/closed-loop) with the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s) = n(s) / d(s)$, the characteristic equation is

$$1 + L(s) = 0, \quad \text{or, equivalently,} \quad d(s) + n(s) = 0.$$

Its solutions are the closed-loop [poles](/dictionary/definitions/pole), which the [root locus](/dictionary/definitions/root-locus) traces as a gain changes.
For [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \vect{x}$ on $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, the closed-loop characteristic equation is $\det(s I - (A - B K)) = 0$.

### Sign conventions

Some authors write $\det(A - \lambda I) = 0$ instead.
The two equations have the same solutions, because $\det(A - \lambda I) = (-1)^n \det(\lambda I - A)$.
