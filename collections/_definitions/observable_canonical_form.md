---
published: false
title: Observable Canonical Form
term: observable canonical form
applies_to: transfer functions
synonyms: [observer canonical form]
levels:
  undergraduate:
    text: |-
      Consider the strictly proper [transfer function](/dictionary/definitions/transfer-function)

      $$G(s) = \frac{b_1 s^{n - 1} + b_2 s^{n - 2} + \cdots + b_n}{s^n + a_1 s^{n - 1} + \cdots + a_n}.$$

      The _observable canonical form_ of $G$ is the [realization](/dictionary/definitions/state-space-realization) $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x}$ with

      $$A = \begin{bmatrix} -a_1 & 1 & 0 & \cdots & 0 \\ -a_2 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & & \ddots & \vdots \\ -a_{n - 1} & 0 & 0 & \cdots & 1 \\ -a_n & 0 & 0 & \cdots & 0 \end{bmatrix}, \quad B = \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_{n - 1} \\ b_n \end{bmatrix},$$

      $$C = \begin{bmatrix} 1 & 0 & \cdots & 0 \end{bmatrix}.$$
properties:
  - |-
    The observable canonical form is [observable](/dictionary/definitions/observable) for every choice of the coefficients.
  - |-
    The observable canonical form is [controllable](/dictionary/definitions/controllable) if and only if the numerator and the denominator of $G(s)$ have no common [root](/dictionary/definitions/root-of-polynomial).
    For example, see [the transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$](/dictionary/examples/g-s-eq-s-plus-1-over-s-sq-plus-3s-plus-2).
  - |-
    The observable canonical form is the transpose of the [controllable canonical form](/dictionary/definitions/controllable-canonical-form): $(A, B, C)$ in one form is $(A\trans, C\trans, B\trans)$ in the other.
  - |-
    For a [Luenberger observer](/dictionary/definitions/luenberger-observer) with the gain $L$, the first column of $A - L C$ is $-a_1 - \ell_1, \dots, -a_n - \ell_n$, so each entry $\ell_i$ of the gain shifts one coefficient of the [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) of the observer error.
---
This page uses the form in Franklin, Powell, and Emami-Naeini.
Other books number the states in the opposite order, which moves the $-a_i$ to the last column and the $1$ in $C$ to the last entry.
