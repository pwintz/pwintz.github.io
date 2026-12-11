---
published: false
title: 'The transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$'
level: undergraduate
description: >-
  A transfer function whose numerator and denominator share the factor $s + 1$, since $s^2 + 3 s + 2 = (s + 1)(s + 2)$.
values:
  controllable_canonical_form: '$$A = \begin{bmatrix} -3 & -2 \\ 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 1 \end{bmatrix}$$'
  observable_canonical_form: '$$A = \begin{bmatrix} -3 & 1 \\ -2 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 \end{bmatrix}$$'
  minimal_realization: '$\dot{x} = -2 x + u$, $y = x$'
why:
  controllable_canonical_form: |-
    The controllable canonical form of $G(s) = (s + 1)/(s^2 + 3 s + 2)$ puts the denominator coefficients $a_1 = 3$, $a_2 = 2$ in the first row of $A$ and the numerator coefficients $b_1 = 1$, $b_2 = 1$ in $C$.
    The form is controllable but not observable: its observability matrix

    $$\begin{bmatrix} C \\ C A \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ -2 & -2 \end{bmatrix}$$

    has rank $1$, because the numerator and the denominator share the root $-1$.
  observable_canonical_form: |-
    The observable canonical form of $G(s) = (s + 1)/(s^2 + 3 s + 2)$ puts the denominator coefficients $a_1 = 3$, $a_2 = 2$ in the first column of $A$ and the numerator coefficients $b_1 = 1$, $b_2 = 1$ in $B$.
    The form is observable but not controllable: its controllability matrix

    $$\begin{bmatrix} B & A B \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 1 & -2 \end{bmatrix}$$

    has rank $1$, because the numerator and the denominator share the root $-1$.
  minimal_realization: >-
    A minimal realization of $G(s) = (s + 1)/(s^2 + 3 s + 2)$ is $\dot{x} = -2 x + u$, $y = x$, with one state, because canceling the common factor $s + 1$ leaves $G(s) = 1/(s + 2)$.
    Neither canonical form, with two states, is minimal.
---
