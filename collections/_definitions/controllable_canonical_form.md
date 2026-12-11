---
published: false
title: Controllable Canonical Form
term: controllable canonical form
applies_to: transfer functions
synonyms: [control canonical form, controller canonical form]
levels:
  undergraduate:
    text: |-
      Consider the strictly proper [transfer function](/dictionary/definitions/transfer-function)

      $$G(s) = \frac{b_1 s^{n - 1} + b_2 s^{n - 2} + \cdots + b_n}{s^n + a_1 s^{n - 1} + \cdots + a_n}.$$

      The _controllable canonical form_ of $G$ is the [realization](/dictionary/definitions/state-space-realization) $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x}$ with

      $$A = \begin{bmatrix} -a_1 & -a_2 & \cdots & -a_{n - 1} & -a_n \\ 1 & 0 & \cdots & 0 & 0 \\ 0 & 1 & \cdots & 0 & 0 \\ \vdots & & \ddots & & \vdots \\ 0 & 0 & \cdots & 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 0 \\ 0 \\ \vdots \\ 0 \end{bmatrix},$$

      $$C = \begin{bmatrix} b_1 & b_2 & \cdots & b_n \end{bmatrix}.$$
properties:
  - |-
    The controllable canonical form is [controllable](/dictionary/definitions/controllable) for every choice of the coefficients, because its controllability matrix is triangular with ones on the diagonal.
  - |-
    The controllable canonical form is [observable](/dictionary/definitions/observable) if and only if the numerator and the denominator of $G(s)$ have no common [root](/dictionary/definitions/root-of-polynomial).
    For example, see [the transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$](/dictionary/examples/g-s-eq-s-plus-1-over-s-sq-plus-3s-plus-2).
  - |-
    The [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) of $A$ is the denominator $s^n + a_1 s^{n - 1} + \cdots + a_n$ of $G(s)$.
  - |-
    With the [state feedback](/dictionary/definitions/state-feedback) $u = -K \vect{x}$, the first row of $A - B K$ is $-a_1 - k_1, \dots, -a_n - k_n$, so each gain $k_i$ shifts one coefficient of the [closed-loop](/dictionary/definitions/closed-loop) [characteristic polynomial](/dictionary/definitions/characteristic-polynomial).
    This makes [pole placement](/dictionary/definitions/pole-placement) easy.
  - |-
    The controllable canonical form is the transpose of the [observable canonical form](/dictionary/definitions/observable-canonical-form): $(A, B, C)$ in one form is $(A\trans, C\trans, B\trans)$ in the other.
---
This page uses the form in Franklin, Powell, and Emami-Naeini, which numbers the states so that $x_n$ is the output of the last integrator.
Other books, such as Ogata, number the states in the opposite order: $A$ has ones above the diagonal and $-a_n, \dots, -a_1$ in its last row, $B$ has its $1$ in the last entry, and $C = \begin{bmatrix} b_n & \cdots & b_1 \end{bmatrix}$.
Both are called the controllable canonical form, and the two are related by reversing the order of the states.

A matrix with the structure of $A$ is called a _companion matrix_ of its [characteristic polynomial](/dictionary/definitions/characteristic-polynomial).

If $G(s)$ is proper but not strictly proper, then $G(s) = D + G_0(s)$ with $D = \lim_{s \to \infty} G(s)$ and $G_0$ strictly proper, and the canonical form of $G_0$ is used with the feedthrough $D$.
