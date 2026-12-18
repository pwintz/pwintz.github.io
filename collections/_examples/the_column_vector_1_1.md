---
published: false
title: 'The column vector $A = [1; 1]$'
detail: |-
  $$A = \begin{bmatrix} 1 \\ 1 \end{bmatrix}.$$
level: undergraduate
values:
  moore_penrose_pseudoinverse: '$A^{+} = [1/2, 1/2]$'
why:
  moore_penrose_pseudoinverse: |-
    The pseudoinverse of $A = [1; 1]$ is $[1/2, 1/2]$, because the column of $A$ is linearly independent, so

    $$A^{+} = (A\trans A)\invs A\trans = \frac{1}{2} \begin{bmatrix} 1 & 1 \end{bmatrix}.$$

    For a vector $\vect{b} = (b_1, b_2)$, the number $A^{+} \vect{b} = (b_1 + b_2)/2$ is the least squares solution $x$ of $x = b_1$, $x = b_2$.
---
