---
published: false
title: 'The transfer function $G(s) = (s + 3)/(s^2 + 3 s + 2)$'
level: undergraduate
values:
  controllable_canonical_form: '$$A = \begin{bmatrix} -3 & -2 \\ 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 3 \end{bmatrix}$$'
  observable_canonical_form: '$$A = \begin{bmatrix} -3 & 1 \\ -2 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 \end{bmatrix}$$'
why:
  controllable_canonical_form: |-
    The controllable canonical form of $G(s) = (s + 3)/(s^2 + 3 s + 2)$ puts the denominator coefficients $a_1 = 3$, $a_2 = 2$ in the first row of $A$ and the numerator coefficients $b_1 = 1$, $b_2 = 3$ in $C$.
    The form is also observable, because its observability matrix

    $$\begin{bmatrix} C \\ C A \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 0 & -2 \end{bmatrix}$$

    is invertible: the numerator root $-3$ is not a root of the denominator $(s + 1)(s + 2)$.
  observable_canonical_form: |-
    The observable canonical form of $G(s) = (s + 3)/(s^2 + 3 s + 2)$ puts the denominator coefficients $a_1 = 3$, $a_2 = 2$ in the first column of $A$ and the numerator coefficients $b_1 = 1$, $b_2 = 3$ in $B$.
    The form is also controllable, because its controllability matrix

    $$\begin{bmatrix} B & A B \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 3 & -2 \end{bmatrix}$$

    is invertible: the numerator root $-3$ is not a root of the denominator $(s + 1)(s + 2)$.
---
